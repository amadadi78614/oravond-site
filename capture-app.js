/* Oravond Capture app: reads PDFs in this tab, checks every row, exports.
   Nothing is sent anywhere: files are read with pdf.js and kept in memory only. */
import * as pdfjs from './pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = './pdf.worker.min.mjs';

const X = window.OravondExtract, V = window.OravondValidate;
const $ = id => document.getElementById(id);
const COLS = [['file', 'File', 'f'], ['doc_type', 'Type'], ['supplier', 'Supplier'], ['supplier_vat_no', 'Supplier VAT no'], ['invoice_no', 'Invoice no'], ['invoice_date', 'Invoice date'], ['due_date', 'Due date'], ['currency', 'Currency'], ['subtotal', 'Subtotal', 'n'], ['vat', 'VAT', 'n'], ['total', 'Total', 'n']];
const NUM = new Set(['subtotal', 'vat', 'total']);
const MAX_BYTES = 50 * 1024 * 1024;
const rows = [];      // { rec, original, result, tr }
const editLog = [];   // { row, file, field, from, to, at }
let busy = false;
const queue = [];

const h = new Date().getHours();
$('greet').innerHTML = (h < 12 ? 'Good morning.' : h < 18 ? 'Good afternoon.' : 'Good evening.') + ' <b>Drop your invoices.</b>';

const fmt = v => (v === null || v === undefined || v === '') ? '' : (Number.isFinite(Number(v)) ? Number(v).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : String(v));
const typeLabel = t => t === 'credit_note' ? 'Credit note' : t === 'invoice' ? 'Invoice' : (t || '');
const parseType = s => /credit/i.test(s) ? 'credit_note' : /inv/i.test(s) ? 'invoice' : s.trim();
const settings = () => ({ tolerance: Number($('tol').value) });
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/* ---------- checks ---------- */
function revalidate() {
  const results = V.validateBatch(rows.map(r => r.rec), settings(), today());
  rows.forEach((r, i) => { r.result = results[i]; paintRow(r, i); });
  refresh();
}

function paintRow(r, i) {
  const { tr, result } = r;
  const errF = new Set(result.issues.filter(x => x.level === 'error').map(x => x.field));
  const warnF = new Set(result.issues.filter(x => x.level === 'warning' && !/accepted \(tolerance/.test(x.msg)).map(x => x.field));
  tr.querySelectorAll('td[data-k]').forEach(td => {
    const k = td.dataset.k;
    td.classList.toggle('e', errF.has(k)); td.classList.toggle('w', !errF.has(k) && warnF.has(k));
  });
  const st = tr.querySelector('td.s'); st.textContent = '';
  const badge = document.createElement('span'); badge.className = 'st ' + result.status; badge.textContent = V.LABEL[result.status];
  st.appendChild(badge);
  const shown = result.issues.filter(x => !(x.level === 'warning' && /accepted \(tolerance/.test(x.msg)));
  if (shown.length) {
    const ul = document.createElement('ul'); ul.className = 'iss';
    shown.forEach(x => { const li = document.createElement('li'); li.className = x.level; li.textContent = x.msg; ul.appendChild(li); });
    st.appendChild(ul);
  }
  if (result.status === 'review') {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'acc'; b.textContent = 'Accept after review';
    b.setAttribute('aria-label', `Accept row ${i + 1} after review`);
    b.addEventListener('click', () => { r.rec.accepted = true; log(i, 'status', 'Review', 'Accepted after review'); revalidate(); });
    st.appendChild(b);
  }
}

/* ---------- table ---------- */
function addRow(rec) {
  const r = { rec, original: { ...rec } };
  const i = rows.length; rows.push(r);
  const tr = document.createElement('tr'); tr.className = 'new'; r.tr = tr;
  COLS.forEach(([k, label, cls]) => {
    const td = document.createElement('td'); td.dataset.l = label; if (cls) td.className = cls;
    td.textContent = k === 'doc_type' ? typeLabel(rec[k]) : NUM.has(k) ? fmt(rec[k]) : (rec[k] ?? '');
    if (k !== 'file') {
      td.dataset.k = k; td.contentEditable = 'true'; td.setAttribute('role', 'textbox'); td.setAttribute('aria-label', `${label}, row ${i + 1}`);
      td.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); td.blur(); } if (e.key === 'Escape') { td.textContent = k === 'doc_type' ? typeLabel(rec[k]) : NUM.has(k) ? fmt(rec[k]) : (rec[k] ?? ''); td.blur(); } });
      td.addEventListener('blur', () => {
        const raw = td.textContent.trim();
        let v = raw;
        if (NUM.has(k)) { const n = X.num(raw); v = raw === '' ? null : (n === null || !/\d/.test(raw) ? raw : n); }
        if (k === 'doc_type') v = parseType(raw);
        if (k === 'currency') v = raw.toUpperCase();
        const before = rec[k];
        if (String(before ?? '') === String(v ?? '')) { td.textContent = k === 'doc_type' ? typeLabel(rec[k]) : NUM.has(k) ? fmt(rec[k]) : (rec[k] ?? ''); return; }
        rec[k] = v; delete rec.accepted;               // any edit cancels an earlier acceptance
        if (rec.scanned) delete rec.readError;         // manual entry for a scanned file
        log(i, k, before, v);
        td.textContent = k === 'doc_type' ? typeLabel(v) : NUM.has(k) ? fmt(v) : (v ?? '');
        revalidate();
      });
    }
    tr.appendChild(td);
  });
  const st = document.createElement('td'); st.className = 's'; st.dataset.l = 'Status'; tr.appendChild(st);
  $('rows').appendChild(tr);
}
function log(i, field, from, to) { editLog.push({ row: i + 1, file: rows[i].rec.file, field, from: from ?? '', to: to ?? '', at: new Date().toISOString() }); }

function refresh() {
  const n = rows.length;
  const ready = rows.filter(r => r.result && V.READY.has(r.result.status));
  $('kN').textContent = n; $('kR').textContent = ready.length; $('kC').textContent = n - ready.length;
  const sum = list => { const by = {}; list.forEach(r => { if (Number.isFinite(Number(r.rec.total))) { const c = r.rec.currency || 'No currency'; by[c] = (by[c] || 0) + V.cents(r.rec.total); } }); return by; };
  const show = by => Object.keys(by).length ? Object.entries(by).map(([c, v]) => `${c} ${fmt(v / 100)}`).join(' + ') : 'none';
  const t = $('totals');
  t.hidden = n === 0; t.textContent = '';
  if (n) {
    const a = document.createElement('span'); a.innerHTML = 'Ready total: <b></b>'; a.querySelector('b').textContent = show(sum(ready));
    const b = document.createElement('span'); b.innerHTML = 'Not ready yet: <b></b>'; b.querySelector('b').textContent = show(sum(rows.filter(r => !ready.includes(r))));
    t.append(a, b);
  }
  $('empty').hidden = n > 0; $('tbl').hidden = n === 0;
  ['clear', 'csv', 'xlsx'].forEach(id => $(id).disabled = n === 0 || busy);
  $('sample').disabled = busy;
}

/* ---------- reading files ---------- */
async function sha256(buf) {
  if (!crypto.subtle) return null;
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function readOne(file) {
  const base = { file: file.name };
  const isPdf = /pdf$/i.test(file.type) || /\.pdf$/i.test(file.name);
  if (!isPdf) return { ...base, readError: 'Not a PDF: only PDF invoices are supported' };
  if (file.size > MAX_BYTES) return { ...base, readError: 'File is over 50 MB' };
  if (file.size === 0) return { ...base, readError: 'File is empty' };
  const buf = await file.arrayBuffer();
  const fileHash = await sha256(buf.slice(0));
  try {
    const pdf = await pdfjs.getDocument({ data: new Uint8Array(buf) }).promise;
    const rec = await X.extractPdf(pdf); pdf.destroy();
    if (rec.readError) rec.scanned = true;
    return { ...rec, ...base, fileHash };
  } catch (e) {
    const msg = e && e.name === 'PasswordException' ? 'Password-protected PDF: remove the password and try again'
      : 'Could not open this PDF: it may be damaged or not a real PDF';
    return { ...base, fileHash, readError: msg };
  }
}
async function processFiles(list) {
  const files = [...list];
  if (!files.length) return;
  if (busy) { queue.push(files); return; }
  busy = true; refresh();
  const bar = $('bar'), t0 = performance.now(); bar.style.display = 'block';
  for (let i = 0; i < files.length; i++) {
    $('status').textContent = `Reading ${i + 1} of ${files.length}…`;
    bar.firstElementChild.style.width = (i / files.length * 100) + '%';
    let rec;
    try { rec = await readOne(files[i]); } catch (e) { rec = { file: files[i].name, readError: 'Reading stopped unexpectedly: try this file again' }; }
    addRow(rec); revalidate();
  }
  bar.firstElementChild.style.width = '100%';
  const secs = ((performance.now() - t0) / 1000).toFixed(1);
  const bad = rows.length - rows.filter(r => V.READY.has(r.result.status)).length;
  $('status').textContent = `${files.length} file${files.length > 1 ? 's' : ''} read in ${secs}s. ${bad ? bad + ' need attention: fix the marked cells or accept after review.' : 'All rows passed the checks.'}`;
  setTimeout(() => bar.style.display = 'none', 800);
  busy = false; refresh();
  if (queue.length) processFiles(queue.shift());
}

const drop = $('drop');
['dragenter', 'dragover'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.add('over'); }));
['dragleave', 'drop'].forEach(e => drop.addEventListener(e, ev => { ev.preventDefault(); drop.classList.remove('over'); }));
drop.addEventListener('drop', ev => processFiles(ev.dataTransfer.files));
$('file').addEventListener('change', ev => { processFiles(ev.target.files); ev.target.value = ''; });
$('sample').addEventListener('click', async () => {
  const names = ['sample-acme.pdf', 'sample-northline.pdf', 'sample-brightspark.pdf', 'sample-pixel.pdf'];
  try {
    const files = await Promise.all(names.map(async n => { const res = await fetch(n); if (!res.ok) throw new Error(n); return new File([await res.blob()], n, { type: 'application/pdf' }); }));
    processFiles(files);
  } catch (e) { $('status').textContent = 'The sample invoices could not be loaded. Check your connection and try again.'; }
});
$('clear').addEventListener('click', () => { rows.length = 0; editLog.length = 0; $('rows').textContent = ''; $('status').textContent = 'No invoices yet'; refresh(); });
$('tol').addEventListener('change', revalidate);

/* ---------- export ---------- */
const S = V.safeText;
function line(r, i) {
  const o = { Row: i + 1 };
  COLS.forEach(([k, label]) => {
    const v = r.rec[k];
    o[label] = NUM.has(k) ? (Number.isFinite(Number(v)) && v !== null && v !== '' ? Math.round(Number(v) * 100) / 100 : S(v ?? '')) : S(k === 'doc_type' ? typeLabel(v) : (v ?? ''));
  });
  o.Status = V.LABEL[r.result.status];
  o.Issues = S(r.result.issues.filter(x => !(x.level === 'warning' && /accepted \(tolerance/.test(x.msg))).map(x => (x.level === 'error' ? 'Error: ' : 'Warning: ') + x.msg).join('; '));
  o.Edited = editLog.some(e => e.row === i + 1 && e.field !== 'status') ? 'Yes' : 'No';
  return o;
}
const stamp = () => today();
function summary() {
  const ready = rows.filter(r => V.READY.has(r.result.status));
  const by = (list) => { const m = {}; list.forEach(r => { if (Number.isFinite(Number(r.rec.total)) && r.rec.total !== null && r.rec.total !== '') { const c = r.rec.currency || 'No currency'; m[c] = (m[c] || 0) + V.cents(r.rec.total); } }); return m; };
  const out = [
    { Item: 'Exported', Value: new Date().toISOString() },
    { Item: 'Rule set', Value: V.RULESET },
    { Item: 'Rounding allowed', Value: Number($('tol').value) },
    { Item: 'Rows in batch', Value: rows.length },
    { Item: 'Rows ready (sheet Ready)', Value: ready.length },
    { Item: 'Rows needing attention (sheet Needs attention)', Value: rows.length - ready.length }
  ];
  Object.entries(by(ready)).forEach(([c, v]) => out.push({ Item: `Ready total ${c}`, Value: v / 100 }));
  Object.entries(by(rows.filter(r => !ready.includes(r)))).forEach(([c, v]) => out.push({ Item: `Not ready total ${c}`, Value: v / 100 }));
  out.push({ Item: 'Note', Value: 'Ready means the Capture checks passed. It does not confirm tax compliance or approval for payment.' });
  return out;
}
$('xlsx').addEventListener('click', () => {
  const wb = XLSX.utils.book_new();
  const ready = [], other = [];
  rows.forEach((r, i) => (V.READY.has(r.result.status) ? ready : other).push(line(r, i)));
  const widths = [5, 28, 12, 30, 16, 16, 12, 12, 9, 12, 12, 12, 20, 60, 7].map(w => ({ wch: w }));
  const add = (data, name, header) => { const ws = XLSX.utils.json_to_sheet(data, header ? { header } : undefined); ws['!cols'] = widths; XLSX.utils.book_append_sheet(wb, ws, name); };
  const header = ['Row', ...COLS.map(c => c[1]), 'Status', 'Issues', 'Edited'];
  add(ready, 'Ready', header);
  add(other, 'Needs attention', header);
  const s = XLSX.utils.json_to_sheet(summary()); s['!cols'] = [{ wch: 46 }, { wch: 40 }]; XLSX.utils.book_append_sheet(wb, s, 'Summary');
  const l = XLSX.utils.json_to_sheet(editLog.map(e => ({ Row: e.row, File: S(e.file), Field: e.field, 'Extracted or previous value': S(e.from), 'New value': S(e.to), 'Changed at': e.at })), { header: ['Row', 'File', 'Field', 'Extracted or previous value', 'New value', 'Changed at'] });
  XLSX.utils.book_append_sheet(wb, l, 'Edit log');
  XLSX.writeFile(wb, `Oravond Capture ${stamp()}.xlsx`);
  $('status').textContent = `Exported ${rows.length} rows: ${ready.length} on the Ready sheet, ${other.length} on Needs attention.`;
});
$('csv').addEventListener('click', () => {
  const ws = XLSX.utils.json_to_sheet(rows.map(line), { header: ['Row', ...COLS.map(c => c[1]), 'Status', 'Issues', 'Edited'] });
  const blob = new Blob(['\ufeff' + XLSX.utils.sheet_to_csv(ws)], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `Oravond Capture ${stamp()}.csv`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  $('status').textContent = `Exported ${rows.length} rows to CSV with a Status column. Only rows marked Ready or Accepted passed the checks.`;
});
refresh();
