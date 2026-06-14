/* ============================================================
   theme.js — Light / Dark Mode Toggle
   Reads from localStorage to persist user preference.
   ============================================================ */

(function () {
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const STORAGE_KEY = 'portfolio-theme';

  // Check for saved preference, else use system preference
  const saved = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let isDark = saved ? saved === 'dark' : prefersDark;

  function applyTheme(dark) {
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    btn.textContent = dark ? '☾' : '☀';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  }

  // Apply on load
  applyTheme(isDark);

  // Toggle on click
  btn.addEventListener('click', function () {
    isDark = !isDark;
    applyTheme(isDark);
  });

  // Sync if system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
    if (!localStorage.getItem(STORAGE_KEY)) {
      isDark = e.matches;
      applyTheme(isDark);
    }
  });
})();
