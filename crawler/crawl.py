"""학과 홈페이지 원본 수집·변경 감지 크롤러 (시연용 프로토타입).

하는 일
  1. sources.json에 지정된 페이지만 가져온다 (robots.txt 허용 여부를 먼저 확인).
  2. 본문 영역만 뽑아 원본 사본(HTML)과 본문 텍스트를 snapshots/<수집일시>/ 에 저장한다.
  3. 본문 텍스트의 해시를 직전 수집 결과와 비교해, 바뀐 페이지를 '변경 후보'로 기록한다.
     변경 후보는 비교표에 바로 반영하지 않고 운영자 화면에서 사람이 승인해야 반영된다(NFR-01).

하지 않는 일
  - 게시판(/bbs/) 등 robots.txt가 금지한 페이지 수집
  - 항목 요약(사람 또는 AI 초안 + 사람 확인으로 작성)

사용법
  python3 crawler/crawl.py            # 실제 수집 (요청 사이 2초 대기)
  python3 crawler/crawl.py --offline  # 네트워크 없이 마지막 사본으로 변경 감지만 다시 계산

정오 자동 실행 예 (cron, 서버에서): 0 12 * * * cd /path/hufs-compare && python3 crawler/crawl.py
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "crawler" / "sources.json"
SNAP_DIR = ROOT / "snapshots"
DATA_DIR = ROOT / "web" / "data"
MANIFEST = ROOT / "crawler" / "manifest.json"
USER_AGENT = "Mozilla/5.0 (compatible; student-course-prototype; low-frequency)"
DELAY_SEC = 2.0
KST = dt.timezone(dt.timedelta(hours=9))


# ---------- robots.txt (와일드카드 * 지원: 표준 라이브러리 robotparser는 지원하지 않음) ----------
_robots_cache: dict[str, list[re.Pattern]] = {}


def _robots_rules(origin: str) -> list[re.Pattern]:
    if origin in _robots_cache:
        return _robots_cache[origin]
    rules: list[re.Pattern] = []
    try:
        text = fetch(origin + "/robots.txt").decode("utf-8", "replace")
    except Exception as e:  # robots.txt를 못 읽으면 보수적으로 전부 금지
        print(f"  ! robots.txt 읽기 실패({origin}): {e} → 이 사이트는 수집하지 않음")
        rules = [re.compile(r"^/")]
        _robots_cache[origin] = rules
        return rules
    applies = False
    for line in text.splitlines():
        line = line.split("#", 1)[0].strip()
        if not line or ":" not in line:
            continue
        key, val = (s.strip() for s in line.split(":", 1))
        if key.lower() == "user-agent":
            applies = val == "*"
        elif key.lower() == "disallow" and applies and val:
            pat = "^" + re.escape(val).replace(r"\*", ".*")
            if pat.endswith(r"\$"):
                pat = pat[:-2] + "$"
            rules.append(re.compile(pat))
    _robots_cache[origin] = rules
    return rules


def allowed_by_robots(url: str) -> bool:
    u = urllib.parse.urlsplit(url)
    path = u.path + (("?" + u.query) if u.query else "")
    return not any(r.match(path) for r in _robots_rules(f"{u.scheme}://{u.netloc}"))


# ---------- 수집 ----------
def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=25) as r:
        return r.read()


def extract_main(html: str) -> tuple[str, str]:
    """본문 영역(HTML, 텍스트)을 돌려준다. 학교 CMS(K2Web)의 본문 컨테이너를 우선 사용."""
    soup = BeautifulSoup(html, "html.parser")
    el = soup.select_one("#_contentBuilder") or soup.select_one("#contentsEditHtml") or soup.body
    for t in el.select("script, style, noscript"):
        t.decompose()
    text = el.get_text("\n", strip=True)
    text = "\n".join(line for line in text.splitlines() if not line.startswith("/WEB-INF/"))
    return str(el), text


def page_id(url: str) -> str:
    u = urllib.parse.urlsplit(url)
    return re.sub(r"[^0-9A-Za-z]+", "_", u.netloc.split(".")[0] + u.path).strip("_")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--offline", action="store_true", help="네트워크 없이 마지막 사본으로 다시 계산")
    args = ap.parse_args()

    cfg = json.loads(SOURCES.read_text(encoding="utf-8"))
    urls: dict[str, dict] = {}
    for d in cfg["departments"]:
        for item, src in d["sources"].items():
            for p in src.get("pages", []):
                urls.setdefault(p["url"], {"url": p["url"], "dept": d["id"], "items": []})["items"].append(item)

    prev_manifest_path = MANIFEST
    prev = json.loads(prev_manifest_path.read_text(encoding="utf-8")) if prev_manifest_path.exists() else {"pages": {}}

    now = dt.datetime.now(KST)
    stamp = now.strftime("%Y%m%d_%H%M%S")
    out_dir = SNAP_DIR / stamp
    pages: dict[str, dict] = {}

    if args.offline:
        print("오프라인 모드: 마지막 수집 결과를 그대로 사용")
        pages = prev["pages"]
    else:
        out_dir.mkdir(parents=True, exist_ok=True)
        for i, (url, meta) in enumerate(urls.items()):
            pid = page_id(url)
            if not allowed_by_robots(url):
                print(f"  - 건너뜀(robots.txt 금지): {url}")
                pages[url] = {**meta, "status": "robots_disallowed"}
                continue
            if i:
                time.sleep(DELAY_SEC)
            try:
                raw = fetch(url).decode("utf-8", "replace")
            except (urllib.error.URLError, TimeoutError) as e:
                print(f"  ! 실패: {url} ({e})")
                pages[url] = {**meta, "status": "fetch_failed", "error": str(e)}
                continue
            main_html, text = extract_main(raw)
            (out_dir / f"{pid}.html").write_text(raw, encoding="utf-8")
            (out_dir / f"{pid}.txt").write_text(text, encoding="utf-8")
            digest = hashlib.sha256(text.encode("utf-8")).hexdigest()
            pages[url] = {
                **meta,
                "status": "ok",
                "snapshot": f"snapshots/{stamp}/{pid}.txt",
                "fetched_at": now.isoformat(timespec="seconds"),
                "sha256": digest,
                "chars": len(text),
            }
            print(f"  + {url}  ({len(text)}자)")

    # 변경 감지: 직전 수집과 본문 해시 비교
    changes = []
    for url, p in pages.items():
        old = prev["pages"].get(url)
        if p.get("status") != "ok" or not old or old.get("status") != "ok":
            continue
        if old["sha256"] != p["sha256"]:
            changes.append({
                "url": url, "dept": p["dept"], "items": p["items"],
                "old_snapshot": old["snapshot"], "new_snapshot": p["snapshot"],
                "detected_at": p["fetched_at"], "status": "pending",
            })

    manifest = {"collected_at": now.isoformat(timespec="seconds"), "pages": pages}
    if not args.offline:
        prev_manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    # 운영자 화면이 file:// 에서도 읽을 수 있게 JS로도 내보낸다
    (DATA_DIR / "changes.js").write_text(
        "window.CRAWL_CHANGES = " + json.dumps({"checked_at": manifest["collected_at"], "changes": changes}, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    ok = sum(1 for p in pages.values() if p.get("status") == "ok")
    print(f"완료: 수집 {ok}/{len(pages)}쪽, 변경 후보 {len(changes)}건 → web/data/changes.js")
    return 0


if __name__ == "__main__":
    sys.exit(main())
