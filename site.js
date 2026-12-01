(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const updateTheme = (theme) => {
    root.dataset.theme = theme;
    if (toggle) {
      toggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
      toggle.title = toggle.getAttribute('aria-label');
      toggle.firstElementChild.textContent = theme === 'dark' ? '☀' : '☾';
    }
  };
  let theme = 'dark';
  try { theme = localStorage.getItem('kringlie-theme') === 'light' ? 'light' : 'dark'; } catch {}
  updateTheme(theme);
  toggle?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    updateTheme(next);
    try { localStorage.setItem('kringlie-theme', next); } catch {}
  });
  document.querySelectorAll('[data-current-year]').forEach((el) => el.textContent = String(new Date().getFullYear()));
})();
