/* Mobile menu: the hamburger opens nav.main as a panel under the header. */
(() => {
  const btn = document.querySelector('.menu-toggle');
  const header = document.querySelector('header.top');
  if (!btn || !header) return;
  const set = (open) => {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => set(!header.classList.contains('nav-open')));
  header.querySelectorAll('nav.main a').forEach((a) => a.addEventListener('click', () => set(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width:861px)').addEventListener('change', (e) => { if (e.matches) set(false); });
})();
