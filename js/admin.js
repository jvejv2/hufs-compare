/* 운영자 화면: 더미 로그인, UC-05 신고 확인, UC-03 정보·링크 갱신, 정오 점검 변경 후보 */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "#");
  const fmt = (iso) => (iso ? new Date(iso).toLocaleString("ko-KR", { hour12: false }) : "-");
  const md = (iso) => {
    const d = new Date(iso);
    return `${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
  };
  const today = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  };
  const STATUS = { verified: ["원본 대조 완료", "ok"], unverified: ["원본 대조 전", "open"], unavailable: ["확인 불가", "closed"] };

  // ---------- 더미 로그인 (시연용) ----------
  const DEMO = { id: "operator1", pw: "demo1234", name: "운영자1(시연)" };
  const SESSION_KEY = "hufs.adminSession.v1";
  const FAIL_KEY = "hufs.loginFail.v1";
  const mem = {};
  const ss = {
    getItem: (k) => { try { return window.sessionStorage.getItem(k) ?? mem[k] ?? null; } catch (e) { return mem[k] || null; } },
    setItem: (k, v) => { try { window.sessionStorage.setItem(k, v); } catch (e) { mem[k] = v; } },
    removeItem: (k) => { delete mem[k]; try { window.sessionStorage.removeItem(k); } catch (e) { /* 메모리만 */ } },
  };
  const loggedIn = () => ss.getItem(SESSION_KEY);
  // 브라우저 확인 창(confirm)이 막힌 화면에서도 되도록: 같은 버튼을 한 번 더 누르면 실행
  function twoStep(btn, label, run) {
    if (btn.dataset.armed) {
      delete btn.dataset.armed;
      btn.textContent = btn.dataset.orig;
      return run();
    }
    btn.dataset.armed = "1";
    btn.dataset.orig = btn.textContent;
    btn.textContent = label;
    setTimeout(() => { if (btn.isConnected && btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = btn.dataset.orig; } }, 5000);
  }

  function showApp() {
    const name = loggedIn();
    $("#login").classList.toggle("hidden", !!name);
    $("#app").classList.toggle("hidden", !name);
    $("#who").classList.toggle("hidden", !name);
    $("#tabs").classList.toggle("hidden", !name);
    if (name) {
      $("#who-name").textContent = name;
      refreshAll();
    } else $("#uid").focus();
  }
  $("#login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const fail = JSON.parse(ss.getItem(FAIL_KEY) || '{"n":0,"until":0}');
    if (Date.now() < fail.until) {
      $("#login-msg").textContent = `로그인 시도가 너무 많아요. ${Math.ceil((fail.until - Date.now()) / 1000)}초 후 다시 시도하세요.`;
      return;
    }
    if ($("#uid").value.trim() === DEMO.id && $("#pw").value === DEMO.pw) {
      ss.removeItem(FAIL_KEY);
      ss.setItem(SESSION_KEY, DEMO.name);
      $("#login-msg").textContent = "";
      showApp();
    } else {
      fail.n += 1;
      if (fail.n >= 5) {
        fail.until = Date.now() + 30000;
        fail.n = 0;
      }
      ss.setItem(FAIL_KEY, JSON.stringify(fail));
      $("#login-msg").textContent = "아이디 또는 비밀번호가 올바르지 않아요.";
    }
  });
  $("#logout").addEventListener("click", () => {
    ss.removeItem(SESSION_KEY);
    showApp();
  });

  // ---------- 탭 ----------
  const TABS = ["reports", "manage", "changes"];
  function selectTab(name, focus) {
    TABS.forEach((t) => {
      const on = t === name;
      const b = $("#tab-" + t);
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
      $("#panel-" + t).classList.toggle("hidden", !on);
      if (on && focus) b.focus();
    });
  }
  TABS.forEach((t, i) => {
    const b = $("#tab-" + t);
    b.addEventListener("click", () => selectTab(t));
    b.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const n = (i + (e.key === "ArrowRight" ? 1 : TABS.length - 1)) % TABS.length;
      selectTab(TABS[n], true);
    });
  });

  // ---------- 데이터 ----------
  let data = null;
  let selReport = null; // 선택한 신고 id
  let selCell = null; // 학과 정보 관리 탭에서 고른 칸 "dept|item"
  const dept = (id) => data.departments.find((d) => d.id === id) || { name: id, cells: {} };
  const item = (key) => data.items.find((i) => i.key === key) || { label: key };

  function refreshAll() {
    data = Store.loadData();
    renderReports();
    renderRowManager();
    renderGrid();
    renderChanges();
  }

  // ---------- UC-05 신고 목록 ----------
  function renderReports() {
    const list = Store.listReports().filter(report =>
      report.item_key !== "curriculum" && report.row_id !== "requiredCourses" &&
      (!report.year || CompareRows.cohorts.includes(report.year))).reverse();
    const open = list.filter((r) => r.status !== "갱신 완료").length;
    $("#cnt-reports").textContent = open;
    $("#tab-reports").setAttribute("aria-label", `오류 신고, 미처리 ${open}건`);
    $("#report-sum").textContent = `미처리 ${open}건 · 전체 ${list.length}건`;
    if (!list.length) {
      $("#report-list").innerHTML = `<div class="empty"><strong style="color:var(--navy)">접수된 신고가 없어요</strong><span>학생이 '확인 불가' 칸에서 신고를 보내면 여기에 나타나요.</span></div>`;
      $("#report-memo").innerHTML = "";
      $("#edit-reports").innerHTML = "";
      return;
    }
    if (!list.some((r) => r.id === selReport)) selReport = (list.find((r) => r.status !== "갱신 완료") || list[0]).id;
    $("#report-list").innerHTML = `<table class="rows"><thead><tr>
        <th scope="col">접수일</th><th scope="col">학과</th><th scope="col">항목</th><th scope="col">문제 유형</th><th scope="col">상태</th></tr></thead>
      <tbody>${list
        .map((r) => {
          const done = r.status === "갱신 완료";
          return `<tr data-rid="${esc(r.id)}" aria-selected="${r.id === selReport}"${done ? ' class="resolved"' : ""}>
            <td>${esc(md(r.created_at))}</td>
            <td><button type="button" class="row-btn" data-rid="${esc(r.id)}" aria-label="${esc(r.id)} ${esc(r.dept_name)} ${esc(r.item_label)} 신고 열기">${esc(r.dept_name)}</button></td>
            <td>${esc(r.item_label)}</td><td>${esc(r.kind_label || r.kind || "-")}</td>
            <td><span class="st ${done ? "closed" : "open"}">${done ? "갱신 완료" : "접수"}</span></td></tr>`;
        })
        .join("")}</tbody></table>`;
    const r = list.find((x) => x.id === selReport);
    $("#report-memo").innerHTML = `<div class="memo-box"><b>신고 내용 · ${esc(r.dept_name)} · ${esc(r.id)}</b>
      <p>${r.memo ? "“" + esc(r.memo) + "”" : "(자세한 내용 없음)"}</p>
      <p class="hint" style="margin-top:8px">신고된 연결 주소: <span class="url">${esc(r.url)}</span><br>접수 ${esc(fmt(r.created_at))}${
        r.resolved_at ? ` · 갱신 ${esc(fmt(r.resolved_at))} (${esc(r.resolved_by)})` : ""
      }</p></div>`;
    const row = CompareRows.rows.find(row => row.id === r.row_id && row.key === r.item_key);
    const scope = row && CompareRows.cohorts.includes(r.year) && CompareRows.tracks.includes(r.track)
      ? {row, year:r.year, track:r.track} : null;
    renderEditor($("#edit-reports"), r.dept_id, r.item_key, r, scope);
  }
  $("#report-list").addEventListener("click", (e) => {
    const tr = e.target.closest("[data-rid]");
    if (!tr) return;
    selReport = tr.dataset.rid;
    renderReports();
    const b = document.querySelector(`button.row-btn[data-rid="${selReport}"]`);
    if (b) b.focus();
  });

  // ---------- UC-03 선택한 학과의 항목 관리 ----------
  function renderGrid() {
    const d = data.departments.find(department => department.id === $("#row-dept").value);
    const grid = $("#grid");
    const editor = $("#edit-manage");
    if (!d) {
      grid.innerHTML = "";
      editor.innerHTML = "";
      return;
    }
    const states = data.items.map(it => d.cells[it.key].status);
    $("#grid-sum").textContent = `${d.name} · 원본 대조 완료 ${states.filter(status => status === "verified").length} · 대조 전 ${states.filter(status => status === "unverified").length} · 확인 불가 ${states.filter(status => status === "unavailable").length}`;
    const items = data.items.map(it => {
      const [label, cls] = STATUS[d.cells[it.key].status];
      const key = d.id + "|" + it.key;
      return `<tr><th scope="row">${esc(it.label)}</th><td${selCell === key ? ' class="sel"' : ""}>
        <button class="matrix-cell" type="button" data-cell="${esc(key)}" aria-label="${esc(it.label + ' 수정')}"><span class="st ${cls}">${label}</span></button></td></tr>`;
    });
    grid.innerHTML = `<table class="grid-status"><thead><tr><th scope="col">원본 항목</th><th scope="col">상태</th></tr></thead><tbody>${items.join("")}</tbody></table>`;
    if (selCell?.startsWith(d.id + "|")) {
      renderEditor(editor, d.id, selCell.split("|")[1], null);
    } else {
      editor.innerHTML = "";
    }
  }
  $("#grid").addEventListener("click", event => {
    const button = event.target.closest("[data-cell]");
    if (!button) return;
    selCell = button.dataset.cell;
    renderGrid();
    $("#edit-manage-ed-url")?.focus();
  });

  function renderRowManager() {
    const departmentSelect = $("#row-dept");
    const itemSelect = $("#row-item");
    if (!itemSelect.options.length) {
      const departments = data.departments.slice().sort((a, b) => a.name.localeCompare(b.name, "ko"));
      departmentSelect.innerHTML = '<option value="">학과를 선택하세요</option>' +
        departments.map(d => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join("");
      const options = values => values.map(v => `<option>${esc(v)}</option>`).join("");
      $("#row-year").innerHTML = options(CompareRows.cohorts);
      $("#row-track").innerHTML = options(CompareRows.tracks);
      const groups = [...new Set(CompareRows.rows.map(row => row.group))];
      itemSelect.innerHTML = groups.map(group => `<optgroup label="${esc(group)}">${CompareRows.rows
        .filter(row => row.group === group).map(row => `<option value="${esc(row.id)}">${esc(row.label)}</option>`).join("")}</optgroup>`).join("");
    }
    const d = data.departments.find(department => department.id === departmentSelect.value);
    $("#selected-dept").hidden = !d;
    $("#department-prompt").hidden = !!d;
    const matrix = $("#row-matrix");
    const editor = $("#edit-row");
    if (!d) {
      matrix.innerHTML = "";
      editor.innerHTML = "";
      return;
    }
    const row = CompareRows.rows.find(question => question.id === itemSelect.value);
    const scope = {row, year: $("#row-year").value, track: $("#row-track").value};
    const items = CompareRows.rows.map(question => {
      const result = CompareRows.answer(d, question, scope.year, scope.track);
      const text = result.text || ["확인 불가", result.unavailableNote].filter(Boolean).join(" · ");
      const notes = result.cell.applicationDetails || [];
      return `<tr><th scope="row">${esc(question.label)}</th><td>
        <button type="button" class="matrix-cell" data-dept="${esc(d.id)}" data-question="${esc(question.id)}" aria-pressed="${question.id === row.id}" aria-label="${esc(question.label + ' 수정')}"><span class="answer">${CompareRows.formatAnswer(question.id, text, esc)}</span></button>
        ${notes.length ? `<details class="more"><summary>신청 공지 세부사항</summary><ul>${notes.map(line => `<li>${esc(line)}</li>`).join("")}</ul></details>` : ""}</td></tr>`;
    });
    matrix.innerHTML = `<table class="grid-status department-items"><thead><tr><th scope="col">항목</th><th scope="col">${esc(d.name)} 현재 내용</th></tr></thead><tbody>${items.join("")}</tbody></table>`;
    renderEditor(editor, d.id, row.key, null, scope);
  }
  $("#row-matrix").addEventListener("click", event => {
    const cell = event.target.closest("button[data-question]");
    if (!cell) return;
    $("#row-item").value = cell.dataset.question;
    renderRowManager();
    $("#edit-row-ed-summary").focus();
  });
  $("#row-dept").addEventListener("change", () => {
    selCell = null;
    $("#source-records").open = false;
    renderRowManager();
    renderGrid();
  });
  for (const id of ["row-year", "row-track", "row-item"]) {
    $("#" + id).addEventListener("change", renderRowManager);
  }

  // ---------- 갱신 패널 (신고 탭·관리 탭 공용) ----------
  const lines = (s) => s.split("\n").map((x) => x.trim()).filter(Boolean);
  const factsToText = (fs) =>
    (fs || []).map((f) => (f.unavailable ? `${f.label}: 확인 불가 | ${f.url || ""}` : `${f.label}: ${f.value}`)).join("\n");

  function parseFacts(s) {
    return lines(s).map((l) => {
      const i = l.indexOf(":");
      if (i < 1) throw new Error(`핵심 정보 형식이 올바르지 않아요: "${l}" (항목명: 값)`);
      const label = l.slice(0, i).trim();
      const rest = l.slice(i + 1).trim();
      if (rest.startsWith("확인 불가")) {
        const url = (rest.split("|")[1] || "").trim();
        if (url && !/^https?:\/\//.test(url)) throw new Error(`'${label}' 확인 불가 링크가 http(s) 주소가 아니에요.`);
        return { label, unavailable: true, url };
      }
      return { label, value: rest };
    });
  }
  function parseSources(s) {
    return lines(s).map((l) => {
      const [label, url] = l.split("|").map((x) => (x || "").trim());
      if (!/^https?:\/\//.test(url || "")) throw new Error(`추가 근거 주소가 올바르지 않아요: "${l}" (이름 | https://...)`);
      return { label, url };
    });
  }

  async function publishFromSource(panel, scope, department, url) {
    const output = $(".publish-status", panel);
    const secret = $(".publish-token", panel);
    const button = $(".publish-action", panel);
    const token = secret.value.trim();
    if (!/^https:\/\/[^/]+\.hufs\.ac\.kr(?=\/|$)/i.test(url) || !token) {
      output.textContent = "한국외대 HTTPS 원문 주소와 GitHub 실행 토큰을 입력해 주세요.";
      return;
    }
    secret.value = "";
    button.disabled = true;
    output.textContent = "원문 수집을 요청하는 중이에요.";
    const root = "https://api.github.com/repos/jvejv2/hufs-compare/actions";
    const headers = {Authorization:"Bearer " + token, Accept:"application/vnd.github+json",
      "X-GitHub-Api-Version":"2026-03-10", "Content-Type":"application/json"};
    try {
      const {row, year, track} = scope;
      const response = await fetch(root + "/workflows/publish-comparison.yml/dispatches", {
        method:"POST", headers, body:JSON.stringify({ref:"main", return_run_details:true, inputs:{
          url, year, track, dept:department.name, item:row.label, dept_id:department.id, row_id:row.id
        }})
      });
      if (!response.ok) throw new Error("실행 요청이 거절됐어요. 저장소의 Actions 쓰기 권한을 확인해 주세요.");
      const link = document.createElement("a");
      link.href = "https://github.com/jvejv2/hufs-compare/actions/workflows/publish-comparison.yml";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "GitHub에서 실행 상태 보기";
      output.textContent = "실행을 요청했어요. 완료되면 학생 화면에 표시돼요. ";
      output.append(link);
      if (response.status === 204) return;
      const {workflow_run_id: runId} = await response.json();
      if (!Number.isSafeInteger(runId)) return;
      link.href = "https://github.com/jvejv2/hufs-compare/actions/runs/" + runId;
      for (let attempt = 0; attempt < 50; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 6000));
        const status = await fetch(root + "/runs/" + runId, {headers});
        if (!status.ok) return;
        const run = await status.json();
        if (run.status !== "completed") continue;
        if (run.conclusion !== "success") {
          output.textContent = "자동 갱신에 실패했어요. ";
          output.append(link);
          return;
        }
        await Store.refreshPublishedRows();
        output.textContent = "공개 데이터에 반영했어요. 학생 화면은 열 때와 열려 있는 동안 새 값을 불러와요.";
        return;
      }
    } catch (error) {
      output.textContent = error.message;
    } finally {
      button.disabled = false;
    }
  }

  function renderEditor(box, deptId, itemKey, report, scope = null) {
    const d = dept(deptId);
    const it = item(itemKey);
    const result = scope && CompareRows.answer(d, scope.row, scope.year, scope.track);
    const c = result ? {
      status: result.text ? result.cell.status : "unavailable",
      summary: result.text, basis: result.cell.basis, _edited: result.edited
    } : d.cells[itemKey];
    if (!c) {
      box.innerHTML = `<div class="edit-panel"><p class="err-text">학과·항목을 찾을 수 없어요.</p></div>`;
      return;
    }
    const b = c.basis || {};
    const src = b.sources || [];
    const url = (result && result.url) || (report && report.url) || (src[0] || {}).url || d.home_url;
    const show = c.status === "unavailable" ? "unavailable" : "verified";
    const id = (x) => `${box.id}-${x}`;
    const done = report && report.status === "갱신 완료";
    box.innerHTML = `<section class="edit-panel" aria-labelledby="${id("t")}">
      <div><h2 id="${id("t")}">학과 정보·원본 링크 갱신</h2><p class="ctx-line">${esc(d.name)} · ${scope ? esc([scope.row.label,scope.year,scope.track].join(" · ")) : esc(it.label)} · 현재 <span class="st ${STATUS[c.status][1]}">${STATUS[c.status][0]}</span></p></div>
      ${done ? `<p class="msg-ok" role="status">이 신고는 갱신 완료되었어요. 다시 고치려면 아래에서 저장하세요.</p>` : ""}
      <div class="step"><span><b>1단계</b> 원본 홈페이지에 직접 접속해 확인하세요</span>
        <a class="btn outline sm" id="${id("open")}" href="${esc(safeUrl(url))}" target="_blank" rel="noopener">현재 링크 열기 ↗</a></div>
      <form id="${id("f")}" style="display:flex;flex-direction:column;gap:16px" novalidate>
        <div class="field"><label for="ed-url">원본 연결 주소</label><input id="ed-url" type="url" value="${esc(url)}" required></div>
        ${scope && !report ? `<details><summary>AI로 원문 수집하고 공개 표 갱신</summary>
          <p class="hint">위 원문 주소를 사용해 이 칸만 갱신해요. 추출한 값은 ‘원본 대조 전’으로 표시돼요.</p>
          <label class="field">GitHub 실행 토큰<input class="publish-token" type="password" autocomplete="off"></label>
          <button class="btn outline publish-action" type="button">원문 수집 및 공개 반영</button>
          <p class="publish-status" role="status"></p>
        </details>` : ""}
        <fieldset><legend>비교표 표시</legend><div class="radio-row">
          <label class="radio"><input type="radio" name="${id("show")}" value="verified"${show === "verified" ? " checked" : ""}>확인한 정보 표시</label>
          <label class="radio"><input type="radio" name="${id("show")}" value="unavailable"${show === "unavailable" ? " checked" : ""}>‘확인 불가’ 유지</label></div></fieldset>
        <div class="field"><label for="ed-summary">표시 내용</label><textarea id="ed-summary" rows="3">${esc(c.summary || "")}</textarea></div>
        <div class="two">
          <div class="field"><label for="ed-applies">적용 기준</label><input id="ed-applies" value="${esc(b.applies || "")}" placeholder="예: 2025학번 이후"></div>
          <div class="field"><label for="ed-label">표시 근거</label><input id="ed-label" value="${esc(b.source_label || "")}" placeholder="예: 학과 홈페이지 › 졸업요건"></div>
        </div>
        ${scope ? "" : `<details><summary>세부 내용 (태그·핵심 정보·자세히·추가 근거)</summary>
          <div class="field"><label for="ed-tags">태그 <span class="opt">(쉼표로 구분)</span></label><input id="ed-tags" value="${esc((c.tags || []).join(", "))}"></div>
          <div class="field"><label for="ed-facts">핵심 정보 <span class="opt">(한 줄에 "항목명: 값", 없으면 "항목명: 확인 불가 | 주소")</span></label><textarea id="ed-facts">${esc(factsToText(c.facts))}</textarea></div>
          <div class="field"><label for="ed-details">자세히 보기 <span class="opt">(한 줄에 하나)</span></label><textarea id="ed-details">${esc((c.details || []).join("\n"))}</textarea></div>
          <div class="field"><label for="ed-note">참고 문구</label><input id="ed-note" value="${esc(c.note || "")}"></div>
          <div class="field"><label for="ed-src2">추가 근거 <span class="opt">(한 줄에 "이름 | 주소")</span></label><textarea id="ed-src2">${esc(src.slice(1).map((s) => `${s.label} | ${s.url}`).join("\n"))}</textarea></div>
        </details>`}
        <label class="check"><input type="checkbox" id="ed-confirm">원본 홈페이지에 직접 접속해 표시 내용과 링크 도착 페이지를 대조했어요</label>
        <p class="err-text" id="ed-err" role="alert"></p>
        <div class="dialog-actions"><button type="button" class="btn ghost" id="ed-cancel">취소</button>
          <button type="submit" class="btn" id="ed-save" disabled>갱신 저장</button></div>
        <p class="save-note">${scope ? "선택한 학과·학번·이수 구분의 이 항목에만 적용돼요. " : ""}저장하면 비교표의 내용과 링크가 함께 바뀌고, 원본 대조일이 오늘 날짜로 기록되며${report ? ", 이 신고는 ‘갱신 완료’가 돼요" : "요"}.${
          c._edited ? ` <button type="button" class="link-btn" id="ed-revert">처음 수집 내용으로 되돌리기</button>` : ""
        }</p>
      </form></section>`.replace(/(id|for)="ed-/g, `$1="${box.id}-ed-`);

    const f = $("#" + id("f"), box);
    const q = (s) => $(s.replace(/^#ed-/, `#${box.id}-ed-`), box);
    const publish = $(".publish-action", box);
    if (publish) publish.addEventListener("click", () =>
      publishFromSource(box, scope, d, q("#ed-url").value.trim()));
    q("#ed-confirm").addEventListener("change", (e) => (q("#ed-save").disabled = !e.target.checked));
    q("#ed-url").addEventListener("input", (e) => (q("#" + id("open")).href = safeUrl(e.target.value.trim())));
    q("#ed-cancel").addEventListener("click", () => renderEditor(box, deptId, itemKey, report, scope));
    const rv = q("#ed-revert");
    if (rv)
      rv.addEventListener("click", () =>
        twoStep(rv, "한 번 더 누르면 되돌려요", () => {
          if (scope) Store.saveRow(deptId, CompareRows.editKey(scope.row.id, scope.year, scope.track), null);
          else Store.resetCell(deptId, itemKey);
          refreshAll();
        })
      );
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = q("#ed-err");
      err.textContent = "";
      try {
        if (!q("#ed-confirm").checked) throw new Error("원본 대조 확인에 체크해 주세요.");
        const u = q("#ed-url").value.trim();
        if (!/^https?:\/\/[^\s]+$/.test(u)) throw new Error("원본 연결 주소는 http:// 또는 https:// 로 시작해야 해요.");
        const status = f.querySelector(`input[name="${id("show")}"]:checked`).value;
        const facts = scope ? [] : parseFacts(q("#ed-facts").value);
        const summary = q("#ed-summary").value.trim();
        if (status === "verified" && !summary && !facts.length) throw new Error("‘확인한 정보 표시’에는 표시 내용이나 핵심 정보가 필요해요.");
        const label = q("#ed-label").value.trim() || "학과 홈페이지";
        const basis = Object.assign({}, b, {
          applies: q("#ed-applies").value.trim(),
          source_label: label,
          sources: [{ label, url: u }].concat(scope ? src.slice(1) : parseSources(q("#ed-src2").value)),
          verified_at: today(), verified_by: loggedIn(),
        });
        if (scope) {
          Store.saveRow(deptId, CompareRows.editKey(scope.row.id, scope.year, scope.track), {status, summary, basis});
        } else {
          const cell = Object.assign({}, c, {
            status,
            summary,
            tags: q("#ed-tags").value.split(",").map((x) => x.trim()).filter(Boolean),
            facts,
            details: lines(q("#ed-details").value),
            note: q("#ed-note").value.trim(),
            basis,
          });
          Store.saveCell(deptId, itemKey, cell);
        }
        if (report) Store.updateReport(report.id, { status: "갱신 완료", resolved_at: new Date().toISOString(), resolved_by: loggedIn() });
      } catch (ex) {
        err.textContent = ex.message;
        return;
      }
      refreshAll();
      const ok = document.createElement("p");
      ok.className = "msg-ok";
      ok.setAttribute("role", "status");
      ok.textContent = `저장했어요. 학생 화면 비교표에 바로 반영돼요 (원본 대조 ${today()}).`;
      const panel = $(".edit-panel", box);
      if (panel) panel.insertBefore(ok, panel.children[1]);
    });
  }

  // ---------- 정오 점검 변경 후보 ----------
  function renderChanges() {
    const info = window.CRAWL_CHANGES || {};
    $("#crawl-info").textContent = info.checked_at ? `마지막 실제 점검 ${fmt(info.checked_at)} (크롤러 실행 결과)` : "크롤러 실행 결과가 없어요.";
    const list = Store.listChanges()
      .map(change => ({...change, items:(change.items || []).filter(key => key !== "curriculum")}))
      .filter(change => change.items.length > 0).reverse();
    const pending = list.filter((c) => c.status === "pending").length;
    $("#cnt-changes").textContent = pending;
    $("#tab-changes").setAttribute("aria-label", `변경 후보, 검토 대기 ${pending}건`);
    if (!list.length) {
      $("#changes").innerHTML = `<div class="empty"><strong style="color:var(--navy)">변경 후보가 없어요</strong><span>원본 페이지가 직전 수집 이후 바뀌지 않았어요.</span></div>`;
      return;
    }
    const label = { pending: ["검토 대기", "open"], applied: ["반영 완료", "ok"], rejected: ["반려", "closed"] };
    $("#changes").innerHTML = `<div style="overflow-x:auto"><table class="rows" style="min-width:760px"><thead><tr><th scope="col">감지 시각</th><th scope="col">학과 · 관련 항목</th><th scope="col">바뀐 내용</th><th scope="col">상태</th><th scope="col">처리</th></tr></thead><tbody>${list
      .map((c) => {
        const [l, cls] = label[c.status] || [c.status, "open"];
        return `<tr style="cursor:default">
        <td>${esc(fmt(c.detected_at))}${c.simulated ? ` <span class="tag-draft">시연</span>` : ""}</td>
        <td><b>${esc(dept(c.dept).name)}</b><br><span class="hint">${(c.items || []).map((k) => esc(item(k).label)).join(", ")}</span><br>
          <a href="${esc(safeUrl(c.url))}" target="_blank" rel="noopener">원본 열기 ↗</a></td>
        <td style="font-size:13px">${c.diff ? esc(c.diff) : `사본 비교: <code>${esc(c.old_snapshot)}</code> → <code>${esc(c.new_snapshot)}</code>`}</td>
        <td><span class="st ${cls}">${esc(l)}</span>${c.handled_by ? `<br><span class="hint">${esc(c.handled_by)}</span>` : ""}</td>
        <td>${
          c.status === "pending"
            ? `<div style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="btn outline sm" data-edit="${esc(c.dept)}|${esc((c.items || [])[0])}">내용 고치기</button>
             <button type="button" class="btn sm" data-apply="${esc(c.id)}">반영 완료</button>
             <button type="button" class="btn ghost sm" data-reject="${esc(c.id)}">반려</button></div>`
            : ""
        }</td></tr>`;
      })
      .join("")}</tbody></table></div>`;
  }
  $("#changes").addEventListener("click", (e) => {
    const a = e.target.closest("[data-apply]");
    const r = e.target.closest("[data-reject]");
    const ed = e.target.closest("[data-edit]");
    if (ed) {
      const [deptId, itemKey] = ed.dataset.edit.split("|");
      if (!data.departments.some(d => d.id === deptId && d.cells[itemKey])) return;
      $("#row-dept").value = deptId;
      selCell = ed.dataset.edit;
      renderRowManager();
      renderGrid();
      $("#source-records").open = true;
      selectTab("manage", true);
      $("#edit-manage-ed-url")?.focus();
      return;
    }
    if (a) Store.setChangeState(a.dataset.apply, { status: "applied", handled_by: loggedIn(), handled_at: new Date().toISOString() });
    if (r) Store.setChangeState(r.dataset.reject, { status: "rejected", handled_by: loggedIn(), handled_at: new Date().toISOString() });
    if (a || r) renderChanges();
  });
  $("#sim-check").addEventListener("click", () => {
    // 시연 시나리오: 중국외교통상학부 졸업요건 페이지에 26학번 기준이 새로 올라왔다고 가정
    Store.addSimulatedChange({
      url: "https://chufs2.hufs.ac.kr/chufs2/m03_s01.do",
      dept: "chufs2",
      items: ["graduation"],
      detected_at: new Date().toISOString(),
      diff: "[시연용 가정] 졸업요건 페이지에 '26학번 이후' 기준 표가 새로 추가됨. 실제 원본이 바뀐 것은 아닙니다.",
    });
    renderChanges();
  });

  // ---------- 데이터 관리 ----------
  // 내보내기: 파일 내려받기가 막힌 화면도 있어 클립보드 복사, 실패하면 화면에 펼쳐 보여 줌
  $("#export").addEventListener("click", async () => {
    const json = JSON.stringify(Store.exportAll(), null, 2);
    const out = $("#export-out");
    try {
      await navigator.clipboard.writeText(json);
      out.innerHTML = `<p class="msg-ok" role="status">시연 데이터(JSON)를 클립보드에 복사했어요.</p>`;
    } catch (e) {
      out.innerHTML = `<label class="field-label" for="export-text">아래 내용을 직접 복사하세요</label><textarea id="export-text" readonly></textarea>`;
      $("#export-text").value = json;
      $("#export-text").select();
    }
  });
  $("#reset").addEventListener("click", (e) =>
    twoStep(e.currentTarget, "한 번 더 누르면 모두 지워요", () => {
      Store.resetAll();
      selReport = selCell = null;
      $("#export-out").innerHTML = "";
      refreshAll();
    })
  );

  // 학생이 다른 탭에서 신고하면 목록을 다시 그림
  window.addEventListener("storage", (e) => {
    if (loggedIn() && e.key && e.key.startsWith("hufs.")) refreshAll();
  });


  showApp();
})();
