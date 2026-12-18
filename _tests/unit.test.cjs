// Unit tests for validate.js. Run: node _tests/unit.test.cjs
const V = require('../validate.js');
const assert = require('assert');
let pass = 0, fail = 0;
const t = (name, fn) => { try { fn(); pass++; console.log('PASS', name); } catch (e) { fail++; console.log('FAIL', name, '-', e.message); } };
const base = () => ({ doc_type: 'invoice', supplier: 'Acme Supplies (Pty) Ltd', supplier_vat_no: '4123456789', invoice_no: 'INV-1043', invoice_date: '2026-12-02', due_date: '2027-01-01', currency: 'ZAR', subtotal: 824.98, vat: 123.75, total: 948.73 });
const T = '2026-12-18';
const v = (r, s) => V.validateRecord(r, { today: T, settings: s });
const has = (res, level, re) => res.issues.some(i => i.level === level && re.test(i.msg));

t('correct invoice is ready', () => { const r = v(base()); assert.strictEqual(r.status, 'ready', JSON.stringify(r.issues)); });
t('audit defect: total edited to 1.00 is an exception', () => { const r = v({ ...base(), total: 1.00 }); assert.strictEqual(r.status, 'exception'); assert(has(r, 'error', /difference 947\.73/)); });
t('incorrect subtotal is an exception', () => assert.strictEqual(v({ ...base(), subtotal: 800 }).status, 'exception'));
t('incorrect VAT is an exception', () => assert.strictEqual(v({ ...base(), vat: 100 }).status, 'exception'));
t('1 cent rounding passes with default tolerance, noted', () => { const r = v({ ...base(), total: 948.74 }); assert.strictEqual(r.status, 'ready'); });
t('1 cent rounding fails with zero tolerance', () => assert.strictEqual(v({ ...base(), total: 948.74 }, { tolerance: 0 }).status, 'exception'));
t('float trap 0.1+0.2 handled in cents', () => assert.strictEqual(v({ ...base(), subtotal: 0.1, vat: 0.2, total: 0.3, supplier_vat_no: '' }).issues.filter(i => /does not equal/.test(i.msg)).length, 0));
t('missing invoice number is an exception', () => assert.strictEqual(v({ ...base(), invoice_no: '' }).status, 'exception'));
t('missing supplier is an exception', () => assert.strictEqual(v({ ...base(), supplier: ' ' }).status, 'exception'));
t('missing total is an exception', () => assert.strictEqual(v({ ...base(), total: null }).status, 'exception'));
t('non-numeric total is an exception', () => { const r = v({ ...base(), total: 'abc' }); assert.strictEqual(r.status, 'exception'); assert(has(r, 'error', /not a number/)); });
t('missing currency needs review', () => { const r = v({ ...base(), currency: '' }); assert.strictEqual(r.status, 'review'); });
t('bad currency code is an exception', () => assert.strictEqual(v({ ...base(), currency: 'RAND' }).status, 'exception'));
t('impossible date is an exception', () => assert.strictEqual(v({ ...base(), invoice_date: '2026-02-30' }).status, 'exception'));
t('due before invoice date is an exception', () => assert.strictEqual(v({ ...base(), due_date: '2026-11-01' }).status, 'exception'));
t('future invoice date needs review', () => assert.strictEqual(v({ ...base(), invoice_date: '2027-03-01', due_date: '' }).status, 'review'));
t('VAT at 10% in ZAR needs review (no single-rate assumption, warning only)', () => { const r = v({ ...base(), vat: 82.50, total: 907.48 }); assert.strictEqual(r.status, 'review'); assert(has(r, 'warning', /standard 15%/)); });
t('zero VAT needs review, not exception', () => { const r = v({ ...base(), vat: 0, total: 824.98 }); assert.strictEqual(r.status, 'review'); });
t('USD invoice gets no ZAR rate check', () => { const r = v({ ...base(), currency: 'USD', supplier_vat_no: '', vat: 50, total: 874.98 }); assert(!has(r, 'warning', /standard/)); });
t('SA VAT number format warning', () => assert(has(v({ ...base(), supplier_vat_no: '123' }), 'warning', /10 digits/)));
t('negative total on an invoice is an exception', () => assert.strictEqual(v({ ...base(), subtotal: -824.98, vat: -123.75, total: -948.73 }).status, 'exception'));
t('credit note with negative values is allowed', () => assert.strictEqual(v({ ...base(), doc_type: 'credit_note', subtotal: -824.98, vat: -123.75, total: -948.73 }).status, 'ready'));
t('read error is failed', () => assert.strictEqual(v({ file: 'x.pdf', readError: 'Not a PDF' }).status, 'failed'));
t('accepted review becomes accepted', () => assert.strictEqual(v({ ...base(), currency: '', accepted: true }).status, 'accepted'));
t('accept cannot clear an exception', () => assert.strictEqual(v({ ...base(), total: 1, accepted: true }).status, 'exception'));
t('duplicate invoice in batch flagged on second row', () => {
  const res = V.validateBatch([base(), { ...base(), supplier: 'ACME SUPPLIES PTY LTD', invoice_no: 'inv 1043' }], {}, T);
  assert.strictEqual(res[0].status, 'ready'); assert.strictEqual(res[1].status, 'exception'); assert(has(res[1], 'error', /duplicate of row 1/));
});
t('duplicate file in batch flagged', () => {
  const res = V.validateBatch([{ ...base(), fileHash: 'abc' }, { ...base(), fileHash: 'abc' }], {}, T);
  assert(has(res[1], 'error', /Same file as row 1/));
});
t('formula injection neutralised', () => { assert.strictEqual(V.safeText('=HYPERLINK("x")'), "'=HYPERLINK(\"x\")"); assert.strictEqual(V.safeText('+27 83'), "'+27 83"); assert.strictEqual(V.safeText('@SUM(A1)'), "'@SUM(A1)"); assert.strictEqual(V.safeText('Acme'), 'Acme'); });
t('large batch of 1000 validates quickly', () => { const recs = Array.from({ length: 1000 }, (_, i) => ({ ...base(), invoice_no: 'INV-' + i })); const t0 = Date.now(); const res = V.validateBatch(recs, {}, T); assert(res.every(r => r.status === 'ready')); assert(Date.now() - t0 < 1000); });
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
