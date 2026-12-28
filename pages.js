// Sous-pages : thème partagé avec l'accueil (clé wk_theme) et menu mobile.
(() => {
  const root = document.documentElement;
  const theme = document.getElementById('themeToggle');
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('navMenu');
  const labels =
    root.lang === 'en'
      ? { open: 'Open menu', close: 'Close menu' }
      : { open: 'Ouvrir le menu', close: 'Fermer le menu' };
  const mark = () =>
    theme.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
  mark();
  theme.addEventListener('click', () => {
    const light = root.dataset.theme !== 'light';
    if (light) root.dataset.theme = 'light';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('wk_theme', light ? 'light' : 'dark');
    } catch {}
    mark();
  });
  const open = (value) => {
    menu.classList.toggle('open', value);
    burger.setAttribute('aria-expanded', String(value));
    burger.setAttribute('aria-label', value ? labels.close : labels.open);
  };
  burger.addEventListener('click', () => open(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => e.target.closest('a') && open(false));
  document.addEventListener('click', (e) => e.target.closest('nav') || open(false));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !menu.classList.contains('open')) return;
    open(false);
    burger.focus();
  });
})();
