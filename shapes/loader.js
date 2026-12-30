/* The four house colours march up like teams, then run off in turn */
window.LOADERS = window.LOADERS || {};
LOADERS.shapes = function (el) {
  el.innerHTML = ['tigers', 'zebras', 'lions', 'cheetahs'].map(function (h) { return '<i class="' + h + '"></i>'; }).join('');
  var b = [].slice.call(el.children), cl = function (v) { return Math.max(0, Math.min(1, v)); }, es = function (k) { return k * k * (3 - 2 * k); };
  return { time: 1.5, out: 1.1, draw: function (p) { b.forEach(function (x, n) { x.style.transform = 'translateY(' + 101 * (1 - es(cl(p * 2.4 - n * .42))) + '%)'; }); }, leave: function (t) { b.forEach(function (x, n) { x.style.transform = 'translateY(' + -101 * es(cl(t * 2 - n * .3)) + '%)'; }); } };
};
