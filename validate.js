/* Oravond Capture validation engine.
   Pure functions, no network, runs in the browser and in Node for tests.
   Every record is re-checked whenever anything in the batch changes, so an edited
   value can never keep an old "Ready" status.

   Statuses
     failed     the file could not be read (scanned image, damaged, password, wrong type)
     exception  at least one error: must be corrected before it counts as ready
     review     warnings only: a person should look, then accept or correct
     accepted   warnings reviewed and accepted by the user (reset by any later edit)
     ready      every check passed

   Ready means the checks below passed. It does not mean the invoice is legally
   compliant, approved for payment or matched to an order. */
(function (root) {
  const RULESET = 'capture-rules-2026.12.1';

  const DEFAULTS = {
    tolerance: 0.02,        // allowed rounding difference on subtotal + VAT = total, in currency units
    vatRates: { ZAR: [15] },// standard rates to compare against, per currency; others get no rate check
    vatRateSlack: 0.6,      // percentage points either side of a standard rate before a warning
    maxAgeDays: 730,        // invoice dates older than this get a warning
    futureDays: 1           // invoice dates more than this many days ahead get a warning
  };

  const ISO_CCY = /^[A-Z]{3}$/;
  const KNOWN_CCY = new Set(['ZAR', 'USD', 'EUR', 'GBP', 'AUD', 'CAD', 'NZD', 'CHF', 'JPY', 'CNY', 'INR', 'AED', 'SAR', 'BWP', 'NAD', 'SZL', 'LSL', 'MZN', 'ZMW', 'KES', 'NGN', 'GHS', 'SGD', 'HKD']);

  const cents = v => Math.round(Number(v) * 100);
  const isNum = v => v !== null && v !== undefined && v !== '' && Number.isFinite(Number(v));
  const blank = v => v === null || v === undefined || String(v).trim() === '';

  function realDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? d : null;
  }
  const normSupplier = s => String(s || '').toLowerCase().replace(/\b(pty|ltd|limited|inc|cc|the|co)\b/g, '').replace(/[^a-z0-9]/g, '');
  const normInv = s => String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

  /* Check one record. `ctx` carries batch facts (duplicates) and settings. */
  function validateRecord(r, ctx = {}) {
    const cfg = Object.assign({}, DEFAULTS, ctx.settings || {});
    const issues = [];
    const err = (field, msg) => issues.push({ level: 'error', field, msg });
    const warn = (field, msg) => issues.push({ level: 'warning', field, msg });

    if (r.readError) {
      return { status: 'failed', issues: [{ level: 'error', field: 'file', msg: r.readError }], ruleset: RULESET };
    }

    const credit = r.doc_type === 'credit_note';

    // mandatory fields
    if (blank(r.supplier)) err('supplier', 'Supplier is missing');
    if (blank(r.invoice_no)) err('invoice_no', 'Invoice number is missing');
    if (blank(r.invoice_date)) err('invoice_date', 'Invoice date is missing');
    if (!isNum(r.total)) err('total', blank(r.total) ? 'Total is missing' : 'Total is not a number');

    // invoice number sanity
    if (!blank(r.invoice_no)) {
      const n = String(r.invoice_no).trim();
      if (!/\d/.test(n)) warn('invoice_no', 'Invoice number has no digits');
      if (/^\d{4}-\d{2}-\d{2}$/.test(n)) warn('invoice_no', 'Invoice number looks like a date');
      if (n.length > 30) warn('invoice_no', 'Invoice number is unusually long');
    }

    // currency
    if (blank(r.currency)) warn('currency', 'Currency not found: confirm it before export');
    else if (!ISO_CCY.test(String(r.currency).trim())) err('currency', 'Currency must be a 3-letter code such as ZAR or USD');
    else if (!KNOWN_CCY.has(String(r.currency).trim())) warn('currency', 'Uncommon currency code: confirm it');

    // numbers present but invalid
    if (!blank(r.subtotal) && !isNum(r.subtotal)) err('subtotal', 'Subtotal is not a number');
    if (!blank(r.vat) && !isNum(r.vat)) err('vat', 'VAT is not a number');

    // arithmetic, in whole cents
    if (isNum(r.total) && isNum(r.subtotal) && isNum(r.vat)) {
      const diff = cents(r.subtotal) + cents(r.vat) - cents(r.total);
      if (Math.abs(diff) > Math.round(cfg.tolerance * 100)) {
        err('total', `Subtotal + VAT (${((cents(r.subtotal) + cents(r.vat)) / 100).toFixed(2)}) does not equal the total (${(cents(r.total) / 100).toFixed(2)}): difference ${(Math.abs(diff) / 100).toFixed(2)}`);
      } else if (diff !== 0) {
        warn('total', `Rounding difference of ${(Math.abs(diff) / 100).toFixed(2)} accepted (tolerance ${cfg.tolerance.toFixed(2)})`);
      }
    } else if (isNum(r.total) && (!isNum(r.subtotal) || !isNum(r.vat))) {
      warn('subtotal', 'Subtotal or VAT not found, so the total could not be cross-checked');
    }

    // signs
    if (isNum(r.total)) {
      const t = Number(r.total);
      if (!credit && t < 0) err('total', 'Negative total on an invoice: is this a credit note?');
      if (credit && t > 0) warn('total', 'Credit note with a positive total: check the sign');
      if (t === 0) warn('total', 'Total is zero');
    }
    if (isNum(r.vat) && isNum(r.total) && !credit && Number(r.vat) > Number(r.total) && Number(r.total) >= 0) err('vat', 'VAT is larger than the total');

    // VAT rate reasonableness (never assumes a single rate is the only valid one)
    const ccy = String(r.currency || '').trim();
    if (isNum(r.vat) && isNum(r.subtotal) && Number(r.subtotal) !== 0) {
      const rate = Math.abs(Number(r.vat) / Number(r.subtotal)) * 100;
      const std = cfg.vatRates[ccy];
      if (Number(r.vat) === 0) warn('vat', 'No VAT charged: zero-rated, exempt or supplier not VAT registered?');
      else if (std && !std.some(s => Math.abs(rate - s) <= cfg.vatRateSlack)) {
        warn('vat', `VAT is ${rate.toFixed(1)}% of the subtotal, not the standard ${std.join('% or ')}%: check for mixed, zero-rated or exempt lines`);
      }
    }

    // South African VAT number format (format only, not a SARS lookup)
    if (ccy === 'ZAR' && !blank(r.supplier_vat_no)) {
      const v = String(r.supplier_vat_no).replace(/\s/g, '');
      if (!/^4\d{9}$/.test(v)) warn('supplier_vat_no', 'South African VAT numbers are 10 digits starting with 4');
    }

    // dates
    const today = ctx.today ? new Date(ctx.today + 'T00:00:00Z') : new Date(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()));
    const inv = realDate(r.invoice_date);
    if (!blank(r.invoice_date) && !inv) err('invoice_date', 'Invoice date is not a real date (use YYYY-MM-DD)');
    if (inv) {
      const days = (inv - today) / 864e5;
      if (days > cfg.futureDays) warn('invoice_date', 'Invoice date is in the future');
      if (-days > cfg.maxAgeDays) warn('invoice_date', 'Invoice date is more than two years old');
    }
    const due = realDate(r.due_date);
    if (!blank(r.due_date) && !due) err('due_date', 'Due date is not a real date (use YYYY-MM-DD)');
    if (inv && due && due < inv) err('due_date', 'Due date is before the invoice date');

    // reading quality
    if (r.pages && r.pages > 5) warn('file', `Only the first 5 of ${r.pages} pages were read`);
    if (r.multiTotals) warn('total', 'More than one total found: this file may hold several invoices');

    // batch facts
    if (ctx.dupFileOf != null) err('file', `Same file as row ${ctx.dupFileOf}`);
    if (ctx.dupInvoiceOf != null) err('invoice_no', `Possible duplicate of row ${ctx.dupInvoiceOf} (same supplier and invoice number)`);

    const hasErr = issues.some(i => i.level === 'error');
    const hasWarn = issues.some(i => i.level === 'warning' && !/accepted \(tolerance/.test(i.msg));
    let status = hasErr ? 'exception' : hasWarn ? 'review' : 'ready';
    if (status === 'review' && r.accepted) status = 'accepted';
    return { status, issues, ruleset: RULESET };
  }

  /* Check a whole batch: duplicates first, then each record. Returns results in order. */
  function validateBatch(records, settings, today) {
    const seenFile = new Map(), seenInv = new Map();
    return records.map((r, i) => {
      const ctx = { settings, today };
      if (r.fileHash) { if (seenFile.has(r.fileHash)) ctx.dupFileOf = seenFile.get(r.fileHash) + 1; else seenFile.set(r.fileHash, i); }
      const key = normSupplier(r.supplier) && normInv(r.invoice_no) ? normSupplier(r.supplier) + '|' + normInv(r.invoice_no) : null;
      if (key && ctx.dupFileOf == null) { if (seenInv.has(key)) ctx.dupInvoiceOf = seenInv.get(key) + 1; else seenInv.set(key, i); }
      return validateRecord(r, ctx);
    });
  }

  /* Spreadsheet safety: text that a spreadsheet would run as a formula is prefixed with '. */
  function safeText(v) {
    const s = v == null ? '' : String(v);
    return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
  }

  const READY = new Set(['ready', 'accepted']);
  const LABEL = { ready: 'Ready', accepted: 'Accepted after review', review: 'Review', exception: 'Exception', failed: 'Failed' };

  const api = { validateRecord, validateBatch, safeText, RULESET, DEFAULTS, READY, LABEL, cents };
  if (typeof module !== 'undefined') module.exports = api; else root.OravondValidate = api;
})(typeof window !== 'undefined' ? window : globalThis);
