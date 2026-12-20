document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('mode-toggle');
  const menu = trigger?.closest('.mode-menu');
  trigger?.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(open));
  });
  menu?.querySelectorAll('button[data-theme-mode]').forEach(button => {
    button.addEventListener('click', () => {
      Theme.update(button.dataset.themeMode);
      menu.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('click', event => {
    if (!menu?.contains(event.target)) menu?.classList.remove('open');
  });
  const sidebarTrigger = document.getElementById('sidebar-trigger');
  sidebarTrigger?.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-open');
    document.getElementById('mask')?.classList.toggle('d-none');
  });
  document.getElementById('mask')?.addEventListener('click', () => {
    document.body.classList.remove('sidebar-open');
    document.getElementById('mask')?.classList.add('d-none');
  });
  const top = document.getElementById('back-to-top');
  top?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => top?.classList.toggle('show', window.scrollY > 300));
  document.getElementById('copy-link')?.addEventListener('click', event => {
    navigator.clipboard?.writeText(window.location.href).then(() => { event.currentTarget.textContent = 'Copied'; });
  });
});
