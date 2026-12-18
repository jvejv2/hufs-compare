/*
 * 요구사항 검증 시험 (Playwright). 요구사항 정의서의 "준비 → 행동·검사 → 기대 결과"를 그대로 옮겼다.
 * 실행: (web 폴더에서) python3 -m http.server 8765  →  node tests/e2e.js
 * 학교 서버에 부담을 주지 않도록 hufs.ac.kr 요청은 가짜 응답으로 대신한다.
 */
const { chromium, devices } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.env.BASE || "http://127.0.0.1:8765";
const OUT = path.join(__dirname, "results");
fs.mkdirSync(OUT, { recursive: true });
for (const f of fs.readdirSync(OUT)) if (f.endsWith(".png")) fs.unlinkSync(path.join(OUT, f));
const results = [];
function record(id, name, pass, detail) {
  results.push({ id, name, pass: !!pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${id}  ${name}${detail ? "  — " + detail : ""}`);
}
const shot = (p, name, full = true) => p.screenshot({ path: path.join(OUT, name), fullPage: full });
const now = new Date();
const todayDot = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  async function mockExternal(context) {
    await context.route("https://fonts.googleapis.com/**", r => r.fulfill({contentType:"text/css",body:""}));
    await context.route("https://raw.githubusercontent.com/jvejv2/hufs-compare/main/web/data/published-rows.json*", r => r.fulfill({json:{}}));
  }
  await mockExternal(ctx);
  const errors = [];
  await ctx.route(/hufs\.ac\.kr/, (r) => r.fulfill({ status: 200, contentType: "text/html", body: "<title>학과 원본(시험용 가짜 응답)</title>" }));
  const watch = (p) => {
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  };
  const page = await ctx.newPage();
  watch(page);

  // ---------- UC-01 학과 선택 ----------
  await page.goto(`${BASE}/index.html`);
  const empty = await page.textContent("#table-area");
  await page.click("#add-btn");
  await page.click('[data-toggle="biz"]');
  const one = await page.textContent("#table-area");
  await page.click('[data-toggle="chufs2"]');
  await page.keyboard.press("Escape");
  const url = new URL(page.url());
  const chips = await page.$$eval(".chip", (x) => x.map((c) => c.textContent.trim()));
  record("UC-01a", "학과 추가 목록에서 2개 선택 → 비교표 표시, 주소에 선택 저장",
    /비교할 학과를 골라/.test(empty) && /하나 더/.test(one) && (await page.$("table.compare")) && url.searchParams.get("d") === "biz,chufs2",
    `칩 ${chips.join("/")} · ?d=${url.searchParams.get("d")}`);

  const doubleMethodsMatch = () => page.locator('[data-row="method"] .answer').evaluateAll(values =>
    values.length === 2 && values.every(value => value.textContent === "종합정보시스템 → 전공/교직관리 → 이중전공 신청"));
  const recentMethodMatches = await doubleMethodsMatch();
  await page.selectOption("#year", "15~24학번");
  record("이중전공 신청 방법", "두 학번 구간과 두 학과에서 신청 방법이 동일함",
    recentMethodMatches && await doubleMethodsMatch());
  await page.selectOption("#year", "25학번 이후");

  // ---------- FR-01 / NFR-02 ----------
  const heads = await page.$$eval("table.compare thead .col-head .name", (x) => x.map((t) => t.textContent.trim()));
  const rows = await page.locator("tbody tr[data-row]").evaluateAll(trs => trs.map(tr => tr.dataset.row));
  record("FR-01", "학과별 세부 질문을 신청·이수 구분별로 배치", heads.join(",") === "경영학부,중국외교통상학부" && rows.slice(0,5).join() === "eligibility,selection,period,method,credits", heads.join("/"));
  const mergedGroups = () => page.locator(".compare tbody").evaluateAll(groups => {
    const labels = groups.map(group => group.querySelector(".group")?.textContent);
    return new Set(labels).size === groups.length && groups.every(group =>
      group.querySelectorAll(".group").length === 1 && group.querySelector(".group").rowSpan === group.rows.length);
  });
  record("구분 병합", "전체 표에서 구분마다 한 칸, 표시 행 수와 rowspan 일치", await mergedGroups());
  const cells = page.locator("table.compare tbody td");
  record("NFR-01a", "모든 답변에 공식 원문 링크", await cells.count() === rows.length * 2 && await cells.evaluateAll(tds => tds.every(td => td.querySelector('a[target="_blank"][rel="noopener"]'))));
  record("FR-01/A-1", "근거 기준이 다른 행에 기준 표시", await page.locator('[data-row="graduation"] .basis-box').count() === 2);
  record("NFR-01d", "등록 자료 대조 상태 표시", await page.locator(".compare .tag-draft").count() > 0);
  const headerFixed = await page.locator(".table-wrap").evaluate(box => {
    const header = box.querySelector(".col-head").parentElement;
    const top = header.getBoundingClientRect().top;
    box.scrollTop = 260;
    const stayed = box.scrollTop > 0 && Math.abs(header.getBoundingClientRect().top - top) < 2;
    box.scrollTop = 0;
    return stayed;
  });
  record("표 머리글", "세로 스크롤 중 학과명 고정", headerFixed);
  await page.click(".interest-panel summary");
  const interest = id => page.locator(`#interest-options input[value="${id}"]`);
  const visibleIds = () => page.locator("tr[data-row]").evaluateAll(trs => trs.map(tr => tr.dataset.row).join());
  for (const id of ["graduation","credits"]) await interest(id).check();
  record("관심 항목", "다중 선택한 두 행만 표시", await visibleIds() === "credits,graduation");
  await page.check("#diff-only");
  record("필터 후 병합", "동일 학점 제외 후 졸업 요건만 병합", await mergedGroups() && await page.locator(".compare tbody").count() === 1);
  record("복합 필터", "자료가 부족한 행은 차이만 보기에서도 유지", await visibleIds() === "graduation");
  await page.uncheck("#diff-only");
  const creditsMatch = (tab, selector, expected) => tab.locator(selector).evaluateAll(
    (cells, value) => cells.length === 2 && cells.every(cell => cell.textContent === value), expected);
  const studentCredits = '[data-row="credits"] .answer';
  const recentDoubleCredits = await creditsMatch(page, studentCredits, "42학점");
  await page.selectOption("#track","부전공");
  const recentMinorCredits = await creditsMatch(page, studentCredits, "21학점");
  record("학과별 참고 기준", "기존 부전공 안내와 학과 출처를 펼쳐 볼 수 있음",
    await page.locator('[data-row="credits"] details li').filter({hasText:"42학점 미만"}).count() === 1 &&
    await page.locator('[data-row="credits"] a[href*="biz.hufs.ac.kr"]').count() > 0);
  const cohortOptions = async (tab, selector) =>
    (await tab.locator(selector + " option").evaluateAll(options => options.map(option => option.value))).join("|");
  record("학생 적용 학번", "비교 화면에서 두 학번 구간만 선택 가능",
    await cohortOptions(page, "#year") === "25학번 이후|15~24학번");
  const graduationCredits = async total =>
    await page.locator('[data-row="graduation"] td').evaluateAll(
      (cells, expected) => cells.length === 2 && cells.every(cell => cell.innerText.includes(expected)), total);
  const recentCredits = await graduationCredits("126학점");
  await page.selectOption("#year","15~24학번");
  record("학번", "학번 변경 시 졸업 총학점 갱신", recentCredits && await graduationCredits("134학점"));
  const previousMinorCredits = await creditsMatch(page, studentCredits, "21학점");
  await page.selectOption("#track","이중전공");
  record("공통 이수학점", "두 학번과 두 학과에서 이중 42학점, 부 21학점 표시",
    recentDoubleCredits && recentMinorCredits && previousMinorCredits && await creditsMatch(page, studentCredits, "42학점"));
  await page.selectOption("#track","부전공");
  await page.selectOption("#year","25학번 이후");
  await page.check("#diff-only");
  record("동일 조건", "같은 21학점 행은 숨기고 선택한 나머지 행만 유지", await visibleIds() === "graduation");
  await page.reload();
  await shot(page, "01_compare_2depts.png");

  record("교과과정 제거", "비교표와 관심 항목에서 교과과정 제외", !rows.some(id => ["courses", "requiredCourses"].includes(id)) &&
    await page.locator('#interest-options input[value="courses"], #interest-options input[value="requiredCourses"]').count() === 0);

  // ---------- FR-02 / UC-02 ----------
  await page.goto(`${BASE}/index.html?d=vietnamese,chufs2`);
  const na = await page.$('[data-row="required"] a.btn-unknown');
  const naHref = await na.getAttribute("href");
  const naAttr = [await na.getAttribute("target"), await na.getAttribute("rel"), await na.getAttribute("aria-label")];
  const [popup] = await Promise.all([ctx.waitForEvent("page"), na.click()]);
  await popup.waitForLoadState();
  const popupUrl = popup.url();
  await popup.close();
  const keep = [await page.$$eval("table.compare thead .name", (x) => x.length), await page.$$eval(".chip", (x) => x.length)];
  record("FR-02", "'확인 불가' 클릭 → 학과 홈페이지가 새 탭으로 열림",
    naAttr[0] === "_blank" && /noopener/.test(naAttr[1]) && /^확인 불가 — 베트남어과 홈페이지에서 .+ 보기, 새 탭$/.test(naAttr[2]) && popupUrl === naHref && /vietnamese\.hufs\.ac\.kr/.test(popupUrl),
    `${popupUrl} · "${naAttr[2]}"`);
  record("UC-02", "새 탭을 연 뒤에도 기존 탭의 학과 선택·비교표 유지", keep[0] === 2 && keep[1] === 2, `열 ${keep[0]}개, 칩 ${keep[1]}개`);
  record("최초 이중전공 공고", "접수 마감과 배정 결과 발표 예정일 및 원문 확인",
    await page.locator('[data-row="period"] td').evaluateAll((cells, expected) =>
      cells.length === 2 && cells.every(cell => cell.querySelector(".answer")?.textContent === expected &&
        cell.querySelector("details li:nth-child(2)")?.textContent.includes("2027년 1월 중순~하순") &&
        cell.querySelector('a[href*="hufs/11282/subview.do?enc="]')), "2026.11.24. 10:00 ~ 11.30. 16:00 (접수 종료)"));
  record("졸업요건", "학생 화면의 졸업요건을 한 행으로 표시", await page.locator('[data-row="graduation"]').count() === 1 && !rows.includes("alternative"));
  const bad = await page.$$eval("table.compare tbody tr", (trs) => {
    const out = [];
    trs.forEach((tr) => tr.querySelectorAll("td").forEach((td, i) => {
      const host = i === 0 ? "vietnamese.hufs.ac.kr" : "chufs2.hufs.ac.kr";
      td.querySelectorAll("a[href]").forEach(link => {
        const schoolSource = ["haksa.hufs.ac.kr", "e-book.hufs.ac.kr", "www.hufs.ac.kr"].includes(link.hostname);
        if (!schoolSource && link.hostname !== host) out.push(link.href);
      });
    }));
    return out;
  });
  record("NFR-01b", "각 칸의 링크가 해당 학과 또는 해당 학기 편람으로 연결", bad.length === 0, bad.length ? bad.join(" ") : "불일치 0건");

  // ---------- UC-04 신고 ----------
  const trigger = '[data-row="required"] td .unknown button[data-report]';
  await page.click(trigger);
  const dlg = await page.$('[role=dialog][aria-modal=true]');
  const ctxText = await page.textContent(".dialog .ctx");
  const defKind = await page.$eval("input[name=kind]:checked", (x) => x.value);
  await page.check('input[name=kind][value="wrong_page"]');
  await page.fill("#rp-memo", "<img src=x onerror=alert(1)> 시험: 전공 필수 과목 안내 대신 학부 소개 페이지가 열려요.");
  await shot(page, "02_report_form.png", false);
  await page.click(".dialog button[type=submit]");
  const doneText = await page.textContent(".dialog");
  await shot(page, "03_report_done.png", false);
  record("UC-04", "신고 창(학과·항목·주소 자동) → 유형 선택·제출 → 접수 완료",
    dlg && /베트남어과/.test(ctxText) && /전공 필수 과목/.test(ctxText) && /vietnamese\.hufs\.ac\.kr/.test(ctxText) && defKind === "not_open" && /신고가 접수되었어요/.test(doneText),
    doneText.replace(/\s+/g, " ").trim().slice(0, 60));
  await page.click("#rd-back");
  const focusBack = await page.evaluate(() => document.activeElement && document.activeElement.matches("button[data-report]"));
  const tableKept = !!(await page.$("table.compare"));
  record("UC-04c", "닫으면 신고 버튼으로 초점 복귀, 비교표 유지", focusBack && tableKept, "");
  await page.click(trigger);
  await page.keyboard.press("Escape");
  record("접근성", "Esc로 신고 창 닫힘", (await page.$(".dialog")) === null, "");
  await page.click(trigger);
  await page.fill("#rp-memo", "두 번째 신고");
  await page.click(".dialog button[type=submit]");
  const err2 = await page.textContent(".dialog");
  const kept = await page.$eval("#rp-memo", (x) => x.value);
  record("UC-04b", "짧은 시간 내 반복 신고 제한 — 창 유지·입력값 보존·재시도", /잠시 후 다시/.test(err2) && kept === "두 번째 신고" && /다시 보내기/.test(err2), "");
  await page.keyboard.press("Escape");

  // 칩 빼기
  await page.click('[data-remove="chufs2"]');
  const afterRemove = await page.textContent("#table-area");
  record("UC-01b", "칩 ✕로 학과 빼기 → 2개 미만이면 표 대신 안내", /하나 더/.test(afterRemove) && new URL(page.url()).searchParams.get("d") === "vietnamese", "");
  await page.goto(`${BASE}/index.html?d=vietnamese,chufs2`);

  // ---------- 새 서울캠퍼스 학과 및 상한 3개 ----------
  const expanded = await ctx.newPage();
  watch(expanded);
  await expanded.goto(`${BASE}/index.html?d=ellt,econ,somd`);
  const expandedNames = await expanded.locator(".compare .col-head .name").allTextContents();
  record("41개 학과 공통 신청 정보", "두 학번과 이수 구분에 공통 신청 방법·학점·시기 적용", await expanded.evaluate(() => {
    const {rows, cohorts, answer} = window.CompareRows;
    const departments = window.Store.loadData().departments;
    const expectedByTrack = {
      "이중전공": ["종합정보시스템 → 전공/교직관리 → 이중전공 신청", "42학점", "2026.11.24. 10:00 ~ 11.30. 16:00 (접수 종료)"],
      "부전공": ["종합정보시스템", "21학점", "7월 중순·1월 중순 (정확한 날짜는 공지 확인)"]
    };
    if (departments.length !== 41) return false;
    return departments.every(dept => cohorts.every(year =>
      Object.entries(expectedByTrack).every(([track, expected]) =>
        ["method", "credits", "period"].every((id, index) => {
          const result = answer(dept, rows.find(row => row.id === id), year, track);
          const usesNotice = track === "이중전공" && id !== "credits";
          return result.text === expected[index] && (usesNotice
            ? result.cell.basis.applies.includes("2026-2학기 최초 이중전공 신청") && result.sources[0]?.url.includes("hufs/11282/subview.do?enc=")
            : result.cell.basis.applies.includes("신청 자격 충족 시") && result.sources[0]?.url.includes("20260818_sugang_h1"));
        })
      )
    ));
  }));
  record("서울캠퍼스 학과 확대", "새 학과를 비교하고, 미확인 학사정보는 공식 학과 링크로 안내",
    expandedNames.join(",") === "ELLT학과,경제학부,자유전공학부(서울)" &&
    await expanded.locator('[data-row="intro"] td .answer').count() === 3 &&
    await expanded.locator('[data-row="graduation"] td a.btn-unknown').count() === 0);
  const econCell = id => expanded.locator(`[data-row="${id}"] td`).nth(1);
  const missingEconomics = async () => expanded.locator("table.compare tbody tr").evaluateAll(rows =>
    rows.some(row => row.querySelectorAll("td")[1]?.querySelector(".btn-unknown")));
  record("경제학부 공식 자료", "졸업 규정·진로·이중전공 필수와 경제학부 원본 링크 표시",
    !(await missingEconomics()) &&
    (await econCell("graduation").innerText()).includes("TESAT 2등급 이상") &&
    (await econCell("career").innerText()).includes("금융권") &&
    (await econCell("required").innerText()).includes("거시경제학") &&
    await econCell("graduation").locator('a[href*="/bbs/econ/710/1990/"]').count() === 1);
  for (const year of ["15~24학번", "25학번 이후"]) {
    await expanded.selectOption("#year", year);
    await expanded.selectOption("#track", "부전공");
    record("경제학부 부전공 " + year, "전공필수 의무 없음과 공통 21학점 표시",
      (await econCell("required").locator(".answer").textContent()) === "의무 없음" &&
      (await econCell("credits").locator(".answer").textContent()) === "21학점" && !(await missingEconomics()));
    await expanded.selectOption("#track", "이중전공");
    record("경제학부 이중전공 " + year, "전공필수 4과목과 신청 자격·선발 방식 표시",
      (await econCell("required").innerText()).includes("경제학원론(1)·(2)") && !(await missingEconomics()));
  }
  await expanded.click("#add-btn");
  record("학과 목록", "서울캠퍼스 41개 학과·학부 제공",
    await expanded.locator("#picker [data-toggle]").count() === 41);
  await expanded.goto(`${BASE}/index.html?d=iel,econ`);
  const ielText = id => expanded.locator(`[data-row="${id}"] td`).first().innerText();
  record("국제통상학과 학사정보", "학과 진로, 졸업 기준, 공통 신청·선발 및 지정 과목표 제공",
    (await ielText("career")).includes("국제기구") && (await ielText("graduation")).includes("126학점") &&
    (await ielText("graduation")).includes("134학점") && (await ielText("eligibility")).includes("두 번째 학기") &&
    (await ielText("selection")).includes("평점평균 100%") && (await ielText("required")).includes("이중전공에 적용되는 과목과 예외는 학과 확인 필요") &&
    await expanded.locator('[data-row="required"] td').first().locator('a[href*="H1_2026-2_manual.xls"]').count() === 1);
  await expanded.goto(`${BASE}/index.html?d=hufsdis,hufsrussia,eicc`);
  const firstRequired = () => expanded.locator('[data-row="required"] td .answer').allTextContents();
  const recentRequired = await firstRequired();
  await expanded.selectOption("#year","15~24학번");
  const earlierRequired = await firstRequired();
  record("학과별 전필의 학번 구분", "국제학부·노어과·EICC의 학번 및 전공 구분을 적용",
    recentRequired.length === 3 && recentRequired[0].includes("26학번") && recentRequired[1].includes("초급러시아어") &&
    recentRequired[2].includes("통번역기초실습") && earlierRequired[2] === "의무 없음");
  await expanded.selectOption("#track","부전공");
  record("부전공 전공필수 면제", "학과가 명시한 세 학과의 부전공 필수 면제 표시",
    (await firstRequired()).join("|") === "의무 없음|의무 없음|의무 없음");
  record("공식 홈페이지 15곳", "전달받은 학과를 유지하며 공식 출처를 연결",
    await expanded.evaluate(ids => ids.every(id => {
      const d = window.BASE_DATA.departments.find(value => value.id === id);
      return d?.cells.intro.status === "unverified" && d.cells.graduation.summary &&
        d.cells.graduation.basis.sources.every(source => source.url.startsWith("https://"));
    }), ["hufsdis","neds","hufsrussia","deutsch","malayindo","mongolian","commu","vietnamese","scan","hufspain","arab","elc","hufsee","eicc","germanedu"]));
  await expanded.goto(`${BASE}/index.html?d=chufs1,ssai,ellt`);
  record("추가 22개 학과", "공식 홈페이지와 소개·진로·졸업·전공 신청 근거 연결",
    await expanded.evaluate(expected => Object.entries(expected).every(([id, home]) => {
      const dept = window.BASE_DATA.departments.find(value => value.id === id);
      return dept?.home_url === home && ["intro", "career", "graduation", "double"].every(key => {
        const cell = dept.cells[key];
        return Boolean((cell.summary || cell.facts?.length) && cell.basis.sources.every(source => source.url.startsWith("https://")));
      });
    }), {"cle":"https://cle.hufs.ac.kr/cle/index.do","fe":"https://fe.hufs.ac.kr/fe/index.do","hufsjp":"https://hufsjp.hufs.ac.kr/hufsjp2/index.do","italiano":"https://italiano.hufs.ac.kr/italiano/index.do","india":"https://india.hufs.ac.kr/india/index.do","hufsjp1":"https://hufsjp1.hufs.ac.kr/hufsjp/index.do","somd":"https://somd.hufs.ac.kr/somd/index.do","hufspol":"https://hufspol.hufs.ac.kr/hufspol/index.do","chufs1":"https://chufs1.hufs.ac.kr/chufs/index.do","thai":"https://thai.hufs.ac.kr/thai/index.do","turkazeri":"https://turkazeri.hufs.ac.kr/turkazeri/index.do","iran":"https://iran.hufs.ac.kr/iran/index.do","portuguese":"https://portuguese.hufs.ac.kr/portuguese/index.do","hufsfr":"https://hufsfr.hufs.ac.kr/hufsfr/index.do","hufskle":"https://hufskle.hufs.ac.kr/hufskle/index.do","hufspa":"https://hufspa.hufs.ac.kr/hufspa/index.do","ellt":"https://ellt.hufs.ac.kr/ellt/index.do","hufskfl":"https://hufskfl.hufs.ac.kr/hufskfl/index.do","langai":"https://langai.hufs.ac.kr/langai/index.do","ld":"https://ld.hufs.ac.kr/ld/index.do","lt":"https://lt.hufs.ac.kr/lt/index.do","ssai":"https://ssai.hufs.ac.kr/ssai/index.do"}));
  const updatedGraduation = await expanded.locator('[data-row="graduation"] td .answer').allTextContents();
  const updatedSelection = await expanded.locator('[data-row="selection"] td .answer').allTextContents();
  record("학과·시점별 예외", "중국언어문화학부 논문 폐지와 SSAI 2026-2 별도 선발 표시",
    updatedGraduation[0].includes("2025년 9월 1일") && updatedGraduation[0].includes("폐지") &&
    updatedSelection[1].includes("서류심사") &&
    (await expanded.locator('[data-row="selection"] td').nth(1).locator("details ul").textContent()).includes("학부 이메일"));
  await expanded.goto(`${BASE}/index.html?d=ld,lt`);
  await expanded.selectOption("#track","부전공");
  record("LD·LT 부전공 제한", "학교 공통 행과 별개로 해당 학부의 부전공 제한 표시",
    (await expanded.locator('[data-row="required"] td .answer').allTextContents())
      .every(answer => answer === "이수 불가(부전공 미운영)"));
  await expanded.goto(`${BASE}/index.html?d=biz,chufs2,mongolian`);
  await expanded.selectOption("#year","15~24학번");
  const previousRequirements = await expanded.locator('[data-row="required"] .answer').allTextContents();
  await expanded.selectOption("#track","부전공");
  const earlierMinor = await expanded.locator('[data-row="required"] .answer').allTextContents();
  await expanded.selectOption("#year","25학번 이후");
  const recentMinor = await expanded.locator('[data-row="required"] .answer').allTextContents();
  record("전공필수 학번별 보완", "중국외교통상 15~24학번과 몽골학과 부전공 예외 표시",
    previousRequirements[0].includes("중급재무회계") && previousRequirements[1].includes("생활중국어") &&
    earlierMinor[2].includes("초급몽골어문법") && recentMinor[2].includes("지정 전공필수 없음"));

  await expanded.goto(`${BASE}/index.html?d=vietnamese,somd`);
  const currentNotes = await expanded.locator('[data-row="required"] .unknown p').allTextContents();
  await expanded.selectOption("#year","15~24학번");
  const earlierUnknown = await expanded.locator('[data-row="required"] .unknown p').allTextContents();
  record("확인 불가 사유", "베트남어과 필수 과목명과 자유전공학부 타 학과 진입 미확인 사유 표시",
    currentNotes.length === 2 && currentNotes[0].includes("필수 과목명") &&
    currentNotes[1].includes("타 학과 학생") && earlierUnknown.length === 1 &&
    earlierUnknown[0].includes("15학번 적용 여부") &&
    (await expanded.locator('[data-row="required"] .answer').last().textContent()).includes("이수 불가"));
  record("전공필수 미확인 전체 집계", "학생·운영자 공통 데이터에서 4칸만 미확인 상태",
    await expanded.evaluate(() => {
      const {rows, cohorts, tracks, answer} = window.CompareRows;
      const missing = window.Store.loadData().departments.flatMap(dept => cohorts.flatMap(year =>
        tracks.flatMap(track => rows.filter(row => !answer(dept, row, year, track).text)
          .map(row => [dept.id, year, track, row.id].join("/")))));
      return missing.length === 4 &&
        missing.every(entry => entry.startsWith("vietnamese/") || entry.startsWith("somd/25학번 이후/"));
    }));
  record("수정된 LD·LT 기준과 AI 지원 요건", "학교 첨부표를 학과별로 적용하고 15~24학번·25학번 이후 우선학점 안내를 구분",
    await expanded.evaluate(() => {
      const {answer, rows} = window.CompareRows;
      const departments = window.Store.loadData().departments;
      const result = (deptId, rowId, year = "25학번 이후") =>
        answer(departments.find(dept => dept.id === deptId), rows.find(row => row.id === rowId), year, "이중전공");
      const notes = (deptId, rowId, year) => result(deptId, rowId, year).cell.applicationDetails.join(" ");
      return result("ld","eligibility").text.includes("3.8") &&
        notes("ld","eligibility").includes("TOEIC 885") &&
        result("lt","eligibility").text.includes("4.0") && notes("lt","eligibility").includes("TOEIC 920") &&
        result("langai","eligibility").text.includes("컴퓨팅사고") &&
        result("hufspol","selection").text.includes("면접 30%") &&
        result("econ","selection").text === "평점평균 100%" &&
        notes("econ","selection","15~24학번").includes("1지망 34학점") &&
        notes("econ","selection").includes("1지망 32학점") &&
        result("ld","eligibility").sources.some(source => source.url.includes("153233/download.do"));
    }));
  await expanded.close();
  const p3 = await ctx.newPage();
  watch(p3);
  await p3.route("**/data/departments.js*", async (route) => {
    const res = await route.fetch();
    let body = await res.text();
    body += `\n(function(){const D=window.BASE_DATA;const s=D.departments[1];["t1","t2","t3"].forEach((id,i)=>{const c=JSON.parse(JSON.stringify(s));c.id=id;c.name="시험학과"+(i+1);D.departments.push(c);});})();`;
    route.fulfill({ response: res, body });
  });
  await p3.goto(`${BASE}/index.html?d=biz,chufs2,t1`);
  await p3.click("#add-btn");
  const t2Disabled = await p3.$eval('[data-toggle="t2"]', (b) => b.disabled);
  const sel = await p3.$$eval(".chip", (x) => x.length);
  await p3.goto(`${BASE}/index.html?d=biz,chufs2,t1,t2`);
  const sel4 = await p3.$$eval(".chip", (x) => x.length);
  record("상한 3개", "3개 선택 후 4번째 학과는 고를 수 없음 (주소로 4개 줘도 3개만)", sel === 3 && t2Disabled && sel4 === 3, `선택 ${sel}개, 4번째 비활성 ${t2Disabled}`);
  const cols3 = await p3.$$eval("table.compare thead .name", (x) => x.length);
  const rows3 = await p3.$$eval("table.compare tbody tr[data-row]", (x) => x.length);
  record("NFR-02", "학과를 바꿔도 열=학과·행=항목 구조 유지", cols3 === 3 && rows3 === rows.length, `열 ${cols3}개 학과, 행 ${rows3}개`);
  await shot(p3, "04_compare_3depts.png");
  await p3.close();

  // ---------- E-3 비교 실패 ----------
  const p4 = await ctx.newPage();
  watch(p4);
  await p4.goto(`${BASE}/index.html?simulate=fail&d=biz,chufs2`);
  const errTxt = await p4.textContent("#table-area");
  const chipsKept = await p4.$$eval(".chip", (x) => x.length);
  record("E-3", "데이터 오류 시 오류 안내·다시 시도, 선택한 학과는 유지", /불러오지 못했어요/.test(errTxt) && (await p4.$("#retry")) && chipsKept === 2, `칩 ${chipsKept}개`);
  await shot(p4, "05_error.png", false);
  await p4.close();

  // ---------- 이용 안내 ----------
  const g = await ctx.newPage();
  watch(g);
  await g.goto(`${BASE}/guide.html`);
  record("안내", "이용 안내 화면 표시·비공식 안내 문구", /이 사이트는 이렇게 써요/.test(await g.textContent("h1")) && /공식 사이트가 아닙니다/.test(await g.textContent(".site-header")), "");
  await g.close();

  // ---------- 운영자: 더미 로그인, UC-05, UC-03 ----------
  const a = await ctx.newPage();
  watch(a);
  await a.goto(`${BASE}/admin.html`);
  await a.fill("#uid", "operator1");
  await a.fill("#pw", "wrong");
  await a.click('#login-form button[type="submit"]');
  const lm = await a.textContent("#login-msg");
  const appHidden = await a.$eval("#app", (x) => x.classList.contains("hidden"));
  record("로그인a", "잘못된 비밀번호 → 운영자 화면 진입 불가", appHidden && /올바르지 않아요/.test(lm), lm.trim());
  await a.fill("#pw", "demo1234");
  await a.click('#login-form button[type="submit"]');
  const repRows = await a.$$eval("#report-list tbody tr", (x) => x.map((r) => r.textContent.replace(/\s+/g, " ")));
  const memo = await a.innerHTML("#report-memo");
  record("UC-05", "운영자 화면에서 학생 신고 확인 (학과·항목·유형·내용)",
    repRows.length === 1 && /전공 필수 과목/.test(repRows[0]) && /다른 학과나/.test(repRows[0]) && /접수/.test(repRows[0]) && memo.includes("&lt;img") && !(await a.$("#report-memo img")),
    repRows[0] && repRows[0].trim());
  const ed = (s) => `#edit-reports-ed-${s}`;
  const disabled0 = await a.$eval(ed("save"), (b) => b.disabled);
  await a.check(ed("confirm"));
  const disabled1 = await a.$eval(ed("save"), (b) => b.disabled);
  record("UC-03a", "'직접 대조' 체크 전에는 갱신 저장 불가", disabled0 && !disabled1, "");
  await a.fill(ed("url"), "javascript:alert(1)");
  await a.click(ed("save"));
  const em = await a.textContent(ed("err"));
  record("NFR-01c", "올바르지 않은 링크 저장 거부", /http/.test(em), em.trim());
  await a.fill(ed("url"), "https://vietnamese.hufs.ac.kr/vietnamese/4695/subview.do");
  await a.check('#edit-reports input[value="verified"]');
  await a.fill(ed("summary"), "<img src=x onerror=alert(1)> 시험: 전공 필수 과목을 확인했습니다.");
  await a.fill(ed("applies"), "시험용 기준");
  await a.fill(ed("label"), "베트남어과 › 교과목 안내");
  await a.click(ed("save"));
  await a.waitForSelector("#edit-reports .msg-ok");
  const st = await a.textContent("#report-list tbody tr .st");
  const cnt = await a.textContent("#cnt-reports");
  record("UC-03", "갱신 저장 → 신고 '갱신 완료', 미처리 0건", /갱신 완료/.test(st) && cnt.trim() === "0", `상태 ${st}, 미처리 ${cnt}`);
  await shot(a, "06_admin_reports.png");

  // 학생 화면 자동 갱신 (다른 탭 storage 이벤트)
  await page.waitForFunction(() => !document.querySelector("table.compare tr[data-row=required] td:first-of-type a.btn-unknown"), null, { timeout: 5000 }).catch(() => {});
  const cell = await page.$eval("table.compare tr[data-row=required] td:first-of-type", (td) => td.innerHTML);
  record("UC-03b", "운영자 저장 → 열려 있던 학생 화면이 자동 갱신 · 원본 대조일 표시", cell.includes(`원본 대조 ${todayDot}`) && !/btn-unknown/.test(cell), "");
  record("보안", "운영자 입력의 HTML이 실행되지 않고 글자로 표시", !(await page.$("table.compare img")) && cell.includes("&lt;img"), "");
  await shot(page, "07_student_after_update.png");
  await page.goto(`${BASE}/index.html?d=biz,chufs2`);

  // 학과 정보 관리 탭
  await a.click("#tab-manage");
  record("운영자 학과 선택", "학과 선택 전에는 관리 표와 편집창을 표시하지 않음",
    await a.locator("#selected-dept").isHidden() && await a.locator("#row-matrix .matrix-cell").count() === 0);
  record("운영자 학과 확대", "41개 학과를 선택할 수 있음",
    await a.locator('#row-dept option:not([value=""])').count() === 41);
  await a.selectOption("#row-dept","econ");
  const econItems = await a.locator('#row-matrix .matrix-cell').evaluateAll(cells =>
    cells.length > 0 && cells.every(cell => cell.dataset.dept === "econ"));
  record("학과 한 곳만 표시", "학과를 선택하면 현재 학과의 내용만 표시",
    econItems && (await a.textContent("#row-matrix thead")).includes("경제학부") &&
    await a.locator('#grid [data-cell^="econ|"]').count() === 4);
  record("운영자 경제학부", "선택한 경제학부의 졸업요건·전공필수 표시와 자료 상태",
    (await a.textContent('#row-matrix [data-question="graduation"]')).includes("TESAT 2등급") &&
    (await a.textContent('#row-matrix [data-question="required"]')).includes("미시경제학") &&
    (await a.textContent("#grid-sum")).includes("확인 불가 0"));
  await a.selectOption("#row-dept","somd");
  record("운영자 미확인 사유", "운영자 비교표에 자유전공학부의 미확인 사유 표시",
    (await a.textContent('#row-matrix [data-question="required"]')).includes("타 학과 학생"));
  await a.selectOption("#row-dept","chufs2");
  await a.locator("#source-records summary").click();
  const grid = await a.textContent("#grid-sum");
  await a.click('[data-cell="chufs2|graduation"]');
  const panel = await a.textContent("#edit-manage");
  record("UC-03c", "선택 학과의 원본 항목도 편집 가능",
    /중국외교통상학부 · 원본 대조 완료 0/.test(grid) && /중국외교통상학부 · 졸업 요건/.test(panel) &&
    await a.locator('#grid [data-cell^="econ|"]').count() === 0, grid);
  await shot(a, "08_admin_manage.png");

  record("운영자 교과과정 제거", "관리 상태표와 항목 목록에서 교과과정 제외",
    await a.locator('#grid button[data-cell$="|curriculum"], #row-item option[value="courses"], #row-item option[value="requiredCourses"], #row-matrix button[data-question="courses"], #row-matrix button[data-question="requiredCourses"]').count() === 0);
  record("운영자 적용 학번", "운영자 화면에서도 두 학번 구간만 선택 가능",
    await cohortOptions(a, "#row-year") === "25학번 이후|15~24학번");
  const operatorValue = id => a.locator(`#row-matrix [data-question="${id}"]`).textContent();
  const doubleCredits = await operatorValue("credits");
  record("운영자 공통 신청 정보", "선택한 학과의 이중전공 공통 행 표시",
    await a.locator('#row-matrix [data-question="method"]').textContent() === "종합정보시스템 → 전공/교직관리 → 이중전공 신청" &&
    doubleCredits === "42학점" && (await operatorValue("period")).includes("접수 종료"));
  record("운영자 이중전공 공고", "운영자도 발표 예정일과 접수 안내를 확인",
    (await a.locator('#row-matrix [data-question="period"]').textContent()).includes("접수 종료") &&
    (await a.locator('#row-matrix details li').allTextContents()).some(note => note.includes("2027년 1월 중순~하순")));
  await a.selectOption("#row-track","부전공");
  record("운영자 공통 이수학점", "이수 구분 변경 시 21학점으로 갱신", await operatorValue("credits") === "21학점");
  await a.selectOption("#row-track","이중전공");
  await a.selectOption("#row-dept","biz");
  const editRows = await a.evaluate(() => window.CompareRows.rows.length);
  record("세부 항목 목록", "운영자가 모든 학생 비교 항목을 선택 가능", await a.locator("#row-item option").count() === editRows);
  await a.click('#row-matrix [data-dept="biz"][data-question="graduation"]');
  record("표에서 편집", "선택한 학과의 항목을 눌러 편집",
    await a.locator("#row-matrix .matrix-cell").count() === editRows &&
    await a.inputValue("#row-item") === "graduation" && await a.inputValue("#row-dept") === "biz" &&
    await a.locator("#edit-manage .edit-panel").count() === 0);
  await a.check('#edit-row input[value="verified"]');
  await a.fill("#edit-row-ed-summary","시험용 대체 방법");
  await a.check("#edit-row-ed-confirm");
  await a.click("#edit-row-ed-save");
  await page.locator('[data-row="graduation"] td').first().getByText("시험용 대체 방법",{exact:true}).waitFor();
  await a.reload();
  await a.click("#tab-manage");
  await a.selectOption("#row-dept","biz");
  await a.selectOption("#row-item","graduation");
  record("세부 항목 갱신", "관리자 저장값이 학생 표와 새로 연 관리자 화면에 반영", await a.inputValue("#edit-row-ed-summary") === "시험용 대체 방법");
  for (const [selector,value] of [["#year","15~24학번"],["#track","부전공"]]) {
    await page.selectOption(selector,value);
    record("기준 분리 " + selector, "다른 조건의 같은 항목은 기존 값 유지", !(await page.locator('[data-row="graduation"] td:first-of-type').innerText()).includes("시험용 대체 방법"));
    await page.selectOption(selector,{index:0});
  }
  await a.click("#edit-row-ed-revert");
  await a.click("#edit-row-ed-revert");
  await page.waitForFunction(() => !document.querySelector('[data-row="graduation"] td:first-of-type')?.textContent.includes("시험용 대체 방법"));
  record("세부 항목 복원", "선택한 기준의 수정만 취소", /126학점/.test(await a.inputValue("#edit-row-ed-summary")));
  // 변경 후보 (시연)
  await a.click("#tab-changes");
  await a.click("#sim-check");
  const ch = await a.$$eval("#changes tbody tr", (x) => x.length);
  const pend = await a.textContent("#cnt-changes");
  await a.click('#changes [data-edit="chufs2|graduation"]');
  record("변경 후보에서 학과 열기", "변경 후보가 해당 학과만 선택하고 원본 편집창을 엶",
    await a.inputValue("#row-dept") === "chufs2" &&
    await a.locator("#edit-manage-ed-url").isVisible() &&
    await a.locator('#row-matrix [data-dept="biz"]').count() === 0);
  await a.click("#tab-changes");
  await a.click("#changes [data-apply]");
  const chSt = await a.textContent("#changes tbody tr .st");
  record("정오점검", "'지금 점검 실행(시연)' → 변경 후보 등록, 운영자가 반영 완료 처리", ch === 1 && pend.trim() === "1" && /반영 완료/.test(chSt), `${ch}건 → ${chSt}`);
  await shot(a, "09_admin_changes.png");

  // ---------- 휴대전화 화면 ----------
  const m = await browser.newContext({ ...devices["iPhone 13"] });
  await m.route(/hufs\.ac\.kr/, (r) => r.fulfill({ status: 200, body: "ok" }));
  await mockExternal(m);
  const mp = await m.newPage();
  watch(mp);
  await mp.goto(`${BASE}/index.html?d=biz,chufs2`);
  await mp.waitForSelector("table.compare");
  const overflow = await mp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  const sticky = await mp.$eval("table.compare tbody th", (th) => getComputedStyle(th).position);
  const small = await mp.$$eval("a.btn-unknown, .chip button, #add-btn, .link-btn", (els) => els.filter((e) => e.getBoundingClientRect().height < 44).length);
  record("모바일", "휴대전화: 페이지 가로 넘침 없음(표만 스크롤), 첫 열 고정, 터치 영역 44px", !overflow && sticky === "sticky" && small === 0, `고정=${sticky}, 44px 미만 ${small}개`);
  await shot(mp, "10_mobile.png", false);
  await m.close();

  record("콘솔", "자바스크립트 오류 없음", errors.length === 0, errors.join(" | "));

  fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify({ run_at: new Date().toISOString(), results }, null, 2));
  const fail = results.filter((r) => !r.pass).length;
  console.log(`\n${results.length - fail}/${results.length} 통과`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})();
