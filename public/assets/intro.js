(function () {
  var html = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (reduce) return;

  html.classList.add('nk-intro');

  var done = false;
  function finish() {
    if (done) return;
    done = true;
    var ov = document.getElementById('nk-intro');
    html.classList.add('nk-intro-out');
    html.classList.remove('nk-intro');
    setTimeout(function () {
      if (ov && ov.parentNode) { ov.parentNode.removeChild(ov); }
      html.classList.remove('nk-intro-out');
    }, 2000);
  }

  setTimeout(finish, 12000);

  function setup() {
    try {
      var ov = document.getElementById('nk-intro');
      if (!ov) { finish(); return; }
      var v = ov.querySelector('video');
      var skip = ov.querySelector('[data-intro-skip]');
      var snd = ov.querySelector('[data-intro-sound]');
      if (!v) { finish(); return; }

      var startTimer = setTimeout(finish, 4500);
      var fading = false;

      function label() {
        if (!snd) return;
        snd.textContent = v.muted ? 'Ativar som' : 'Desativar som';
        snd.setAttribute('aria-pressed', v.muted ? 'false' : 'true');
      }

      v.addEventListener('playing', function () { clearTimeout(startTimer); label(); });
      v.addEventListener('ended', finish);
      v.addEventListener('error', finish);
      v.addEventListener('timeupdate', function () {
        if (!fading && v.duration && v.currentTime >= v.duration - 0.4) { fading = true; finish(); }
      });

      v.playsInline = true;
      v.muted = false;
      var p = v.play();
      if (p && p.catch) {
        p.catch(function () {
          v.muted = true;
          var p2 = v.play();
          if (p2 && p2.catch) { p2.catch(function () { finish(); }); }
          label();
        });
      }
      label();

      if (skip) { skip.addEventListener('click', finish); }
      if (snd) {
        snd.addEventListener('click', function () {
          v.muted = !v.muted;
          if (v.paused) { var p3 = v.play(); if (p3 && p3.catch) { p3.catch(function () {}); } }
          label();
        });
      }
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') finish(); });
    } catch (err) {
      finish();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
