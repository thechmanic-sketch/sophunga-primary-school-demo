/* The four houses. Choosing one changes the colours of every page, and the choice is remembered */
window.HOUSES = ['tigers', 'zebras', 'lions', 'cheetahs'];
window.HOUSE = { now: null, set: function (h, save) {
  var r = document.documentElement; HOUSE.now = HOUSES.indexOf(h) < 0 ? null : h; if (HOUSE.now) r.dataset.house = h; else delete r.dataset.house;
  if (save) try { HOUSE.now ? localStorage.setItem('sophunga-house', h) : localStorage.removeItem('sophunga-house'); } catch (e) { }
  [].forEach.call(document.querySelectorAll('[data-h]'), function (b) { b.setAttribute('aria-pressed', b.dataset.h === HOUSE.now); });
} };
try { HOUSE.set(localStorage.getItem('sophunga-house')); } catch (e) { }
document.addEventListener('click', function (e) { var b = e.target.closest('[data-h]'); if (!b) return; var h = b.dataset.h; h = h === HOUSE.now ? null : h; window.houseSweep ? houseSweep(h) : HOUSE.set(h, true); });
window.FRAME = {
  top: function (c) { return c.brand + '<a class="tl" href="' + c.url('tour') + '">Visit</a><a class="tl" href="' + c.url('enquire') + '">Apply</a><a class="tl" href="../portal/index.html">Log in</a>' + c.menuBtn; },
  foot: function (c) {
    var flag = function (h) { for (var n = 0, s = ''; n < 16; n++) s += '<i style="--n:' + n + '"></i>'; return '<button type="button" data-h="' + h + '" aria-pressed="' + (HOUSE.now === h) + '"><span class="flag ' + h + '">' + s + '</span><b>' + h[0].toUpperCase() + h.slice(1) + '</b></button>'; };
    return '<div class="flags" role="group" aria-label="Choose your house">' + HOUSES.map(flag).join('') + '</div><div class="hf"><p class="hf-n"><img src="../images/badge.png" alt=""><span>Four houses.<br>One school.</span></p><div><h2>Contact</h2><p>' + c.e(c.S.address) + '</p><p>' + c.S.phones.slice(0, 3).map(function (p) { return c.e(p[0]) + ' ' + c.e(p[1]); }).join('<br>') + '</p><p>' + c.e(c.S.email) + '</p></div><ul>' + [['tour', 'Visit the school'], ['enquire', 'Apply'], ['term-dates', 'Dates and events'], ['store', 'Uniform store'], ['documents', 'Documents you need'], ['notices', 'Notices']].map(function (l) { return '<li><a href="' + c.url(l[0]) + '">' + l[1] + '</a></li>'; }).join('') + '</ul></div><div class="hf-b">' + c.note + '</div>';
  }
};
