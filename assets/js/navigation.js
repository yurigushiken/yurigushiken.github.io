(() => {
  const nav = document.querySelector('.portfolio-nav');
  const button = nav.querySelector('.menu-toggle');
  const expanded = () => button.getAttribute('aria-expanded') === 'true';
  const close = () => button.setAttribute('aria-expanded', 'false');

  button.hidden = false;
  button.addEventListener('click', () => {
    button.setAttribute('aria-expanded', String(!expanded()));
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      close();
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target)) close();
  });
  window.addEventListener('resize', () => {
    if (!button.offsetWidth) close();
  });
})();
