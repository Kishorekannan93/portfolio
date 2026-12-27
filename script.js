document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('#nav');
  const menu = document.querySelector('#menu-button');

  menu?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.innerHTML = `<i class="bx ${open ? 'bx-x' : 'bx-menu'}"></i>`;
  });

  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    if (menu) menu.innerHTML = '<i class="bx bx-menu"></i>';
  }));

  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  document.querySelectorAll('.feature-image img').forEach(image => {
    image.addEventListener('error', () => image.parentElement.classList.add('no-image'));
  });
});
