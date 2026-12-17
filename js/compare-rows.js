/* 학번 구간은 등록된 졸업요건 표의 구분을 따른다. 학점·조건은 Store의 최신 셀에서 읽는다. */
(() => {
  "use strict";
  const cohorts = ["25학번 이후", "15~24학번", "14학번 이전"];
  const fact = (cell, label) => (cell.facts || []).find(f => f.label === label);
  const value = (cell, label) => {
    const f = fact(cell, label);
    return f && !f.unavailable ? f.value : "";
  };
  const detail = (cell, prefix) => (cell.details || []).find(line => line.startsWith(prefix)) || "";
  const join = (...parts) => parts.filter(Boolean).join(" · ");
  const part = (text, pattern) => (text.match(pattern) || [])[1] || "";
  function credits(cell, year, track) {
    const text = value(cell, track);
    if (track === "부전공") {
      return text.split(",")[0] || detail(cell, "부전공:").replace(/^부전공:\s*/, "");
    }
    if (text.includes("학번") && !text.includes(year)) return "";
    return text.split("(")[0].trim();
  }
  function required(cell, year, track) {
    if (track === "부전공") {
      if (/전공\s*필수\s*과목\s*없음/.test(value(cell, track))) return "의무 없음";
      return value(cell, "부전공 필수 과목");
    }
    const text = value(cell, "필수");
    if (text.includes("학번") && !text.includes(year)) return "";
    return text.replace(/\s*\([^()]*학번[^()]*\)$/, "");
  }
  const rows = [];
  function row(id, group, label, key, read) {
    rows.push({id, group, label, key, read});
  }
  row("eligibility", "전공 신청", "신청 자격", "double", (c, y, t) => {
    if (t === "부전공") return value(c, "부전공 신청 자격");
    return join(value(c, "대상"), value(c, "자격"), detail(c, "글로벌캠퍼스").split("(")[0]);
  });
  row("selection", "전공 신청", "선발 방식", "double", (c, y, t) => value(c, t === "이중전공" ? "선발" : "부전공 선발"));
  row("credits", "전공 이수", "이수학점", "double", credits);
  row("required", "전공 이수", "전공 필수 과목", "double", required);
  row("period", "전공 신청", "신청 시기", "double", (c,y,t) => value(c,t+" 시기") || value(c,"시기"));
  row("method", "전공 신청", "신청 방법", "double", (c,y,t) => value(c,t === "이중전공" ? "방법" : "부전공 신청 방법"));
  row("allocation", "전공 신청", "배정 기준(공통)", "double", () => "");
  row("exam", "졸업 요건", "졸업시험·논문 공통 기준", "graduation", () => "");
  row("thesis", "졸업 요건", "졸업논문 필수 여부", "graduation", c => value(c,"졸업논문 필수 여부"));
  row("alternative", "졸업 요건", "논문 대체 방법", "graduation", c => value(c,"논문 대체 방법"));
  row("language", "졸업 요건", "공인어학성적 기준", "graduation", c =>
    value(c,"외국어 인증") || part(value(c,"공통"), /,\s*(.+(?:FLEX|HSK).*)/));
  row("foreignClass", "졸업 요건", "원어강의 의무", "graduation", c => value(c,"원어강의 의무"));
  row("total", "졸업 요건", "학부 졸업 총학점", "graduation", (c,y) => part(value(c,y), /총\s*(\d+\s*학점)/));
  row("gpa", "졸업 요건", "졸업 평점", "graduation", c => part(value(c,"학점·평점"), /총 평점\s*(.+)/));
  row("registration", "졸업 요건", "등록 횟수", "graduation", c => value(c,"등록"));
  row("requiredCourses", "교과과정", "학번별 필수교과", "graduation", (c,y) =>
    detail(c, "필수교과(" + y + "):").split(": ")[1]);
  row("courses", "교과과정", "주요 개설 과목", "curriculum", c => c.summary ||
    (c.courses || []).map(x => join(x.name, x.credit != null && x.credit+"학점", x.req)).join(", ") ||
    (c.facts || []).filter(f => !f.unavailable && f.value).map(f => f.value).join(", "));
  row("intro", "학과 소개·진로", "학과 소개", "intro", c => c.summary);
  row("career", "학과 소개·진로", "졸업 후 진로", "career", c => join(c.summary, (c.tags || []).join(", ")));
  function canonical(text) {
    const compact = text.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
    if (/^(의무없음|필수아님|비필수|의무아님)$/.test(compact)) return "의무없음";
    return compact
      .replace(/^최소(\d+학점)$/, "$1이상")
      .replace(/^최대(\d+학점)$/, "$1이하")
      .replace(/토익/g, "toeic").replace(/토플/g, "toefl");
  }
  const tracks = ["이중전공", "부전공"];
  const editKey = (id, year, track) => JSON.stringify([id, year, track]);

  // 학과별 자료에서 찾지 못한 항목만 서울 수강편람의 공통 기준으로 보완한다.
  function guide(dept, id, year, track) {
    if (!["biz","chufs2"].includes(dept.id) || !cohorts.includes(year) || !tracks.includes(track)) return;
    const minor = track === "부전공";
    const recent = year === cohorts[0], early = year === cohorts[2];
    const scope = early ? "07~14학번만 적용 (06학번 이전 별도 확인)" : year;
    const campus = dept.id === "chufs2" ? " / 글로벌캠퍼스 학생은 23학번부터 가능" : "";
    const rules = {
      eligibility: [minor ? "2개 학기 이상 재학생 및 휴학생" : "최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생 및 휴학생", "79~80"],
      selection: minor ? ["배정 비율 제한 없이 신청한 부전공으로 배정", "80"] :
        ["최초: 입학정원의 150% 이내 / 변경: 포기·미달 여석 내 배정 (학과별 세부 기준 확인 필요)", "79"],
      allocation: minor ? [dept.id === "chufs2" ? "글로벌캠퍼스 학생은 23학번부터 신청 가능" : "캠퍼스별 이수학점 인정 조건 확인", "80~81"] :
        ["1학년(2개 학기) 이수, " + (recent ? 32 : 34) + "학점 이상 이수자 우선 배정. 학과별 자격 별도 적용", "79"],
      period: minor ? ["매년 7월 중순 · 1월 중순", "80"] :
        ["최초: 5월 말·11월 말 / 변경: 5월 초·11월 초 (정확한 날짜는 공지 확인)", "79"],
      method: ["종합정보시스템 → 전공/교직관리", "79"],
      credits: [minor ? "21학점" : early ? "54학점" : "42학점", "79"],
      total: [recent ? "126학점" : "134학점", recent ? "14" : early ? "16" : "15", scope + " · 일반과정 제1전공 기준"],
      gpa: ["2.00 이상", "12", "전체 평점평균"],
      exam: minor ? ["학과에 따라 부과 가능. 해당 학과에 확인", "81"] :
        ["졸업시험 또는 논문 통과 필수. 방식과 일정은 학과별 확인", "17"]
    };
    if (!rules[id]) return;
    const [summary, pages, applies = scope + " · " + track] = rules[id];
    const label = "서울 2026-2 수강편람 " + pages + "쪽";
    return {status:"unverified", summary:summary + (id === "eligibility" && !minor ? campus : ""),
      basis:{applies, source_label:label, collected_at:"2026-12-17",
        sources:[{label, url:"https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"}]}};
  }

  function answer(dept, row, year, track) {
    const edit = dept.rowEdits?.[editKey(row.id, year, track)];
    let cell = edit || dept.cells[row.key];
    let text = cell.status === "unavailable" ? "" : ((edit ? edit.summary : row.read(cell,year,track)) || "").trim();
    if (/^(미확인|확인\s*불가)$/.test(text)) text = "";
    if (!edit && !cell._edited && cell.status === "unverified" && !text) {
      const supplement = guide(dept, row.id, year, track);
      if (supplement) { cell = supplement; text = cell.summary; }
    }
    if (text && canonical(text) === "의무없음") text = "의무 없음";
    const period = !edit && row.id === "period" && (fact(cell,track+" 시기") || fact(cell,"시기"));
    const sources = (cell.basis.sources || []).filter(s => /^https?:\/\//i.test(s.url));
    const url = (period && period.url) || sources[0]?.url || dept.home_url;
    return {cell, text, url, sources, edited: !!edit, comparison: text ? canonical(text) : null};
  }
  window.CompareRows = {rows, cohorts, tracks, answer, editKey};
})();
