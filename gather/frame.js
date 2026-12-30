window.FRAME = {
  top: function (c) { return '<div class="gt"><p class="tel"><a href="' + c.url('contact') + '">Contact</a><a href="../portal/index.html">Log in</a></p>' + c.brand + c.apply + c.menuBtn + '<nav class="gn" aria-label="Main">' + c.drops + '</nav></div>'; },
  foot: function (c) {
    return '<div class="pf"><div class="pf-a"><img src="../images/badge.png" alt=""><p>Sophunga<br>Primary School</p><p>' + c.e(c.S.address) + '</p><p>' + c.S.phones.map(function (p) { return c.e(p[0]) + ' ' + c.e(p[1]); }).join('<br>') + '</p><p>' + c.e(c.S.email) + '</p></div>' + c.menu.filter(function (g) { return /Our school|Admissions|Parents/.test(g[0]); }).map(function (g) { return '<div><h2>' + c.e(g[0]) + '</h2><ul>' + g[1].slice(0, 6).map(function (p) { return '<li><a href="' + c.url(p[0]) + '">' + c.e(p[1]) + '</a></li>'; }).join('') + '</ul></div>'; }).join('') + '</div><div class="pf-b">' + c.note + '<p>' + c.login + '</p></div>';
  }
};
