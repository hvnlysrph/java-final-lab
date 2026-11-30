// Completion report: local only, no additional services or network requests.
const reportNameKey = key + '-student-name';
try { $('studentName').value = localStorage.getItem(reportNameKey) || ''; } catch {}
function isComplete(i) {
    const e = state[i], c = challenges[i];
    return !!(e && e.done && typeof e.code === 'string' && Array.isArray(e.results) &&
        e.results.length === 1 + c.checks.length + c.tests.length && e.results.every(v => v === true));
}
function updateReport() {
    const count = challenges.filter((c,i) => isComplete(i)).length;
    const named = $('studentName').value.trim().length > 0;
    $('downloadReport').disabled = busy || count !== challenges.length || !named || !surveyComplete();
    $('reportStatus').textContent = count + ' of ' + challenges.length + ' challenges complete. ' +
        (count !== challenges.length ? 'Finish all remaining challenges to unlock your report.' : !named ? 'Enter your full name to download your report.' : !surveyComplete() ? 'Complete the student feedback survey to unlock your report.' : busy ? 'Wait for the current check to finish.' : 'Your report is ready to download.');
}
$('studentName').addEventListener('input', () => {
    try { localStorage.setItem(reportNameKey, $('studentName').value); } catch {}
    updateReport();
});
function htmlEscape(value) {
    return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
function reportDate(value) {
    const d = new Date(value);
    return value && !Number.isNaN(d.getTime()) ? d.toLocaleString() : 'Not recorded (earlier lab version)';
}
function buildReport(name) {
    const esc = htmlEscape;
    const sections = challenges.map((c,i) => {
        const e = state[i];
        const labels = ['Compiles successfully', ...c.checks.map(x=>x.label), ...c.tests.map(x=>x.label)];
        return `<section><h2>${i+1}. ${esc(c.title)}</h2><p>${esc(c.section)} · ${esc(c.kind)} · <strong>Complete</strong></p><p>Last successful check: ${esc(reportDate(e.completedAt))}</p><ul>${labels.map((label,j)=>`<li>${e.results[j]===true?'PASS':'NOT PASSED'} — ${esc(label)}</li>`).join('')}</ul><h3>Student's final Java code</h3><pre>${esc(e.code)}</pre></section>`;
    }).join('');
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>CSCI 1010 Completion Report</title><style>body{font:15px/1.5 system-ui,sans-serif;color:#16243a;max-width:900px;margin:30px auto;padding:0 20px}header{border-bottom:3px solid #215c9b;padding-bottom:16px}h1{font-size:27px}h2{font-size:19px}h3{font-size:15px}section{border-bottom:1px solid #b8c6d7;padding:15px 0}pre{font:13px/1.5 monospace;white-space:pre-wrap;overflow-wrap:anywhere;background:#f3f5f8;padding:12px;border:1px solid #dce3ec}li{margin:3px 0}@media print{body{margin:0;padding:0}h2,h3{break-after:avoid}pre{background:white}}</style></head><body><header><h1>CSCI 1010 — Java Final Study Guide</h1><h2>Extra Credit Completion Report</h2><p><strong>Student:</strong> ${esc(name)}<br><strong>Report generated:</strong> ${esc(new Date().toLocaleString())}<br><strong>Completion:</strong> ${challenges.length} / ${challenges.length} challenges<br><strong>Extra credit:</strong> 5 points on final exam, subject to instructor review</p><p>This report records browser-local lab check results and submitted source code.</p></header>${surveyReport()}${sections}</body></html>`;
}
$('downloadReport').addEventListener('click', () => {
    const name = $('studentName').value.trim();
    if (busy || !name || !surveyComplete() || !challenges.every((c,i)=>isComplete(i))) { updateReport(); return; }
    const blob = new Blob([buildReport(name)], {type:'text/html;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeName = name.replace(/[^\p{L}\p{N}]+/gu,'_').replace(/^_+|_+$/g,'') || 'Student';
    a.download = safeName + '_CSCI1010_Final_Study_Guide.html';
    document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
});
updateReport();
