/* 학번 구간은 등록된 졸업요건 표의 구분을 따른다. 학점·조건은 Store의 최신 셀에서 읽는다. */
(() => {
  "use strict";
  const cohorts = ["25학번 이후", "15~24학번"];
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
  function requiredFact(cell, year, track) {
    const label = track === "부전공" ? "부전공 필수 과목" : "필수";
    return fact(cell, label + "(" + year + ")") || fact(cell, label);
  }
  function required(cell, year, track) {
    const entry = requiredFact(cell, year, track);
    if (entry?.unavailable) return "";
    if (track === "부전공") {
      return entry?.value || (/전공\s*필수\s*과목\s*없음/.test(value(cell, track)) ? "의무 없음" : "");
    }
    const text = entry?.value || "";
    if (entry?.label !== "필수") return text;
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
  row("graduation", "졸업 요건", "졸업요건", "graduation", c => c.summary);
  // 기존 항목별 자료를 읽어 통합 졸업요건의 초기값으로 사용한다.
  const graduationSources = [
  graduationSource("exam", "졸업 요건", "졸업시험·논문 공통 기준", "graduation", () => ""),
    graduationSource("thesis", "졸업 요건", "졸업논문 필수 여부", "graduation", c => value(c,"졸업논문 필수 여부")),
    graduationSource("alternative", "졸업 요건", "논문 대체 방법", "graduation", c => value(c,"논문 대체 방법")),
    graduationSource("language", "졸업 요건", "공인어학성적 기준", "graduation", c =>
      value(c,"외국어 인증") || part(value(c,"공통"), /,\s*(.+(?:FLEX|HSK).*)/)),
    graduationSource("foreignClass", "졸업 요건", "원어강의 의무", "graduation", c => value(c,"원어강의 의무")),
    graduationSource("total", "졸업 요건", "학부 졸업 총학점", "graduation", (c,y) => part(value(c,y), /총\s*(\d+\s*학점)/)),
    graduationSource("gpa", "졸업 요건", "졸업 평점", "graduation", c => part(value(c,"학점·평점"), /총 평점\s*(.+)/)),
    graduationSource("registration", "졸업 요건", "등록 횟수", "graduation", c => value(c,"등록")),
  ];
  function graduationSource(id, group, label, key, read) {
    return {id, key, label, read};
  }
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

  const sharedApplicationRows = new Set(["method", "credits", "period"]);

  const currentApplicationRows = new Set(["eligibility", "selection", "period", "method"]);

  function applicationGuide(dept, row, year, track) {
    const application = window.BASE_DATA.doubleApplication;
    if (!application || dept.campus !== "서울" || track !== "이중전공" ||
        !cohorts.includes(year) || !currentApplicationRows.has(row.id)) return;
    const rule = application.departments[dept.id] || {};
    const original = dept.cells.double;
    const contact = rule.contact ? "학과 문의 · " + rule.contact : "";
    const minimum = year === "25학번 이후" ? 32 : 34;
    const sources = [application.notice];
    if (row.id === "selection" || row.id === "eligibility") sources.push(application.workbook);
    if (row.id === "selection" && rule.source) sources.push(rule.source);
    if (row.id === "method") sources.push(...application.forms);
    const qualification = value(original, "자격");
    const rows = {
      eligibility: {
        summary: join(application.eligibility, qualification === "학교 공통 신청 자격" ? "" : qualification),
        notes: [...(rule.eligibilityNotes || []), ...application.eligibilityNotes, contact]
      },
      selection: {
        summary: value(original, "선발"),
        notes: [...(rule.selectionNotes || []),
          "배정 순서: 1지망 " + minimum + "학점 이상 → 1지망 미만 → 2지망 " + minimum + "학점 이상 → 2지망 미만.",
          ...application.selectionNotes, contact]
      },
      period: {summary: application.period, notes: application.periodNotes},
      method: {summary: application.method, notes: [...(rule.methodNotes || []), ...application.methodNotes]}
    };
    const {summary, notes} = rows[row.id];
    return {status:"unverified", summary, applicationDetails:notes.filter(Boolean),
      basis:{applies:application.term + " · " + year, source_label:application.notice.label,
        sources, collected_at:application.collectedAt}};
  }

  // 학교 공통 항목은 신청 자격을 충족하는 경우에 적용한다.
  function guide(dept, id, year, track) {
    if (!cohorts.includes(year) || !tracks.includes(track)) return;
    const shared = dept.campus === "서울" && sharedApplicationRows.has(id);
    if (!shared && !["biz","chufs2"].includes(dept.id)) return;
    const minor = track === "부전공";
    const recent = year === "25학번 이후";
    const campus = dept.id === "chufs2" ? " / 글로벌캠퍼스 학생은 23학번부터 가능" : "";
    const rules = {
      eligibility: [minor ? "2개 학기 이상 재학생 및 휴학생" : "최초: 1학년 2학기 재학생 또는 해당 학기 편입 희망자 / 변경: 3학기 이상 재학생 및 휴학생", "79~80"],
      selection: minor ? ["배정 비율 제한 없이 신청한 부전공으로 배정", "80"] :
        ["최초: 입학정원의 150% 이내 / 변경: 포기·미달 여석 내 배정 (학과별 세부 기준 확인 필요)", "79"],
      period: minor ? ["7월 중순·1월 중순 (정확한 날짜는 공지 확인)", "80"] :
        ["최초: 5월 말·11월 말 / 변경: 5월 초·11월 초 (정확한 날짜는 공지 확인)", "79"],
      method: ["종합정보시스템", "79"],
      credits: [minor ? "21학점" : "42학점", "79"],
      total: [recent ? "126학점" : "134학점", recent ? "14" : "15", year + " · 일반과정 제1전공 기준"],
      gpa: ["2.00 이상", "12", "전체 평점평균"],
      exam: minor ? ["학과에 따라 부과 가능. 해당 학과에 확인", "81"] :
        ["졸업시험 또는 논문 통과 필수. 방식과 일정은 학과별 확인", "17"]
    };
    if (!rules[id]) return;
    const scope = year + " · " + track;
    const [summary, pages, applies = shared ? scope + " · 학교 공통(신청 자격 충족 시)" : scope] = rules[id];
    const label = "서울 2026-2 수강편람 " + pages + "쪽";
    return {status:"unverified", summary:summary + (id === "eligibility" && !minor ? campus : ""),
      basis:{applies, source_label:label, collected_at:"2026-12-17",
        sources:[{label, url:"https://e-book.hufs.ac.kr/src/viewer/dt.php?host=main&site=20260818_sugang_h1"}]}};
  }

  function answer(dept, row, year, track) {
    const edit = dept.rowEdits?.[editKey(row.id, year, track)];
    let cell = edit || dept.cells[row.key];
    if (row.id === "graduation" && !edit && !cell.summary && !cell._edited && cell.status !== "unavailable") {
      const results = graduationSources.map(source => ({source, answer:answer(dept, source, year, track)}))
        .filter(entry => entry.answer.text);
      const lines = results.map(({source, answer}) => {
        if (source.id === "exam") return answer.text;
        if (source.id === "total") return "졸업 총 " + answer.text;
        if (source.id === "gpa") return "전체 평점평균 " + answer.text;
        return source.label + " " + answer.text;
      });
      const sources = [...new Map(results.flatMap(entry => entry.answer.sources)
        .map(source => [source.url + "|" + source.label, source])).values()];
      const applies = [...new Set(results.map(entry => entry.answer.cell.basis.applies).filter(Boolean))].join(" / ");
      cell = {...cell, summary:lines.join("\n"), status:"unverified",
        basis:{...cell.basis, applies:applies || cell.basis.applies, sources:sources.length ? sources : cell.basis.sources}};
    }
    const fullApplication = !edit && !cell._edited ? applicationGuide(dept, row, year, track) : null;
    if (fullApplication) cell = fullApplication;
    let text = cell.status === "unavailable" ? "" : ((edit || fullApplication ? cell.summary : row.read(cell,year,track)) || "").trim();
    if (/^(미확인|확인\s*불가)$/.test(text)) text = "";
    const commonRule = sharedApplicationRows.has(row.id);
    if (!edit && !fullApplication && !cell._edited && (commonRule || (cell.status === "unverified" && !text))) {
      const supplement = guide(dept, row.id, year, track);
      if (supplement) {
        if (row.id === "credits" && text && canonical(text) !== canonical(supplement.summary)) {
          supplement.details = ["학과 안내 · " + text];
          supplement.basis.sources.push(...cell.basis.sources);
        }
        cell = supplement;
        text = cell.summary;
      }
    }
    if (text && canonical(text) === "의무없음") text = "의무 없음";
    const period = !edit && row.id === "period" && (fact(cell,track+" 시기") || fact(cell,"시기"));
    const sources = (cell.basis.sources || []).filter(s => /^https?:\/\//i.test(s.url));
    const missingRequired = !edit && !text && row.id === "required" ? requiredFact(cell, year, track) : null;
    const url = (period && period.url) || missingRequired?.url || sources[0]?.url || dept.home_url;
    const unavailableNote = missingRequired?.unavailable ? missingRequired.note : undefined;
    return {cell, text, url, sources, unavailableNote, edited: !!edit, comparison: text ? canonical(text) : null};
  }
  // 표시할 때만 문장을 나눈다. 저장과 차이 비교에는 원래 문자열을 쓴다.
  function formatAnswer(id, text, esc) {
    const common = window.BASE_DATA.doubleApplication?.eligibility;
    if (id === "eligibility" && common && (text === common || text.startsWith(common + " · "))) {
      const conditions = text.slice(common.length).split(" · ").filter(Boolean);
      return '<span class="criterion">신청 대상</span>' + esc(common) +
        (conditions.length ? '<span class="criterion">학과별 조건</span>' + points(conditions) : "");
    }

    // 날짜와 소수점, 과목명 안의 구두점은 문장 경계로 보지 않는다.
    function points(lines) {
      const entries = lines.flatMap(line => line.split(/\n+|(?<=[가-힣)]\.)\s+/u)).map(s => s.trim()).filter(Boolean);
      if (entries.length < 2) return emphasize(entries[0] || "");
      return '<span class="points" role="list">' + entries.map(item =>
        '<span role="listitem">' + emphasize(item) + '</span>').join("") + '</span>';
    }

    function emphasize(line) {
      // 짧은 과목명이나 진로 목록만 묶는다. 설명문 속 쉼표는 그대로 둔다.
      if (id === "required" || id === "career") {
        const items = line.split(", ");
        if (items.length >= 3 && items.every(item => /^[^\s,]{1,20}$/.test(item))) {
          return '<span class="term-list">' + items.map(item => '<span>' + esc(item) + '</span>').join(", ") + '</span>';
        }
      }
      const key = /^(졸업 총|전체 평점평균|등록 횟수|공인어학성적 기준|졸업논문 필수 여부|논문 대체 방법|원어강의 의무|(?:제1전공|이중전공|부전공)(?:·(?:이중전공|부전공))*:)(?=\s)/u;
      const metric = /평점평균 \d(?:\.\d+)? 이상|\d+(?:~\d+)?학번(?: 이후|부터)?|\d+학점|(?:FLEX|TOEIC|TOEFL(?: iBT| IBT)?|IELTS) \d+(?:\.\d+)?/gu;
      return esc(line).replace(key, "<b>$1</b>").replace(metric, '<b class="metric">$&</b>');
    }

    if (id === "period") return esc(text).replace(/\(접수 종료\)$/, '<span class="closed-period">$&</span>');
    if (id === "credits") return '<b class="credits-value">' + esc(text) + '</b>';
    if (id === "method" || id === "selection") return '<b>' + esc(text) + '</b>';
    return points(text.split(" · "));
  }

  window.CompareRows = {rows, cohorts, tracks, answer, editKey, formatAnswer};
})();
