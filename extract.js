/* Oravond Capture extraction engine. Runs in the browser (and in Node for tests).
   Input: pdf.js document. Output: one record per invoice. No data leaves the device. */
(function (root) {
  const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
  const AMT = /(?:R|ZAR|\$|USD|£|GBP|€|EUR)?\s*-?\d{1,3}(?:[ , ]\d{3})*(?:[.,]\d{2})(?!\d)|(?:R|ZAR|\$|£|€)\s*-?\d+(?:[.,]\d{2})?/g;

  async function pageLines(page) {
    const tc = await page.getTextContent();
    const rows = [];
    for (const it of tc.items) {
      if (!it.str || !it.str.trim()) continue;
      const y = Math.round(it.transform[5]), x = it.transform[4], h = Math.abs(it.transform[3]) || it.height || 10;
      let r = rows.find(r => Math.abs(r.y - y) <= 3);
      if (!r) rows.push(r = { y, items: [] });
      r.items.push({ x, s: it.str, h });
    }
    rows.sort((a, b) => b.y - a.y);
    return rows.map(r => {
      r.items.sort((a, b) => a.x - b.x);
      let text = '', lastEnd = null;
      for (const it of r.items) { text += (lastEnd !== null && it.x - lastEnd > 2 ? '  ' : '') + it.s; lastEnd = it.x + it.s.length * it.h * 0.5; }
      return { y: r.y, text: text.replace(/\s{3,}/g, '  ').trim(), size: Math.max(...r.items.map(i => i.h)), cells: r.items.map(i => i.s.trim()) };
    });
  }

  function num(s) {
    if (!s) return null;
    let t = s.replace(/[^\d.,\- ]/g, '').trim().replace(/[\s ]/g, '');
    if (/,\d{2}$/.test(t) && t.indexOf('.') === -1) t = t.replace(/\./g, '').replace(',', '.');
    else t = t.replace(/,/g, '');
    const v = parseFloat(t); return isNaN(v) ? null : v;
  }
  function amountsIn(line) { return (line.match(AMT) || []).map(num).filter(v => v !== null); }
  function currencyOf(text) {
    if (/£|GBP/.test(text)) return 'GBP'; if (/€|EUR/.test(text)) return 'EUR';
    if (/US\$|USD|\$\s?\d/.test(text)) return 'USD'; if (/\bR\s?-?\s?\d|ZAR/.test(text)) return 'ZAR'; return '';
  }
  function toISO(d) {
    if (!d) return '';
    let m;
    if ((m = d.match(/(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/))) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
    if ((m = d.match(/(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/))) { let y = m[3].length === 2 ? '20' + m[3] : m[3]; let a = +m[1], b = +m[2]; let day = a, mon = b; if (b > 12 && a <= 12) { day = b; mon = a; } return `${y}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`; }
    if ((m = d.match(/(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?,?\s+(\d{4})/))) { const mo = MONTHS[m[2].slice(0, 4).toLowerCase()] || MONTHS[m[2].slice(0, 3).toLowerCase()]; if (mo) return `${m[3]}-${String(mo).padStart(2, '0')}-${m[1].padStart(2, '0')}`; }
    if ((m = d.match(/([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})/))) { const mo = MONTHS[m[1].slice(0, 3).toLowerCase()]; if (mo) return `${m[3]}-${String(mo).padStart(2, '0')}-${m[2].padStart(2, '0')}`; }
    return '';
  }
  const DATE_RE = /\d{4}[-/.]\d{1,2}[-/.]\d{1,2}|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}(?:st|nd|rd|th)?\s+[A-Za-z]{3,9}\.?,?\s+\d{4}|[A-Za-z]{3,9}\.?\s+\d{1,2},?\s+\d{4}/;

  function valueAfter(lines, labelRe, valueRe) {
    for (let i = 0; i < lines.length; i++) {
      const L = lines[i].text, m = L.match(labelRe);
      if (!m) continue;
      const rest = L.slice(m.index + m[0].length);
      const v = rest.match(valueRe); if (v) return v[0].trim();
      if (lines[i + 1]) { const v2 = lines[i + 1].text.match(valueRe); if (v2) return v2[0].trim(); }
    }
    return '';
  }

  function lastAmountOn(lines, labelRe, exclude) {
    let best = null;
    for (const l of lines) {
      if (!labelRe.test(l.text) || (exclude && exclude.test(l.text))) continue;
      const a = amountsIn(l.text.replace(/\d{1,2}(?:\.\d+)?\s?%/g, ''));
      if (a.length) best = a[a.length - 1];
    }
    return best;
  }

  function extractFromLines(lines) {
    const all = lines.map(l => l.text).join('\n');
    const r = { doc_type: 'invoice', supplier: '', supplier_vat_no: '', invoice_no: '', invoice_date: '', due_date: '', currency: '', subtotal: null, vat: null, total: null, confidence: 'high', notes: [] };
    if (all.replace(/\s/g, '').length < 20) { r.confidence = 'low'; r.readError = 'Scanned image with no text layer: OCR is not available yet, so enter it manually or use a text-based PDF'; r.notes.push('Scanned image: no text layer'); return r; }
    if (/credit\s*note/i.test(all)) r.doc_type = 'credit_note';
    r.multiTotals = (all.match(/\b(grand\s*total|amount\s*due|balance\s*due)\b/gi) || []).length > 1 && new Set(lines.filter(l => /\b(grand\s*total|amount\s*due|balance\s*due)\b/i.test(l.text)).map(l => amountsIn(l.text).pop())).size > 1;

    // supplier: largest text near the top that isn't a document title or the customer
    const TITLE = /^(tax\s*invoice|invoice|statement|quotation|quote|credit\s*note|receipt|page\s*\d.*)$/i;
    const top = lines.slice(0, 12).map(l => ({ ...l, text: l.text.split('  ').filter(seg => !TITLE.test(seg.trim())).join('  ').trim() }))
      .filter(l => l.text && !/bill\s*to|invoice\s*to|deliver\s*to|ship\s*to|^date|invoice\s*(no|#|number)|vat\s*no/i.test(l.text) && /[A-Za-z]{3}/.test(l.text));
    const sizes = top.map(l => l.size); const maxS = Math.max(...sizes, 0);
    const sup = top.find(l => l.size === maxS) || top[0];
    if (sup) r.supplier = sup.text.split('  ')[0].replace(/\s*(tax\s*)?invoice.*$/i, '').trim();

    r.supplier_vat_no = valueAfter(lines, /VAT\s*(?:reg(?:istration)?\.?)?\s*(?:no|number|#)?\.?\s*:?/i, /[A-Z]{0,2}\s?\d[\d ]{7,12}\d/).replace(/\s/g, '');
    r.invoice_no = valueAfter(lines, /(?:tax\s+)?invoice\s*(?:no|number|num|#)\.?\s*:?|inv\s*(?:no|#)\.?\s*:?|credit\s*note\s*(?:no|number|#)\.?\s*:?|document\s*(?:no|number)\.?\s*:?/i, /[A-Z0-9][A-Z0-9\-\/.]{1,24}/i);
    if (!r.invoice_no) { const m = all.match(/\b(INV[-\/]?\d{3,})\b/i); if (m) r.invoice_no = m[1]; }
    r.invoice_date = toISO(valueAfter(lines, /(?:invoice|tax\s+invoice|document)?\s*date\s*:?/i, DATE_RE)) || toISO((all.match(DATE_RE) || [''])[0]);
    r.due_date = toISO(valueAfter(lines, /due\s*date|payment\s*due/i, DATE_RE));
    if (r.due_date === r.invoice_date && !/due/i.test(all)) r.due_date = '';
    r.currency = currencyOf(all);

    r.total = lastAmountOn(lines, /\b(grand\s*total|total\s*(?:due|amount|incl|payable)?|amount\s*due|balance\s*due|amount\s*payable)\b/i, /sub\s*-?total|excl|before\s*vat|vat\s*total/i);
    r.subtotal = lastAmountOn(lines, /sub\s*-?\s*total|total\s*excl|excl(?:uding)?\.?\s*vat|nett?\s*amount|amount\s*excl/i);
    r.vat = lastAmountOn(lines, /\b(vat|gst|tax)\b/i, /vat\s*(?:reg|no|number|#)|tax\s*invoice|incl|total\s*incl/i);

    // reconcile the three numbers
    const near = (a, b) => Math.abs(a - b) <= 0.05;
    if (r.total != null && r.vat != null && r.subtotal == null) r.subtotal = +(r.total - r.vat).toFixed(2);
    if (r.total != null && r.subtotal != null && r.vat == null) r.vat = +(r.total - r.subtotal).toFixed(2);
    if (r.subtotal != null && r.vat != null && r.total == null) r.total = +(r.subtotal + r.vat).toFixed(2);
    if (r.subtotal != null && r.vat != null && r.total != null && !near(r.subtotal + r.vat, r.total)) { r.confidence = 'check'; r.notes.push('Subtotal + VAT does not equal total'); }

    const missing = ['supplier', 'invoice_no', 'invoice_date', 'total'].filter(k => r[k] == null || r[k] === '');
    if (missing.length) { r.confidence = missing.length > 1 ? 'low' : 'check'; r.notes.push('Missing: ' + missing.join(', ').replace(/_/g, ' ')); }
    return r;
  }

  async function extractPdf(pdf) {
    const lines = [];
    const pages = Math.min(pdf.numPages, 5);
    for (let p = 1; p <= pages; p++) lines.push(...await pageLines(await pdf.getPage(p)));
    const rec = extractFromLines(lines);
    rec.pages = pdf.numPages;
    return rec;
  }

  const api = { extractPdf, extractFromLines, toISO, num };
  if (typeof module !== 'undefined') module.exports = api; else root.OravondExtract = api;
})(typeof window !== 'undefined' ? window : globalThis);
