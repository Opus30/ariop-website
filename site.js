// Mobile menu toggle, dropdown keyboard support and footer year.
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }
  document.querySelectorAll('.has-menu > button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentElement;
      var open = li.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (toggle && nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'Menu';
        toggle.focus();
      }
      document.querySelectorAll('.has-menu.open').forEach(function (li) {
        li.classList.remove('open');
        li.querySelector('button').setAttribute('aria-expanded', 'false');
      });
    }
  });
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
