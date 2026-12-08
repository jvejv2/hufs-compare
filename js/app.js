/* 학생 화면: UC-01 관심 학과 비교, UC-02 확인 불가 원본 열기(새 탭), UC-04 원본 연결 오류 신고 */
(function () {
  "use strict";
  const MAX = 3; // 사용자 결정: 비교 학과 수 상한 3개
  const MIN = 2;
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "#");
  const dot = (d) => (d || "").replace(/-/g, ".");
  const ICON = {
    x: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg class="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    ext: '<svg class="ic" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
    check: '<svg class="ic" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  };
  const KINDS = [
    { key: "not_open", label: "페이지가 열리지 않아요" },
    { key: "wrong_page", label: "다른 학과나 다른 페이지가 열려요" },
    { key: "other", label: "기타" },
  ];
  const ext = (url, text, label) =>
    `<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener"${label ? ` aria-label="${esc(label)}"` : ""}>${esc(text)} ${ICON.ext}</a>`;

  let data = null;
  let selected = [];

  // ---------- 상태 ↔ URL (?d=biz,chufs2) ----------
  function readUrl() {
    const q = new URLSearchParams(location.search).get("d");
    const h = new URLSearchParams(location.hash.slice(1)).get("compare"); // 이전 주소 형식 호환
    return (q || h || "").split(",").filter(Boolean);
  }
  function writeUrl() {
    const p = new URLSearchParams(location.search);
    if (selected.length) p.set("d", selected.join(","));
    else p.delete("d");
    const qs = p.toString().replace(/%2C/gi, ",");
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : ""));
  }
  const dept = (id) => data.departments.find((d) => d.id === id);

  // ---------- 학과 선택 (UC-01 정상 흐름 1~3) ----------
  function renderChips() {
    const box = $("#chips");
    box.innerHTML =
      selected
        .map((id) => {
          const d = dept(id);
          return `<span class="chip">${esc(d.name)}<button type="button" data-remove="${esc(id)}" aria-label="${esc(d.name)} 빼기">${ICON.x}</button></span>`;
        })
        .join("") +
      `<button type="button" class="btn outline pill" id="add-btn" aria-haspopup="true" aria-expanded="false" aria-controls="picker">${ICON.plus}학과 추가</button>
       <div class="picker hidden" id="picker" role="group" aria-label="시범 운영 학과 목록">
         <p>시범 운영 학과 · 최대 ${MAX}개</p>
         <ul>${data.departments
           .map((d) => {
             const on = selected.includes(d.id);
             const full = !on && selected.length >= MAX;
             return `<li><button type="button" data-toggle="${esc(d.id)}" aria-pressed="${on}"${full ? " disabled" : ""}>
               <span>${esc(d.name)} <span class="college">${esc(d.college)}</span></span><span aria-hidden="true">${on ? "선택됨" : full ? "" : "+"}</span></button></li>`;
           })
           .join("")}</ul>
       </div>`;
    $("#pick-count").textContent = `${selected.length}개 학과 선택됨 · 시범 운영 학과 중에서 최대 ${MAX}개까지 고를 수 있어요`;
  }
  function openPicker(open) {
    const p = $("#picker");
    const b = $("#add-btn");
    if (!p) return;
    p.classList.toggle("hidden", !open);
    b.setAttribute("aria-expanded", String(open));
    if (open) {
      const first = p.querySelector("button:not([disabled])");
      if (first) first.focus();
    }
  }
  function toggleDept(id) {
    const msg = $("#pick-msg");
    msg.className = "pick-msg";
    msg.textContent = "";
    if (selected.includes(id)) selected = selected.filter((x) => x !== id);
    else if (selected.length >= MAX) {
      msg.className = "pick-msg err";
      msg.textContent = `최대 ${MAX}개 학과까지 비교할 수 있어요. 다른 학과를 먼저 빼 주세요.`;
      return false;
    } else selected.push(id);
    writeUrl();
    renderChips();
    renderTable();
    return true;
  }

  // ---------- 비교표 (정상 흐름 4, A-1, E-1, E-3) ----------
  function sourceUrl(d, c) {
    return ((c.basis && c.basis.sources && c.basis.sources[0]) || {}).url || d.home_url;
  }
  function unknownBlock(d, it, url, label) {
    const what = label || it.label;
    return `<div class="unknown">
        <a class="btn-unknown" href="${esc(safeUrl(url))}" target="_blank" rel="noopener" aria-label="확인 불가 — ${esc(d.name)} 홈페이지에서 ${esc(what)} 보기, 새 탭">확인 불가 <span class="go">학과 홈페이지에서 보기 ${ICON.ext}</span></a>
        <p>통합 사이트에서 확인하지 못한 정보예요.</p>
        <button type="button" class="link-btn" data-report="${esc(d.id)}|${esc(it.key)}|${esc(url)}|${esc(label || "")}">연결이 안 되나요? 개발자에게 신고</button>
      </div>`;
  }
  function basisLinks(b) {
    return (b.sources || []).map((s) => ext(s.url, (b.sources.length > 1 ? s.label + " " : "") + "원본", `${s.label} 원본 보기, 새 탭`)).join(" · ");
  }

  function renderCell(d, it, diff) {
    const c = d.cells[it.key];
    const b = c.basis || {};
    if (c.status === "unavailable") {
      return `<div class="cell">${unknownBlock(d, it, sourceUrl(d, c))}${c.note ? `<p class="note">${esc(c.note)}</p>` : ""}</div>`;
    }
    let h = `<div class="cell">`;
    if (c.summary) h += `<p>${esc(c.summary)}</p>`;
    if (c.tags && c.tags.length) h += `<div class="tags">${c.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>`;
    if (c.courses && c.courses.length) {
      h += `<ul class="courses">${c.courses
        .map((x) => `<li><span>${esc(x.name)}</span><span class="meta">${esc(x.credit == null ? "–" : x.credit)} · ${x.req === "필수" ? "<strong>필수</strong>" : esc(x.req || "–")}</span></li>`)
        .join("")}</ul>`;
    }
    if (c.facts && c.facts.length) {
      h += `<dl class="facts">${c.facts
        .map((f) =>
          f.unavailable
            ? `<div><dt>${esc(f.label)}</dt><dd>${unknownBlock(d, it, f.url || d.home_url, f.label).replace('class="btn-unknown"', 'class="btn-unknown sm"')}</dd></div>`
            : `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`
        )
        .join("")}</dl>`;
    }
    if (c.details && c.details.length) {
      h += `<details class="more"><summary>자세히 보기 (${c.details.length})</summary><ul>${c.details.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>`;
    }
    if (c.note) h += `<p class="note">참고: ${esc(c.note)}</p>`;

    const state = c.status === "verified" ? `원본 대조 ${esc(dot(b.verified_at))}` : `<span class="tag-draft">원본 대조 전</span>`;
    if (diff) {
      h += `<div class="basis-box"><div><b>적용 기준</b>${esc(b.applies || "-")}</div><div><b>근거</b>${esc(b.source_label || "-")} · ${basisLinks(b)}</div></div>
            <div class="basis-line">${state} · 수집 ${esc(dot(b.collected_at))}</div>`;
    } else {
      h += `<div class="basis-line">${state} · <b>근거</b>${esc(b.source_label || "-")} · ${basisLinks(b)}</div>`;
    }
    return h + `</div>`;
  }

  function colMeta(d) {
    const cells = data.items.map((it) => d.cells[it.key]).filter((c) => c.status !== "unavailable");
    const done = cells.filter((c) => c.status === "verified" && c.basis.verified_at);
    const collected = cells.map((c) => c.basis.collected_at).filter(Boolean).sort().pop() || "";
    if (cells.length && done.length === cells.length) return `원본 대조 ${esc(dot(done.map((c) => c.basis.verified_at).sort()[0]))}`;
    if (done.length) return `원본 대조 ${done.length}/${cells.length}칸 · 수집 ${esc(dot(collected))}`;
    return `원본 대조 전 · 수집 ${esc(dot(collected))}`;
  }

  function isDiff(depts, it) {
    // '기준 다름': 운영자가 입력한 적용 기준 값이 학과 간에 서로 다른가만 비교 (해석은 하지 않음)
    const vals = depts.map((d) => d.cells[it.key]).filter((c) => c.status !== "unavailable").map((c) => (c.basis.applies || "").trim());
    return new Set(vals).size > 1;
  }

  function renderTable() {
    const area = $("#table-area");
    if (selected.length < MIN) {
      area.innerHTML = `<div class="empty"><strong style="color:var(--navy)">${selected.length ? "학과를 하나 더 추가해 주세요" : "비교할 학과를 골라 주세요"}</strong>
        <span>'학과 추가'에서 시범 운영 학과를 2~${MAX}개 고르면 같은 항목끼리 나란히 보여 드려요.</span></div>`;
      return;
    }
    let fresh;
    try {
      fresh = Store.loadData(true); // 운영자가 갱신한 최신 내용 반영
    } catch (err) {
      // E-3 비교 실패: 표 자리에 오류 상태, 선택한 학과 칩은 유지
      area.innerHTML = `<div class="error-state" role="alert"><strong>비교표를 불러오지 못했어요</strong>
        <span>${esc(err.message)}</span><button type="button" class="btn" id="retry">다시 시도</button></div>`;
      $("#retry").addEventListener("click", renderTable);
      return;
    }
    data = fresh;
    const depts = selected.map(dept).filter(Boolean);
    const w = Math.floor(84 / depts.length);
    area.innerHTML = `<div class="table-wrap"><table class="compare">
      <caption class="sr-only">선택한 학과 비교표 — 열은 학과, 행은 정보 항목</caption>
      <thead><tr><th scope="col">비교 항목</th>${depts
        .map(
          (d) => `<th scope="col" style="width:${w}%"><div class="col-head"><span class="name">${esc(d.name)}</span>
            <span class="meta">${colMeta(d)}</span>${ext(d.home_url, "학과 홈페이지 열기", `${d.name} 홈페이지 열기, 새 탭`)}</div></th>`
        )
        .join("")}</tr></thead>
      <tbody>${data.items
        .map((it) => {
          const diff = isDiff(depts, it);
          return `<tr><th scope="row"><div class="row-head"><span>${esc(it.label)}</span>${it.sub ? `<span class="sub">${esc(it.sub)}</span>` : ""}${
            diff ? `<span class="tag-basis">기준 다름</span>` : ""
          }</div></th>${depts.map((d) => `<td>${renderCell(d, it, diff)}</td>`).join("")}</tr>`;
        })
        .join("")}</tbody></table></div>`;
  }

  // ---------- 원본 연결 오류 신고 (UC-04) ----------
  let opener = null;
  let ctx = null;
  function dialogKeydown(e) {
    if (e.key === "Escape") return closeReport();
    if (e.key !== "Tab") return;
    const f = [...$("#report-root").querySelectorAll("button, [href], input, textarea")].filter((x) => !x.disabled);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }
  function ctxList() {
    return `<dl class="ctx"><dt>학과</dt><dd>${esc(ctx.dept_name)}</dd><dt>항목</dt><dd>${esc(ctx.item_label)}</dd><dt>연결 주소</dt><dd class="url">${esc(ctx.url)}</dd></dl>`;
  }
  function openReport(btn) {
    const [deptId, itemKey, url, sub] = btn.dataset.report.split("|");
    const d = dept(deptId);
    const it = data.items.find((x) => x.key === itemKey);
    opener = btn;
    ctx = { dept_id: deptId, dept_name: d.name, item_key: itemKey, item_label: it.label + (sub ? ` (${sub})` : ""), url };
    renderForm();
    document.addEventListener("keydown", dialogKeydown);
  }
  function renderForm(prev, error) {
    const kind = (prev && prev.kind) || "not_open";
    $("#report-root").innerHTML = `<div class="overlay" data-close>
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="rp-title" aria-describedby="rp-desc">
        <div class="dialog-head"><div><h2 id="rp-title">원본 연결 오류 신고</h2><p id="rp-desc">개발자가 확인한 뒤 연결 주소를 갱신합니다.</p></div>
          <button type="button" class="icon-btn" data-close aria-label="닫기">${ICON.x}</button></div>
        ${ctxList()}
        <form id="rp-form" style="display:flex;flex-direction:column;gap:18px">
          <fieldset><legend>어떤 문제가 있었나요?</legend>
            ${KINDS.map((k) => `<label class="radio"><input type="radio" name="kind" value="${k.key}"${k.key === kind ? " checked" : ""}>${esc(k.label)}</label>`).join("")}
          </fieldset>
          <div class="field"><label class="field-label" for="rp-memo">자세한 내용 <span class="opt">(선택)</span></label>
            <textarea id="rp-memo" maxlength="1000" placeholder="예: 링크를 누르면 404 오류 페이지가 나와요">${esc((prev && prev.memo) || "")}</textarea></div>
          <p class="hint">신고해도 보던 비교표와 선택한 학과는 그대로 남아 있어요.</p>
          ${error ? `<p class="err-text" role="alert">${esc(error)}</p>` : ""}
          <div class="dialog-actions"><button type="button" class="btn ghost" data-close>취소</button>
            <button type="submit" class="btn">${error ? "다시 보내기" : "신고 보내기"}</button></div>
        </form>
      </div></div>`;
    const first = $("#report-root input[name=kind]:checked");
    (error ? $("#report-root button[type=submit]") : first).focus();
    $("#rp-form").addEventListener("submit", submitReport);
  }
  function submitReport(e) {
    e.preventDefault();
    const kind = $("#report-root input[name=kind]:checked").value;
    const memo = $("#rp-memo").value.trim();
    try {
      Store.addReport(Object.assign({ kind, kind_label: KINDS.find((k) => k.key === kind).label, memo }, ctx));
    } catch (err) {
      // 전송 실패: 닫지 않고 입력값 유지 + 오류 문구와 재시도
      return renderForm({ kind, memo }, err.message);
    }
    $("#report-root").innerHTML = `<div class="overlay" data-close>
      <div class="dialog done" role="dialog" aria-modal="true" aria-labelledby="rd-title">
        <div class="check-circle">${ICON.check}</div>
        <h2 id="rd-title">신고가 접수되었어요</h2>
        ${ctxList()}
        <p class="hint">개발자가 운영자 화면에서 확인한 뒤 링크를 갱신합니다.</p>
        <button type="button" class="btn" data-close id="rd-back">비교표로 돌아가기</button>
      </div></div>`;
    $("#rd-back").focus();
  }
  function closeReport() {
    $("#report-root").innerHTML = "";
    document.removeEventListener("keydown", dialogKeydown);
    if (opener && document.contains(opener)) opener.focus();
  }

  // ---------- 시작 ----------
  function init() {
    try {
      data = Store.loadData();
    } catch (err) {
      $("#chips").innerHTML = "";
      $("#table-area").innerHTML = `<div class="error-state" role="alert"><strong>학과 정보를 불러오지 못했어요</strong><span>${esc(err.message)}</span>
        <button type="button" class="btn" onclick="location.reload()">다시 시도</button></div>`;
      return;
    }
    selected = readUrl().filter((id) => dept(id)).slice(0, MAX);
    renderChips();
    renderTable();

    document.addEventListener("click", (e) => {
      const t = e.target;
      const rm = t.closest("[data-remove]");
      if (rm) {
        const idx = selected.indexOf(rm.dataset.remove);
        toggleDept(rm.dataset.remove);
        const chips = document.querySelectorAll("[data-remove]");
        (chips[Math.min(idx, chips.length - 1)] || $("#add-btn")).focus();
        return;
      }
      if (t.closest("#add-btn")) return openPicker($("#picker").classList.contains("hidden"));
      const tg = t.closest("[data-toggle]");
      if (tg) {
        toggleDept(tg.dataset.toggle);
        openPicker(true);
        const again = document.querySelector(`[data-toggle="${tg.dataset.toggle}"]`);
        if (again) again.focus();
        return;
      }
      if (!t.closest("#picker")) openPicker(false);
      const rp = t.closest("[data-report]");
      if (rp) return openReport(rp);
      if (t.closest("[data-close]") && (t.matches("[data-close]") || t.closest("button[data-close]"))) {
        if (t.classList.contains("overlay") || t.closest("button[data-close]")) closeReport();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && $("#picker") && !$("#picker").classList.contains("hidden")) {
        openPicker(false);
        $("#add-btn").focus();
      }
    });
    // 운영자가 다른 탭에서 갱신하면 비교표를 다시 그림 (같은 브라우저)
    window.addEventListener("storage", (e) => {
      if (e.key && e.key.startsWith("hufs.overlay")) renderTable();
    });
  }
  init();
})();
