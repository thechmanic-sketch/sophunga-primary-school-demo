/* Clouds drift apart to show the learners under the sky */
window.LOADERS = window.LOADERS || {};
LOADERS.sky = function (el, W, H) {
  var C = [[.08, .3, .3], [.3, .12, .26], [.24, .7, .34], [.02, .85, .3], [.45, .45, .3], [.5, .95, .28], [.62, .1, .28], [.74, .55, .34], [.95, .25, .3], [.98, .8, .32], [.7, .95, .28]], M = Math.max(W, H);
  el.innerHTML = '<div class="sheet"></div>' + C.map(function (c) { return '<i style="left:' + c[0] * 100 + '%;top:' + c[1] * 100 + '%;width:' + M * c[2] * 1.5 + 'px;height:' + M * c[2] * 1.5 + 'px"></i>'; }).join('') + '<img src="../images/badge.png" alt="Loading">';
  var i = [].slice.call(el.querySelectorAll('i')), s = el.firstChild, m = el.lastChild;
  return { time: 1.4, out: 1.5, draw: function (p) { m.style.opacity = Math.min(1, p * 3); i.forEach(function (c, n) { c.style.transform = 'translate(-50%,-50%) translateX(' + (C[n][0] < .5 ? -1 : 1) * (1 - p) * 70 + 'px)'; }); },
    leave: function (t) { var k = t * t * (3 - 2 * t); s.style.opacity = 1 - Math.min(1, t * 1.8); m.style.opacity = 1 - t * 4; i.forEach(function (c, n) { c.style.opacity = 1 - k; c.style.transform = 'translate(-50%,-50%) translate(' + (C[n][0] - .5) * W * 2.4 * k + 'px,' + (C[n][1] - .5) * H * .8 * k + 'px) scale(' + (1 + k * .5) + ')'; }); } };
};
