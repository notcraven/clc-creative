// Announcement bar dismiss + mobile nav toggle
(function () {
  var bar = document.getElementById('announce');
  var close = document.getElementById('announce-close');
  try { if (sessionStorage.getItem('announceClosed') === '1' && bar) bar.hidden = true; } catch (e) {}
  if (close) close.addEventListener('click', function () {
    bar.hidden = true;
    try { sessionStorage.setItem('announceClosed', '1'); } catch (e) {}
  });

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus();
      }
    });
  }
})();
