// Lazy-load and autoplay short muted reels only while they are on screen.
(function () {
  var reels = document.querySelectorAll('.reel video[data-src]');
  if (!reels.length) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  reels.forEach(function (v) {
    var btn = v.parentNode.querySelector('.reel-toggle');
    v.dataset.paused = reduce ? '1' : '';
    function sync() { if (btn) { btn.textContent = v.paused ? '▶' : '❚❚'; btn.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video'); } }
    v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
    if (btn) btn.addEventListener('click', function () {
      load(v);
      if (v.paused) { v.dataset.paused = ''; v.play().catch(function () {}); }
      else { v.dataset.paused = '1'; v.pause(); }
    });
  });

  function load(v) { if (v.dataset.src) { v.src = v.dataset.src; v.removeAttribute('data-src'); } }

  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (v.dataset.paused) return;
        load(v); v.play().catch(function () {});
      } else if (!v.paused) { v.pause(); }
    });
  }, { rootMargin: '200px 0px', threshold: 0.25 });
  reels.forEach(function (v) { io.observe(v); });
})();
