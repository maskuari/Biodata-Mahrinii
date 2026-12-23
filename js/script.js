const root = document.documentElement;
try {
  root.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
} catch {}

document.addEventListener('DOMContentLoaded', () => {
  const theme = document.querySelector('#theme');
  const menu = document.querySelector('#menu');
  const nav = document.querySelector('#nav');

  function syncTheme() {
    theme.setAttribute('aria-pressed', root.classList.contains('dark'));
  }
  syncTheme();
  function toggleTheme() {
    const dark = root.classList.toggle('dark');
    syncTheme();
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {}
  }

  theme.onclick = () => {
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(toggleTheme);
    } else {
      toggleTheme();
    }
  };

  function showMenu(open) {
    menu.setAttribute('aria-expanded', open);
    nav.classList.toggle('open', open);
  }
  menu.onclick = () => showMenu(!nav.classList.contains('open'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) showMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      showMenu(false);
      menu.focus();
    }
  });
  document.querySelector('header').addEventListener('focusout', event => {
    if (!event.currentTarget.contains(event.relatedTarget)) showMenu(false);
  });

  document.querySelector('form')?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.target);
    const subject = data.get('subjek') || 'Kontak portofolio';
    const body = data.get('pesan') + '\n\n' + data.get('nama') + '\n' + data.get('email');
    location.href = event.target.action + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);
  });
});
