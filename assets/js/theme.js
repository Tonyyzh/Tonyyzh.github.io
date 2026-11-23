(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const localFile = location.protocol === 'file:';
  let chosen;
  try { chosen = localStorage.getItem('theme'); } catch {}
  if (localFile && /^tony-portfolio:(dark|light)$/.test(window.name)) {
    chosen = window.name.split(':')[1];
  }
  function apply() {
    const dark = chosen === 'dark' || (chosen !== 'light' && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    const button = document.querySelector('.theme-switch');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.textContent = dark ? '☀' : '☾';
    }
  }
  apply();
  system.addEventListener('change', apply);
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.querySelector('.theme-switch').addEventListener('click', () => {
      chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', chosen); } catch {}
      if (localFile) window.name = 'tony-portfolio:' + chosen;
      apply();
    });
  });
})();
