/* A fine line is ruled across the page with the school's name above it, and the page opens along the line */
window.LOADERS = window.LOADERS || {};
LOADERS.gather = function (el) {
  el.innerHTML = '<div class="up"><p>Sophunga Primary School</p></div><div class="dn"><p>Arise and shine</p></div><b></b>'; var u = el.children[0], d = el.children[1], l = el.children[2], cl = function (v) { return Math.max(0, Math.min(1, v)); };
  return { time: 1.4, out: 1.1, draw: function (t) { l.style.transform = 'scaleX(' + cl(t * 1.6) + ')'; u.firstChild.style.opacity = cl(t * 3 - .4); d.firstChild.style.opacity = cl(t * 3 - 1.2); }, leave: function (t) { var k = t * t * (3 - 2 * t); l.style.opacity = 1 - t * 5; u.style.transform = 'translateY(' + -101 * k + '%)'; d.style.transform = 'translateY(' + 101 * k + '%)'; } };
};
