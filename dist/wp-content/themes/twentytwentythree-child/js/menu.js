/* Vanilla replacement for the original jQuery menu.js — same behaviour:
   burger opens the full-screen overlay menu, X (or Esc/backdrop) closes it. */
document.addEventListener('DOMContentLoaded', function () {
  var overlay = document.querySelector('.custom-menu-overlay');
  if (!overlay) return;

  var burger = document.querySelector('.burger-btn');
  var closeImg = document.querySelector('.close-menu img');

  function open() {
    overlay.style.display = 'flex';
    overlay.style.opacity = '0';
    requestAnimationFrame(function () {
      overlay.style.transition = 'opacity 0.3s ease';
      overlay.style.opacity = '1';
    });
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    var first = overlay.querySelector('a');
    if (first) first.focus();
  }

  function close() {
    overlay.style.transition = 'opacity 0.3s ease';
    overlay.style.opacity = '0';
    setTimeout(function () {
      overlay.style.display = 'none';
      overlay.style.opacity = '';
      overlay.style.transition = '';
    }, 300);
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (burger) burger.addEventListener('click', open);
  if (closeImg) {
    closeImg.addEventListener('click', close);
    closeImg.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); close(); }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay.style.display === 'flex') close();
  });
});
