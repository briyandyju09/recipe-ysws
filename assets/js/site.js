// Fit the 1440x900 notebook spread to the window on desktop.
(function () {
  var floor = document.querySelector('.floor');
  var phone = window.matchMedia('(max-width: 960px)');
  function fit() {
    if (!floor) return;
    if (phone.matches) { floor.style.transform = ''; return; }
    var s = Math.min(window.innerWidth / 1440, window.innerHeight / 900, 1.3);
    var x = (window.innerWidth - 1440 * s) / 2;
    var y = Math.max(0, (window.innerHeight - 900 * s) / 2);
    floor.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')';
  }
  window.addEventListener('resize', fit);
  if (phone.addEventListener) phone.addEventListener('change', fit);
  fit();

  // Submissions open at launch: say so instead of failing silently.
  document.querySelectorAll('[data-soon]').forEach(function (el) {
    var form = el.tagName === 'FORM';
    el.addEventListener(form ? 'submit' : 'click', function (e) {
      e.preventDefault();
      var note = document.getElementById(el.getAttribute('data-soon'));
      if (note) { note.hidden = false; note.focus && note.focus(); }
    });
  });
})();
