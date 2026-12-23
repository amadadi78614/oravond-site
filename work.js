/* Oravond work pages: year, mobile menu, filter. No heavy effects. */
(() => {
  const yr = document.getElementById('yr'); if (yr) yr.textContent = '\u00a9 ' + new Date().getFullYear() + ' Oravond';
  const mb = document.querySelector('.menu-btn'), mn = document.getElementById('m-nav');
  if (mb && mn) {
    const set = open => { mn.hidden = !open; mb.setAttribute('aria-expanded', String(open)); mb.textContent = open ? 'Close' : 'Menu'; document.body.style.overflow = open ? 'hidden' : ''; };
    mb.addEventListener('click', () => set(mn.hidden));
    mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && !mn.hidden) { set(false); mb.focus(); } });
  }
  const f = document.querySelector('.wk-filter'); if (!f) return;
  const items = [...document.querySelectorAll('[data-cat]')];
  const blocks = [...document.querySelectorAll('.wk-list')];
  f.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    f.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    const v = b.dataset.f;
    items.forEach(it => { it.hidden = !(v === 'all' || it.dataset.cat === v); });
    blocks.forEach(bl => { bl.hidden = !bl.querySelector('[data-cat]:not([hidden])'); });
  });
})();
