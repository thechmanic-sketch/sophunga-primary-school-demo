/* Finds the best reply in data/faq.js. Rare words count most; small spelling mistakes are forgiven. */
var FIND = (function () {
  var node = typeof module !== 'undefined', faq = node ? require('../data/faq.js') : FAQ, keys = node ? faq.KEYS : FAQ_KEYS, S = node ? require('../data/school.js') : SCHOOL;
  var SAME = { requirement: 'document', requirements: 'document', expensive: 'cost', cheap: 'cost', jersey: 'jersey', sms: 'message', smses: 'message', tuckshop: 'tuck', memorandum: 'memo', memorandums: 'memo', home: 'home', attend: 'at', classroom: 'classroom', timetable: 'timetable', lawyer: 'law', engineering: 'engineer', nursing: 'nurse', dont: 'no', doesnt: 'no', cant: 'no', cannot: 'no', wont: 'no', not: 'no', without: 'no', didnt: 'no', isnt: 'no', principle: 'principal', colour: 'color', colours: 'color', alright: 'ok', bf: 'before', fetching: 'fetch', bcos: 'because', wat: 'what', wen: 'when', hw: 'how', hairstyle: 'hair', hairstyles: 'hair', hairstyl: 'hair', '4th': 'fourth', '3rd': 'third', '2nd': 'second', '1st': 'first', necessary: 'need', needed: 'need', required: 'need', learner: 'learner', located: 'address', residence: 'address', residential: 'address', kid: 'child', kids: 'child', children: 'child', son: 'child', daughter: 'child', grandchild: 'child', nephew: 'child', niece: 'child', student: 'learner', students: 'learner', pupil: 'learner', pupils: 'learner', learners: 'learner', mom: 'parent', mum: 'parent', mother: 'parent', dad: 'parent', father: 'parent', price: 'cost', prices: 'cost', application: 'apply', applications: 'apply', applying: 'apply', applied: 'apply', admission: 'apply', admissions: 'apply', admit: 'apply', enrol: 'apply', enroll: 'apply', enrolment: 'apply', enrollment: 'apply', registration: 'apply', register: 'apply', registering: 'apply', maths: 'math', mathematics: 'math', lit: 'literacy', educator: 'teacher', educators: 'teacher', begin: 'start', begins: 'start', reopen: 'open', finish: 'end', ends: 'end', ill: 'sick', cellphone: 'phone', cellphones: 'phone', cell: 'phone', telephone: 'phone', tel: 'phone', cellular: 'phone', call: 'phone', location: 'address', football: 'soccer', varsity: 'university', uni: 'university', universities: 'university', vacancy: 'job', vacancies: 'job', hiring: 'job', employment: 'job', cash: 'money', bullied: 'bully', bullying: 'bully', failed: 'fail', failing: 'fail', passed: 'pass', passing: 'pass', holidays: 'holiday', vacation: 'holiday', wa: 'whatsapp', docs: 'document', documents: 'document', papers: 'paper', result: 'results', beaten: 'hit', beat: 'hit', beats: 'hit', hits: 'hit', hitting: 'hit', smacked: 'hit', bursaries: 'bursary', scholarship: 'bursary', scholarships: 'bursary', u: 'you', r: 'are', pls: 'please', plz: 'please', tmrw: 'tomorrow', skool: 'school', clothes: 'clothes', uniforms: 'uniform' };
  var SMALL = /^(the|a|an|is|are|am|be|do|does|did|i|you|we|they|it|he|she|him|her|his|my|your|our|their|me|us|to|of|for|in|on|at|and|or|can|could|would|will|please|there|this|that|have|has|had|with|so|if|by|as|about|from|any|some|want|need|get|know|like|tell|give|must|should|what|how|which|just|also|the|s|come|coming|go|going|get|getting|still|high|secondary|really|now|school|schools)$/, OWN = S.name.toLowerCase().split(/[^a-z0-9]+/);
  function words(t) {
    return t.toLowerCase().replace(/[’']s\b/g, '').replace(/[’']/g, '').replace(/\bgr(ade)? ?(\d+)\b/g, 'grade $2').replace(/\bgrade 12s?\b|\bgr12\b/g, 'matric').replace(/\bmatrics\b/g, 'matric').replace(/\bcode of conduct\b/g, 'conduct').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).map(function (w) { w = SAME[w] || w; return w.length > 4 ? w.replace(/(ies)$/, 'y').replace(/([^s])s$/, '$1').replace(/ing$/, '') : w; });
  }
  var df = {}, N = 0, rows = [];
  faq.forEach(function (f, n) { f[2].forEach(function (q) { var w = words(q).filter(function (x, i, a) { return a.indexOf(x) === i; }); w.forEach(function (x) { df[x] = (df[x] || 0) + 1; }); rows.push({ n: n, q: q, w: w }); N++; }); });
  var weight = function (w) { var v = Math.log(1 + N / (df[w] || 2)); return SMALL.test(w) || OWN.indexOf(w) > -1 ? v * .22 : v; };
  rows.forEach(function (r) { r.len = Math.sqrt(r.w.reduce(function (t, w) { return t + weight(w) * weight(w); }, 0)); });
  var bag = faq.map(function (f) { var b = {}; f[2].forEach(function (q) { words(q).forEach(function (w) { b[w] = 1; }); }); return b; }), vocab = Object.keys(df);
  /* one wrong, missing, extra or swapped letter */
  function near(a, b) {
    if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false; var i = 0; while (i < a.length && a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  function fix(w) { if (df[w] || w.length < 5 || /\d/.test(w)) return w; var hit = vocab.filter(function (v) { return v.length > 4 && near(w, v); }).sort(function (a, b) { return df[b] - df[a]; })[0]; return hit || w; }
  function fill(t) {
    var office = S.phone, M = { phone: office, address: S.address, hours: S.officeHours, day: S.schoolDay, subjects: S.subjects, documents: S.admissions.documents.join('; '),
      prices: S.products.filter(function (p) { return p.group !== 'Events'; }).map(function (p) { return p.name + ': R' + p.price; }).join('\n'),
      dates: S.dates.filter(function (d) { return d.date >= new Date().toISOString().slice(0, 10); }).slice(0, 5).map(function (d) { var x = d.date.split('-'); return '**' + +x[2] + ' ' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][x[1] - 1] + '** ' + d.title; }).join('\n') };
    return t.replace(/\{(\w+)\}/g, function (_, k) { return M[k]; });
  }
  /* These never wait for a guess */
  var URGENT = 'If someone is in danger now, call the police on **10111**, or **112** from a cellphone. You can talk to **Childline** free on **116**, or the SADAG helpline on **0800 567 567**, day or night. Please tell an adult you trust today. You are not alone, and it is not your fault.';
  var DANGER = /(someone|somebody|he|she|they|a man|my (dad|father|mom|mother|uncle|stepfather|brother|cousin|teacher)) (is |are |keeps? )?(hurt|hurts|hurting|beats?|beating|hits?|hitting|touch|touches|touching) me\b|(i am|im|i'm) (being )?(hurt|abused|beaten|not safe)|(afraid|scared) (to go|of going) home|suicid|kill(ing)? (my ?self|him ?self|her ?self|me)\b|(end|ending|take|taking) my (own )?life|end it all|(want|wish|going|better).{0,12}\b(to die|was dead|were dead|off dead|dead)\b|(don.?t|do not|no reason|tired of).{0,14}\b(live|living|be alive|to live)\b(?! (near|in|at|with|far))|hurt(ing)? my ?self|self.?harm|(cut|cutting) my ?self|overdos|\brap(e|ed|ist|ing)\b|molest|sexual|touch(es|ed|ing)? (me|my (child|son|daughter|private))|\babus(e|ed|es|ing|ive)\b|(beats?|beating|hits?|hitting) me (at home|every|up)|(father|dad|mother|mom|uncle|aunt|boyfriend).{0,14}(hits?|beats?|hurts?) (me|us)|\b(gun|knife|firearm)\b|stabb|kidnap|i am in danger|zibulala|ngifuna ukufa|dlwengul/i;
  /* When one of these names is in the question, the reply must be about it */
  var NAMES = /^(nsfas|sassa|cao|whatsapp|facebook|lwazi|bursary|uniform|hostel|matric|jersey|blazer)$/;
  return function (q) {
    q = q.replace(/^\s*(hi|hello|hey|good (day|morning|afternoon|evening)|sawubona|molo)\b( there| sir| mam| maam| madam)?[\s,.!]+(?=\S+ \S+)/i, '');
    if (DANGER.test(q)) return { id: 'urgent', text: URGENT, score: 1 };
    var w = words(q).map(fix).filter(function (x, i, a) { return a.indexOf(x) === i; }), names = w.filter(function (x) { return NAMES.test(x); }), len = Math.sqrt(w.reduce(function (t, x) { return t + weight(x) * weight(x); }, 0)) || 1, total = w.reduce(function (t, x) { return t + weight(x); }, 0) || 1, best = {}, lift = {};
    /* A topic's own key word lifts it, even in a sentence nobody has asked before */
    faq.forEach(function (f, n) { if (keys[f[0]] && keys[f[0]].test(q)) { lift[n] = .3; best[n] = { id: f[0], text: f[1], ask: f[2][0], score: .5 }; } });
    rows.forEach(function (r) {
      var dot = 0; r.w.forEach(function (x) { if (w.indexOf(x) > -1) dot += weight(x) * weight(x); });
      if (!dot) return; var cover = w.reduce(function (t, x) { return t + (bag[r.n][x] ? weight(x) : 0); }, 0) / total, s = .6 * dot / (len * r.len) + .4 * cover - names.filter(function (x) { return !bag[r.n][x]; }).length * .25; s += (lift[r.n] || 0) + (s > .92 ? .4 : 0);
      if (!best[r.n] || s > best[r.n].score) best[r.n] = { id: faq[r.n][0], text: faq[r.n][1], ask: r.q, score: s };
    });
    var list = Object.keys(best).map(function (k) { return best[k]; }).sort(function (a, b) { return b.score - a.score; });
    if (list[0] && list[0].score >= .45 && !(list[0].score < .62 && list[1] && list[0].score - list[1].score < .025)) return { id: list[0].id, text: fill(list[0].text), score: list[0].score };
    return { id: '', score: list[0] ? list[0].score : 0, text: 'I’m not sure about that one. Phone the office on ' + S.phone + ', ' + S.officeHours + '.', maybe: list.filter(function (x) { return x.score > .28; }).slice(0, 3).map(function (x) { return x.ask; }) };
  };
})();
if (typeof module !== 'undefined') module.exports = FIND;
