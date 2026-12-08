// web/data/departments.js → docs/수집표.csv (원본 대조용). 실행: node tools/export_sheet.js
const fs = require("fs"), path = require("path");
global.window = {};
require(path.join(__dirname, "../web/data/departments.js"));
const D = window.BASE_DATA, L = { verified: "확인됨", unverified: "미확인(원본 대조 전)", unavailable: "확인 불가" };
const q = (s) => `"${String(s == null ? "" : s).replace(/"/g, '""')}"`;
const rows = [["학과", "항목", "상태", "요약", "세부 내용", "원본 URL", "적용 기준", "수집일", "확인일", "확인자", "대조 결과(직접 기입: 일치/수정 필요)", "메모"]];
for (const d of D.departments) for (const it of D.items) {
  const c = d.cells[it.key], b = c.basis;
  rows.push([d.name, it.label, L[c.status], c.summary, [...(c.tags||[]).map(t=>`#${t}`), ...(c.facts||[]).map(f=>`${f.label}: ${f.unavailable ? "확인 불가 " + (f.url||"") : f.value}`), ...(c.courses||[]).map(x=>`${x.name}(${x.credit ?? "-"}, ${x.req ?? "-"})`), ...(c.details||[])].join(" / "),
    b.sources.map(s => s.url).join("\n"), b.applies + (b.source_label ? ` · 근거: ${b.source_label}` : ""), b.collected_at, b.verified_at || "", b.verified_by || "", "", c.note || ""]);
}
fs.writeFileSync(path.join(__dirname, "../docs/수집표.csv"), "﻿" + rows.map(r => r.map(q).join(",")).join("\r\n"));
console.log(`docs/수집표.csv: ${rows.length - 1}행`);
