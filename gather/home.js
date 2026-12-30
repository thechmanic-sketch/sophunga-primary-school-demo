gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
/* Prospectus: five strips that line up into one photograph, and a calendar that changes its picture */
(function () {
  var $ = function (s) { return document.querySelector(s); }, all = function (s) { return [].slice.call(document.querySelectorAll(s)); }, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  SUPA.rows(); addEventListener('scroll', function () { document.body.classList.toggle('solid', scrollY > 90); }, { passive: true });
  var im = all('.da-pic img'), li = all('.dates li a'), show = function (n) { if (im[n].classList.contains('on')) return; im.forEach(function (x, i) { x.classList.toggle('was', x.classList.contains('on')); x.classList.toggle('on', i === n); x.loading = 'eager'; }); };
  li.forEach(function (a, i) { a.onpointerenter = a.onfocus = function () { show(i); }; }); show(0);
  /* Each strip shows its own fifth of the same picture, cropped the way object-fit: cover would */
  var box = $('.cuts'), src = new Image(), fit = function () { var W = box.offsetWidth, H = box.offsetHeight, k = Math.max(W / src.naturalWidth, H / src.naturalHeight), w = src.naturalWidth * k, h = src.naturalHeight * k; all('.cuts i').forEach(function (c, n) { c.style.backgroundSize = w + 'px ' + h + 'px'; c.style.backgroundPosition = (W - w) / 2 - c.offsetLeft + 'px ' + (H - h) * .6 + 'px'; }); };
  box.innerHTML = '<i></i><i></i><i></i><i></i><i></i>'; src.onload = fit; src.src = '../pics/awards-hall.jpg'; addEventListener('resize', fit);
  if (calm) return;
  gsap.fromTo('.cuts i', { yPercent: function (n) { return [38, -30, 52, -44, 26][n]; } }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.one', start: 'top 95%', end: 'top 5rem', scrub: .4 } });
  gsap.fromTo('.one', { '--shade': 0 }, { '--shade': 1, ease: 'none', scrollTrigger: { trigger: '.one', start: 'top 30%', end: 'top 5rem', scrub: true } });
  gsap.from('.one h2', { autoAlpha: 0, y: 40, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.one', start: 'top 22%', toggleActions: 'play none none reverse' } });
  document.fonts.ready.then(function () {
    var h = SplitText.create('.hero h1', { type: 'words', mask: 'words' }); gsap.set(h.words, { yPercent: 115 }); gsap.set('.now', { yPercent: 100 });
    LOADED.then(function () { gsap.to(h.words, { yPercent: 0, duration: 1.2, stagger: .07, ease: 'power4.out' }); gsap.to('.now', { yPercent: 0, duration: 1, delay: .5, ease: 'power3.out' }); });
  });
  all('.he-pic img,.wo-pic img').forEach(function (i) { gsap.fromTo(i, { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: i.parentNode, start: 'top bottom', end: 'bottom 60%', scrub: true } }); });
  gsap.from('.learn li', { clipPath: 'inset(0% 100% 0% 0%)', duration: 1, stagger: .12, ease: 'power3.inOut', scrollTrigger: { trigger: '.learn ul', start: 'top 82%' } });
})();
