/*
 * 공용 데이터 저장소.
 * 기본 데이터(window.BASE_DATA) 위에 운영자가 고친 내용(localStorage)을 덮어써서 돌려준다.
 * 신고·운영자 처리 기록도 이 브라우저의 localStorage에 저장한다 (시연용: 서버 없음).
 */
(function () {
  "use strict";
  const KEYS = {
    rowEdits: "hufs.overlay.rows.v1",
    overlay: "hufs.overlay.v1",
    reports: "hufs.reports.v1",
    changeState: "hufs.changeState.v1",
    simChanges: "hufs.simChanges.v1",
    lastReportAt: "hufs.lastReportAt.v1",
  };
  const STATUS_LABEL = {
    verified: "확인됨",
    unverified: "미확인 · 원본 대조 전",
    unavailable: "확인 불가",
  };

  function read(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }

  /** 데이터 형식 검사. 문제가 있으면 오류를 던진다 (UC-01 E-3 비교 실패). */
  function validate(data) {
    if (!data || !Array.isArray(data.items) || !Array.isArray(data.departments) || data.departments.length === 0) {
      throw new Error("학과 데이터를 읽을 수 없습니다.");
    }
    for (const d of data.departments) {
      if (!d.id || !d.name || !d.cells) throw new Error("학과 데이터 형식이 올바르지 않습니다: " + (d.name || d.id));
      for (const it of data.items) {
        const c = d.cells[it.key];
        if (!c || !STATUS_LABEL[c.status] || !c.basis || !Array.isArray(c.basis.sources)) {
          throw new Error(`'${d.name}'의 '${it.label}' 항목 데이터가 올바르지 않습니다.`);
        }
      }
    }
    return data;
  }

  /** forCompare=true: 비교표 그리기용 호출. ?simulate=fail 시연은 이때만 실패시킨다 (학과 칩은 남김). */
  let publishedRows = {};
  let publishedVersion = "{}";
  async function refreshPublishedRows() {
    if (location.protocol !== "https:") return false;
    const url = "https://raw.githubusercontent.com/jvejv2/hufs-compare/main/web/data/published-rows.json";
    try {
      const response = await fetch(url + "?v=" + Date.now(), {cache:"no-store", signal:AbortSignal.timeout(8000)});
      if (!response.ok) return false;
      const version = await response.text();
      if (version === publishedVersion) return false;
      publishedRows = JSON.parse(version);
      publishedVersion = version;
      return true;
    } catch {
      return false;
    }
  }
  window.addEventListener("pageshow", async () => {
    async function refresh() {
      if (!document.hidden && await refreshPublishedRows()) window.dispatchEvent(new Event("comparison-published"));
    }
    await refresh();
    setInterval(refresh, 20000);
    document.addEventListener("visibilitychange", refresh);
  }, {once:true});

  function loadData(forCompare) {
    if (forCompare && new URLSearchParams(location.search).get("simulate") === "fail") {
      throw new Error("시연용 비교 실패: 데이터 형식 오류를 일부러 발생시켰습니다 (?simulate=fail).");
    }
    const data = clone(window.BASE_DATA);
    const overlay = read(KEYS.overlay, {});
    const rowEdits = read(KEYS.rowEdits, {});
    for (const d of data.departments || []) {
      d.rowEdits = Object.assign({}, d.rowEdits, publishedRows[d.id]);
      for (const [key, local] of Object.entries(rowEdits[d.id] || {})) {
        const shared = publishedRows[d.id]?.[key];
        if (!shared || Date.parse(local.updated_at) > Date.parse(shared.updated_at)) d.rowEdits[key] = local;
      }
      const patch = overlay[d.id];
      if (!patch) continue;
      for (const key of Object.keys(patch)) {
        if (d.cells[key]) d.cells[key] = Object.assign({}, d.cells[key], patch[key], { _edited: true });
      }
    }
    return validate(data);
  }

  function saveCell(deptId, itemKey, cell) {
    const overlay = read(KEYS.overlay, {});
    overlay[deptId] = overlay[deptId] || {};
    const c = clone(cell);
    delete c._edited;
    overlay[deptId][itemKey] = c;
    write(KEYS.overlay, overlay);
  }
  function saveRow(deptId, key, cell) {
    const edits = read(KEYS.rowEdits, {});
    const rows = edits[deptId] || {};
    if (cell) rows[key] = {...cell, updated_at:new Date().toISOString()};
    else delete rows[key];
    edits[deptId] = rows;
    write(KEYS.rowEdits, edits);
  }

  function resetCell(deptId, itemKey) {
    const overlay = read(KEYS.overlay, {});
    if (overlay[deptId]) {
      delete overlay[deptId][itemKey];
      write(KEYS.overlay, overlay);
    }
  }

  // ---------- 신고 (UC-04 / UC-05) ----------
  const REPORT_COOLDOWN_MS = 20 * 1000;
  function addReport(r) {
    const last = Number(localStorage.getItem(KEYS.lastReportAt) || 0);
    const wait = REPORT_COOLDOWN_MS - (Date.now() - last);
    if (wait > 0) {
      const err = new Error(`잠시 후 다시 신고해 주세요 (${Math.ceil(wait / 1000)}초).`);
      err.code = "cooldown";
      throw err;
    }
    const list = read(KEYS.reports, []);
    const now = new Date();
    const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const seq = String(list.filter((x) => x.id.includes(ymd)).length + 1).padStart(3, "0");
    const rec = Object.assign({ id: `R-${ymd}-${seq}`, created_at: now.toISOString(), status: "접수" }, r);
    list.push(rec);
    write(KEYS.reports, list);
    localStorage.setItem(KEYS.lastReportAt, String(Date.now()));
    return rec;
  }
  function listReports() {
    return read(KEYS.reports, []);
  }
  function updateReport(id, patch) {
    const list = read(KEYS.reports, []);
    const r = list.find((x) => x.id === id);
    if (r) Object.assign(r, patch);
    write(KEYS.reports, list);
  }

  // ---------- 변경 후보 (정오 점검) ----------
  function listChanges() {
    const real = ((window.CRAWL_CHANGES || {}).changes || []).map((c) => Object.assign({ simulated: false }, c));
    const sim = read(KEYS.simChanges, []);
    const state = read(KEYS.changeState, {});
    return real.concat(sim).map((c) => {
      const id = c.id || `${c.url}@${c.detected_at}`;
      return Object.assign({}, c, { id }, state[id] || {});
    });
  }
  function setChangeState(id, patch) {
    const state = read(KEYS.changeState, {});
    state[id] = Object.assign({}, state[id] || {}, patch);
    write(KEYS.changeState, state);
  }
  function addSimulatedChange(c) {
    const list = read(KEYS.simChanges, []);
    list.push(Object.assign({ id: "SIM-" + Date.now(), simulated: true, status: "pending" }, c));
    write(KEYS.simChanges, list);
  }

  function exportAll() {
    return {
      exported_at: new Date().toISOString(),
      rowEdits: read(KEYS.rowEdits, {}),
      overlay: read(KEYS.overlay, {}),
      reports: read(KEYS.reports, []),
      changeState: read(KEYS.changeState, {}),
      simChanges: read(KEYS.simChanges, []),
    };
  }
  function resetAll() {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  }

  window.Store = {
    STATUS_LABEL,
    loadData,
    refreshPublishedRows,
    saveCell,
    saveRow,
    resetCell,
    addReport,
    listReports,
    updateReport,
    listChanges,
    setChangeState,
    addSimulatedChange,
    exportAll,
    resetAll,
  };
})();
