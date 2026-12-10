# AI 작업 안내 (이 저장소를 고치는 AI·개발자가 먼저 읽을 것)

한국외대 서울캠퍼스 학과별 학사정보를 최대 3개 학과까지 한 표에 나란히 비교하는 정적 웹 시제품이다.
비공식 학생 프로젝트이며, 판단은 학생이 직접 한다. 자세한 소개·구현 구분은 `README.md`, 시험 결과는 `docs/시험결과.md`.

## 지켜야 할 규칙 (요구사항에서 온 것 — 바꾸려면 사람에게 먼저 확인)

1. **표 구조 고정 (NFR-02):** 열 = 학과(2~3개), 첫 두 열 = 구분·비교 항목, 행 = 세부 질문. 같은 구분은 표시된 행만큼 묶는다. 운영자는 기존 5개 원본 항목과 학번·이수 구분별 세부 항목을 관리한다. 학과를 바꿔도 이 구조를 유지한다.
2. **모든 칸에 근거 (FR-01):** 각 칸에는 적용 기준·표시 근거·원본 링크가 있어야 한다. 학과 간 `basis.applies` 값이 다르면 '기준 다름' 배지와 기준 상자를 보여 준다.
3. **모르면 '확인 불가' (FR-02):** 원본에서 찾지 못한 정보는 지어내지 말고 `status: "unavailable"`(또는 facts의 `unavailable: true`)로 두고 해당 학과 원본 페이지 링크를 단다. 링크는 새 탭(`target="_blank" rel="noopener"`).
4. **원본 대조 전 표시 유지 (NFR-01):** 사람이 원본과 직접 대조하지 않은 칸은 `status: "unverified"`로 두어 '원본 대조 전'으로 보이게 한다. AI가 작성·수정한 내용을 `verified`로 바꾸지 않는다. `verified`와 `verified_at/by`는 사람이 대조한 뒤에만 넣는다.
5. **크롤링 규칙:** `robots.txt`가 금지한 페이지(예: `/bbs/` 게시판·공지사항)는 수집하지 않는다. 요청 사이 2초 대기를 유지한다. 변경 감지 결과는 자동 반영하지 않고 운영자 승인 후 반영한다.
6. **만들지 않는 기능:** 검색, 개인별 이수 분석, 졸업 가능 판정, 학과 추천·자동 적합성 판정. 학생은 학번 구간·이수 구분·관심 항목을 선택하고 조건 차이를 확인할 수 있다. 실제 로그인·결제·외부 연동·화면 속 AI도 범위 밖.
7. **비공식 표시:** 머리글과 바닥글의 "학교 공식 사이트가 아닙니다" 문구를 지우지 않는다. 학교 로고는 쓰지 않는다. 사이트 이름은 "외대 학과정보 한눈에".
8. **디자인:** `web/css/tokens.css`의 값을 쓴다. 남색 `--navy`가 기본색, 초록 `--green`은 버튼·링크·입력 요소에만 쓴다. 누를 수 있는 요소는 44px 이상. 화면 규칙 원본은 `docs/design-handoff/HANDOFF.md`.
9. **보안:** 데이터·입력값을 HTML에 넣을 때는 반드시 `esc()`로 이스케이프하고, 링크는 `safeUrl()`(http/https만 허용)을 거친다.

## 파일 지도

| 경로 | 역할 |
|---|---|
| `web/index.html`, `web/js/app.js` | 학생 화면: 학과 칩 선택(`?d=biz,chufs2`), 비교표, 확인 불가, 원본 연결 오류 신고 창 |
| `web/guide.html` | 이용 안내 |
| `web/admin.html`, `web/js/admin.js` | 운영자 화면: 더미 로그인(`operator1`/`demo1234`), 오류 신고 → 갱신 패널, 학과×항목 상태표, 변경 후보 |
| `web/js/store.js` | `window.Store`: 기본 데이터 + localStorage 덮어쓰기 병합, 신고·변경 후보 저장 |
| `web/data/departments.js` | **학과 데이터 (`window.BASE_DATA`)** — 형식은 파일 맨 위 주석 참고 |
| `web/data/changes.js` | 크롤러가 만든 변경 후보 (`window.CRAWL_CHANGES`) — 손으로 고치지 않음 |
| `web/css/tokens.css`, `web/css/style.css` | 디자인 토큰, 화면 스타일 |
| `crawler/sources.json` | 학과별·항목별 수집할 원본 페이지 주소 |
| `crawler/crawl.py` | 수집·변경 감지 (Python 3 + beautifulsoup4) |
| `crawler/manifest.json` | 직전 수집 결과(해시) — 변경 감지 기준이므로 수집 후 함께 commit |
| `tests/e2e.js` | Playwright 자동 시험 (요구사항별 검사) |
| `tools/export_sheet.js` | `departments.js` → `docs/수집표.csv` (사람의 원본 대조용) |

데이터를 JS 파일(전역 변수)로 두는 이유: `index.html`을 파일로 바로 열어도(file://) 동작하게 하려고. fetch/JSON으로 바꾸지 않는다.

## 자주 하는 작업

### 학과 추가 (최종 목표: 서울캠퍼스 전체 학부 학과, 대학원 제외)
1. 학과 홈페이지에서 5개 항목의 **학부** 페이지를 찾는다(대학원 페이지와 헷갈리기 쉬움). `crawler/sources.json`에 같은 형식으로 추가. 페이지가 없으면 `pages: []` + `fallback_url`.
2. `python3 crawler/crawl.py` 로 수집 → `snapshots/<일시>/`의 본문 텍스트를 근거로 `web/data/departments.js`에 학과 항목 추가. 모든 칸 `status: "unverified"`, `basis.collected_at`은 수집일.
3. 원본에 없는 내용은 쓰지 않는다. 세부 항목이 없으면 facts에 `{label, unavailable: true, url}`.
4. `node tools/export_sheet.js`로 수집표 갱신 → 사람이 원본 대조.
5. 시험 실행. 시험에는 현재 2개 학과 기준 숫자(예: '원본 대조 전 9칸', 확인 불가 2곳)가 들어 있으니, 데이터가 바뀌면 그 기대값을 함께 고친다.

### 운영자가 원본 대조를 끝낸 내용 반영
운영자 화면에서 저장한 내용은 **그 브라우저에만** 남는다(서버 없음). 사이트에 반영하려면 해당 칸을 `web/data/departments.js`에서 직접 고치고(`status: "verified"`, `basis.verified_at: "YYYY-MM-DD"`, `basis.verified_by`) commit·배포한다. 운영자 화면 > 학과 정보 관리 > '내보내기(JSON 복사)'의 `overlay`에 원본 항목 수정이, `rowEdits`에 학과별 세부 수정이 들어 있다. 배포 시 해당 학과의 `rowEdits`에 세부 수정 키와 값을 병합한다.

### 정오 점검
`python3 crawler/crawl.py` 실행 → 바뀐 페이지는 `web/data/changes.js`에 변경 후보로 기록 → `crawler/manifest.json`, `web/data/changes.js`를 commit·배포 → 운영자가 원본 확인 후 데이터 수정.

## 실행·시험·배포

```bash
pip install beautifulsoup4        # 크롤러
npm install playwright            # 시험 (처음 한 번: npx playwright install chromium)
cd web && python3 -m http.server 8765   # 다른 터미널에서 계속 실행
node tests/e2e.js                 # 저장소 맨 위에서 실행, 결과는 tests/results/
```

- 시험은 hufs.ac.kr 요청을 가짜 응답으로 바꿔 학교 서버에 접속하지 않는다. 고친 뒤에는 반드시 시험을 돌리고, 전부 통과해야 끝난 것으로 본다.
- **배포:** GitHub Pages가 `gh-pages` 브랜치의 맨 위 폴더를 보여 준다(주소 `https://jvejv2.github.io/hufs-compare/`). `main`의 `web/` 안 파일(`index.html`, `guide.html`, `admin.html`, `css/`, `js/`, `data/`)을 `gh-pages` 맨 위에 그대로 복사해 commit·push한다. `.nojekyll` 파일은 지우지 않는다.

## 저장소에 일부러 넣지 않은 것

- `snapshots/` (학교 홈페이지 원본 사본): 재배포하지 않으려고 `.gitignore`에 넣었다. 새로 크롤러를 돌리면 다시 생긴다. 공개 저장소에 commit하지 않는다.
- `web/fonts/` (HUFS 글꼴): 사용 허락 확인 전이라 넣지 않았다. 없으면 Noto Sans KR로 표시된다.

## 알려진 한계

- 신고·운영자 수정은 브라우저별 저장(localStorage)이라 다른 사람과 공유되지 않는다. 서버 저장을 붙이면 운영자 로그인도 진짜 인증으로 바꿔야 한다(지금은 코드에 시연용 계정이 그대로 있음).
- 이중전공 신청 기간은 게시판 공지에만 있어 수집 불가 → 링크로만 제공.
- 경영학부 학부 커리큘럼 페이지는 찾지 못해 '확인 불가'.
