/* Loading screens. Each design draws its own in <design>/loader.js:
   LOADERS.key = function (el, W, H, small) { el.innerHTML = ...; return { time: 1.5, draw: function (p) {}, out: 1.2, leave: function (t) {} }; }   p and t run from 0 to 1.
   They follow the real loading of the opening pictures, show once per visit
   (and on reload), and never show with motion off. LOADED tells the home page when to start its own entrance. */
var LOADED = new Promise(function (go) {
  var key = document.currentScript.dataset.load, seen = false;
  try { seen = sessionStorage['ld-' + key] && (performance.getEntriesByType('navigation')[0] || {}).type !== 'reload'; sessionStorage['ld-' + key] = 1; } catch (e) {}
  if (seen || location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
  if (!window.LOADERS || !LOADERS[key]) return go();
  var W = innerWidth, H = innerHeight, NS = 'http://www.w3.org/2000/svg', el = document.createElement('div'), small = W < 861;
  el.className = 'ld ld-' + key; el.setAttribute('role', 'status');
  var S = LOADERS[key](el, W, H, small, NS);
  document.body.prepend(el); S.draw(0);
  var p = 0, t0 = performance.now(), last = t0, out = 0, hurry = 1, stop = function (e) { e.preventDefault(); e.stopPropagation(); };
  el.addEventListener('wheel', stop, { passive: false }); el.addEventListener('touchmove', stop, { passive: false });
  el.onclick = function () { hurry = 3; }; addEventListener('keydown', function () { hurry = 3; }, { once: true });
  requestAnimationFrame(function step(now) {
    var dt = Math.min(.05, (now - last) / 1000) * hurry; last = now;
    if (!out) {
      var im = [].slice.call(document.querySelectorAll('.slides img,.view img,.film img')), done = im.filter(function (i) { return i.complete && i.naturalWidth; }).length, aim = now - t0 > 6000 ? 1 : im.length ? .2 + .8 * done / im.length : document.readyState === 'complete' ? 1 : .15;
      p = Math.min(aim, p + dt / S.time); S.draw(p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
      if (p >= 1) { out = .0001; go(); }
    } else { out = Math.min(1, out + dt / S.out); S.leave(out); if (out >= 1) return el.remove(); }
    requestAnimationFrame(step);
  });
});
