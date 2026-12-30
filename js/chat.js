/* The Flafecon School Assistant chat bubble. Used by every design. */
(function () {
  var S = SCHOOL;

  /* Replies come from data/faq.js until live AI is switched on. When unsure, it offers the nearest questions */
  var box = document.createElement('div');
  box.className = 'chat';
  box.innerHTML = '<section class="chat-panel" hidden aria-label="School Assistant, powered by Flafecon"><header><div><strong>School Assistant</strong><span>Powered by Flafecon</span></div><button type="button" class="chat-x" aria-label="Close chat">Close</button></header><div class="chat-log" aria-live="polite"></div><div class="chat-quick"></div><form><label class="sr" for="cq">Your question</label><input id="cq" maxlength="500" autocomplete="off" placeholder="Ask about the school"><button class="btn">Ask</button></form></section><button type="button" class="chat-open" aria-expanded="false">Ask a question<small>Powered by Flafecon</small></button>';
  document.body.appendChild(box);
  var panel = box.querySelector('.chat-panel'), log = box.querySelector('.chat-log'), opener = box.querySelector('.chat-open'), input = box.querySelector('input'), quick = box.querySelector('.chat-quick');
  var history = [], busy = false;
  function say(role, text) { var p = document.createElement('p'); p.className = role; p.innerHTML = SUPA.format(text); log.appendChild(p); log.scrollTop = log.scrollHeight; return p; }
  function show(o) { panel.hidden = !o; opener.hidden = o; opener.setAttribute('aria-expanded', o); if (o) { if (!log.children.length) say('bot', 'Hello! What would you like to know about ' + S.name + '?'); input.focus(); } else opener.focus(); }
  opener.onclick = function () { show(true); };
  box.querySelector('.chat-x').onclick = function () { show(false); };
  if (location.hash === '#ask') show(true); /* links such as page.html?p=apply#ask open the assistant */
  function offer(list) { quick.innerHTML = ''; quick.hidden = false; list.forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = function () { send(q); }; quick.appendChild(b); }); log.scrollTop = log.scrollHeight; }
  offer(['How do I apply for Grade 1?', 'Is it a no-fee school?', 'When does school open?', 'What is the uniform?']);
  async function send(q) {
    q = q.trim(); if (!q || busy) return;
    busy = true; quick.hidden = true; input.value = ''; say('me', q);
    var wait = say('bot', 'Looking that up\u2026');
    var live = await SUPA.ask({ mode: 'public', question: q, history: history }), found = live ? null : FIND(q), reply = live || found.text;
    wait.remove(); say('bot', reply);
    if (found && found.maybe && found.maybe.length) { say('bot', 'Did you mean one of these?'); offer(found.maybe.map(function (m) { return m.charAt(0).toUpperCase() + m.slice(1) + '?'; })); }
    history.push({ role: 'user', text: q }, { role: 'assistant', text: reply });
    busy = false;
  }
  box.querySelector('form').onsubmit = function (ev) { ev.preventDefault(); send(input.value); };
  document.querySelectorAll('[data-chat]').forEach(function (b) { b.onclick = function () { show(true); }; });
  addEventListener('keydown', function (ev) { if (ev.key !== 'Escape') return; if (!panel.hidden) show(false); });
})();
