/* Shared by the website and Lwazi Connect.
   Demo storage: everything lives in this browser only. */
var SUPA = (function () {
  var KEY = 'sophunga-primary-school:';
  function get(k) { try { return JSON.parse(localStorage.getItem(KEY + k)) || []; } catch (e) { return []; } }
  function set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* CRM screens build HTML from text, so typed values lose any markup characters first. */
  function clean(s, max) { return String(s == null ? '' : s).replace(/'/g, '\u2019').replace(/[<>"`\\&]/g, '').trim().slice(0, max || 120); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function add(k, prefix, item) {
    var list = get(k);
    item.id = prefix + '-' + (101 + list.length);
    item.date = today();
    list.unshift(item);
    return set(k, list) ? item : null;
  }
  function update(k, id, patch) { set(k, get(k).map(function (x) { return x.id === id ? Object.assign(x, patch) : x; })); }
  function day(iso) { var p = iso.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function rand(n) { return 'R' + Number(n).toLocaleString('en-ZA').replace(/,/g, ' '); }
  function format(text) { return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/^#+ (.*)$/gm, '<strong>$1</strong>').replace(/\n/g, '<br>'); }

  /* Ask Flafecon. Resolves to the reply, or null when live AI is not available. */
  var offline = false;
  async function ask(body) {
    if (offline || location.protocol === 'file:') return null;
    var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 30000);
    try {
      var r = await fetch(SUPA.api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: stop.signal });
      if ([404, 405, 501, 503].indexOf(r.status) > -1) offline = true;   // no server or no key: stop trying
      if (!r.ok) return null;
      return (await r.json()).text || null;
    } catch (e) { return null; } finally { clearTimeout(t); }
  }
  /* Sideways rows: a .track that scrolls and snaps, with Back, Next, dots and a count. Works by touch, mouse and keyboard. */
  function rows() {
    [].forEach.call(document.querySelectorAll('[data-row]'), function (r) {
      var t = r.querySelector('.track'), k = [].slice.call(t.children), nav = document.createElement('div'), step = function () { return k[1] ? k[1].offsetLeft - k[0].offsetLeft : 1; };
      nav.className = 'row-nav'; nav.innerHTML = '<span class="count" aria-hidden="true"></span><span class="arrows"><button type="button" aria-label="Back"><svg viewBox="0 0 20 20"><path d="M12 4l-6 6 6 6"/></svg></button><button type="button" aria-label="Next"><svg viewBox="0 0 20 20"><path d="M8 4l6 6-6 6"/></svg></button></span><span class="dots" aria-hidden="true">' + k.map(function () { return '<i></i>'; }).join('') + '</span>';
      (r.querySelector('[data-nav]') || r).appendChild(nav); t.tabIndex = 0; t.setAttribute('role', 'group');
      var b = nav.querySelectorAll('button'), dots = nav.querySelectorAll('i'), c = nav.querySelector('.count');
      function mark() { var end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4, n = Math.min(k.length - 1, Math.round(t.scrollLeft / step())); b[0].disabled = t.scrollLeft < 4; b[1].disabled = end; c.textContent = (end ? k.length : n + 1) + ' of ' + k.length; [].forEach.call(dots, function (d, i) { d.className = i === (end ? k.length - 1 : n) ? 'on' : ''; }); r.dispatchEvent(new CustomEvent('row', { detail: end ? k.length - 1 : n })); }
      b[0].onclick = function () { t.scrollBy({ left: -step(), behavior: 'smooth' }); }; b[1].onclick = function () { t.scrollBy({ left: step(), behavior: 'smooth' }); };
      t.addEventListener('scroll', mark, { passive: true }); addEventListener('resize', mark); mark();
    });
  }
  return { rows: rows, api: 'api/school', get: get, set: set, add: add, update: update, esc: esc, clean: clean, day: day, rand: rand, format: format, ask: ask };
})();
