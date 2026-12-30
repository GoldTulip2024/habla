/* =========================================================
   PRACTICE HUB
   1. 🔁 Review (spaced repetition of your mistakes & saved words)
   2. 🗣 Shadowing (hear → repeat → score, hands-free)
   3. ⚡ Conjugation sprints (60 seconds)
   4. ✍️ Dictation (hear → type)
   5. 🤖 AI-graded speaking & writing tests
   6. 📅 Daily plan, goal tracker & reminders
   ========================================================= */
(function () {
  'use strict';
  const A = window.HablaApp, G = window.Grammar, L = window.Lessons;
  const { VIEWS, TTS, listen, stopListening, micError, openSheet, closeSheet, tappable, lightWords, toast, store, esc, go, onCleanup, bump, AI, S, saveS, shuffle, sleep, $, $$, view } = A;
  const DAY = 86400000;
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const here = name => (location.hash.slice(1) || 'home').split('/')[0] === name; // is this screen still open?

  /* =========================================================
     SPACED REPETITION (Leitner boxes)
     box 1 → again in 10 min · 2 → 1 day · 3 → 3 days · 4 → 1 week · 5 → 16 days · 6 → 5 weeks
     ========================================================= */
  const INTERVALS = [10 * 60000, DAY, 3 * DAY, 7 * DAY, 16 * DAY, 35 * DAY];
  const srs = () => store.get('srs', {});
  const saveSrs = c => store.set('srs', c);
  function addCard(type, data, id) {
    const cards = srs(); id = id || type + ':' + JSON.stringify(data).slice(0, 80);
    if (cards[id]) { cards[id].box = 1; cards[id].due = Date.now(); } // seen again → bring it back
    else cards[id] = { id, type, data, box: 1, due: Date.now(), added: Date.now(), lapses: 0 };
    saveSrs(cards);
  }
  function removeCard(id) { const c = srs(); delete c[id]; saveSrs(c); }
  function grade(id, ok) {
    const c = srs(), card = c[id]; if (!card) return;
    if (ok) card.box = Math.min(6, card.box + 1); else { card.box = 1; card.lapses++; }
    card.due = Date.now() + INTERVALS[card.box - 1];
    saveSrs(c);
  }
  const dueCards = () => Object.values(srs()).filter(c => c.due <= Date.now()).sort((a, b) => a.due - b.due);
  // bring older saved words into review once
  (function importSaved() {
    if (store.get('srsImported', false)) return;
    store.get('saved', []).forEach(s => addCard('word', s, 'w:' + s.w));
    store.set('srsImported', true);
  })();

  /* =========================================================
     DAILY PLAN + MINUTES
     ========================================================= */
  function plan() { const p = store.get('plan', {}); return p.date === today() ? p : { date: today(), done: {} }; }
  function markTask(k) {
    const p = plan(); if (p.done[k]) return;
    p.done[k] = Date.now(); store.set('plan', p);
    const core = ['listen', 'call', 'review'];
    if (core.includes(k)) toast(core.every(x => p.done[x]) ? '🎉 Daily plan complete! ¡Excelente!' : '✅ Daily plan: ' + ({ listen: 'listening', call: 'call', review: 'review' }[k]) + ' done');
  }
  // count active minutes while you practice
  const ACTIVE = ['scene', 'call', 'review', 'shadow', 'sprint', 'dictation', 'test', 'aitest', 'video'];
  setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    const r = (location.hash.slice(1) || 'home').split('/')[0];
    if (!ACTIVE.includes(r)) return;
    const m = store.get('minutes', {}); m[today()] = (m[today()] || 0) + 0.25; store.set('minutes', m);
  }, 15000);
  const minutesToday = () => Math.floor((store.get('minutes', {})[today()] || 0));
  function nextScene() {
    const done = store.get('scenesDone', {});
    return L.SCENES.find(s => !done[s.id]) || rnd(L.SCENES);
  }
  // remember finished scenes (wrap markTask('listen') calls from scenes)
  window.addEventListener('hashchange', () => { const m = location.hash.match(/^#scene\/(\w+)/); if (m) store.set('lastScene', m[1]); });

  function planCard() {
    const p = plan(), goal = S.goalMin || 15, mins = minutesToday(), due = dueCards().length;
    const sc = nextScene();
    const item = (k, icon, title, sub, href) => '<a class="step" style="text-decoration:none;color:inherit;align-items:center" href="' + href + '"><b class="n" style="' + (p.done[k] ? 'background:var(--ok)' : '') + '">' + (p.done[k] ? '✓' : icon) + '</b><div class="grow"><b>' + title + '</b><div class="hint">' + sub + '</div></div><span>›</span></a>';
    const mins7 = store.get('minutes', {});
    const days = [...Array(7)].map((_, i) => { const d = new Date(Date.now() - (6 - i) * DAY); const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return { l: 'SMTWTFS'[d.getDay()], m: mins7[k] || 0 }; });
    return '<div class="card"><div class="row"><h3 class="grow">📅 Today\'s 15-minute plan</h3><button class="btn alt small" onclick="location.hash=\'plan\'">⏰ Reminder</button></div>' +
      '<div style="margin:6px 0 10px"><div class="row"><span class="grow hint">Goal: ' + goal + ' min of practice</span><b>' + Math.min(mins, 999) + ' / ' + goal + ' min</b></div><div style="height:10px;background:#e7e3f3;border-radius:9px;overflow:hidden"><div style="height:100%;width:' + Math.min(100, Math.round(100 * mins / goal)) + '%;background:linear-gradient(90deg,#6741d9,#339af0)"></div></div>' +
      '<div class="row" style="justify-content:space-between;margin-top:8px">' + days.map(d => '<div style="text-align:center;font-size:12px;color:var(--muted)"><div style="width:26px;height:26px;border-radius:50%;margin:0 auto 2px;background:' + (d.m >= goal ? '#5c7cfa' : d.m > 0 ? '#d0bfff' : '#e9ecef') + '"></div>' + d.l + '</div>').join('') + '</div></div>' +
      item('listen', '1', '🎬 Listen & shadow (5 min)', 'Scene: ' + esc(sc.title) + ' – or a shadowing round', '#scene/' + sc.id) +
      item('call', '2', '📞 Speak on a call (5 min)', 'Answer at least 3 questions out loud', '#call') +
      item('review', '3', '🔁 Review (5 min)', due ? due + ' card' + (due === 1 ? '' : 's') + ' waiting' : 'Nothing due – a quick sprint counts too', due ? '#review' : '#sprint') +
      '<p class="hint" style="margin:6px 0 0">Bonus: <a href="#sprint">⚡ Sprint</a> · <a href="#dictation">✍️ Dictation</a> · <a href="#shadow">🗣 Shadowing</a></p></div>';
  }

  VIEWS.plan = function () {
    const t = S.remindAt || '19:00';
    let h = '<div class="topbar"><button class="back" onclick="history.back()">‹</button><div class="t"><b>⏰ Daily goal & reminder</b></div></div>';
    h += '<div class="card"><h3>🎯 Daily goal</h3><div class="row wrap">' + [10, 15, 20, 30, 45].map(m => '<button class="pill' + ((S.goalMin || 15) === m ? ' on' : '') + '" data-goal="' + m + '">' + m + ' min</button>').join('') + '</div><p class="hint">Minutes count while you\'re in scenes, calls, videos, tests and practice.</p></div>';
    h += '<div class="card"><h3>⏰ Daily reminder</h3><p class="hint">Phones don\'t let web apps schedule alarms reliably, so the dependable way is a daily event in your calendar that opens Habla.</p>' +
      '<label class="set">Remind me at</label><input type="time" id="rt" value="' + t + '" style="width:100%;padding:12px;border-radius:14px;border:1.5px solid var(--line);font-size:18px">' +
      '<button class="btn block" id="ics" style="margin-top:12px">📅 Add to Samsung Calendar (download)</button>' +
      '<button class="btn alt block" id="gcal" style="margin-top:8px">Add to Google Calendar</button>' +
      '<p class="hint" style="margin-top:8px">Samsung: after the download, tap the file (or open it from Notifications) → choose <b>Calendar</b> → <b>Save</b>. It repeats every day with an alert.</p></div>';
    view.innerHTML = h;
    view.onclick = e => { const g = e.target.closest('[data-goal]'); if (g) { S.goalMin = +g.dataset.goal; saveS(); $$('[data-goal]').forEach(x => x.classList.toggle('on', x === g)); toast('Goal: ' + S.goalMin + ' min a day'); } };
    const when = () => { const v = $('#rt').value || '19:00'; S.remindAt = v; saveS(); const [hh, mm] = v.split(':'); const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(+hh, +mm, 0, 0); return d; };
    const stamp = d => d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + 'T' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00';
    const url = location.origin + location.pathname;
    $('#ics').onclick = () => {
      const d = when(), end = new Date(d.getTime() + (S.goalMin || 15) * 60000);
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Habla//Spanish//EN', 'BEGIN:VEVENT', 'UID:habla-daily-practice@habla', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
        'DTSTART:' + stamp(d), 'DTEND:' + stamp(end), 'RRULE:FREQ=DAILY', 'SUMMARY:Práctica de español (Habla)', 'DESCRIPTION:Tu plan de 15 minutos: escena → llamada → repaso. ' + url, 'URL:' + url,
        'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:¡Hora de practicar español!', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'habla-reminder.ics'; document.body.appendChild(a); a.click(); a.remove();
      toast('Downloaded – tap it to add to your calendar');
    };
    $('#gcal').onclick = () => {
      const d = when(), end = new Date(d.getTime() + (S.goalMin || 15) * 60000);
      const q = new URLSearchParams({ action: 'TEMPLATE', text: 'Práctica de español (Habla)', details: 'Tu plan de 15 minutos: escena → llamada → repaso.\n' + url, dates: stamp(d) + '/' + stamp(end), recur: 'RRULE:FREQ=DAILY', ctz: Intl.DateTimeFormat().resolvedOptions().timeZone || '' });
      window.open('https://calendar.google.com/calendar/render?' + q.toString(), '_blank');
    };
  };

  /* =========================================================
     PRACTICE HUB
     ========================================================= */
  VIEWS.practice = function () {
    const due = dueCards().length, total = Object.keys(srs()).length;
    const best = store.get('sprintBest', {});
    const tile = (href, icon, title, sub, extra) => '<a class="card scene-card" href="' + href + '"><div class="em">' + icon + '</div><div class="grow"><h3>' + title + '</h3><p>' + sub + '</p>' + (extra || '') + '</div><div>›</div></a>';
    let h = '<h1>🏋️ Practice</h1><p class="hint">Short, focused drills that build fluency. Mistakes from everywhere land in Review.</p>';
    h += planCard();
    h += tile('#review', '🔁', 'Review' + (due ? ' · ' + due + ' due' : ''), 'Your test mistakes, saved words and missed drills – hard ones come back more often.', '<span class="chip">' + total + ' cards</span>');
    h += tile('#shadow', '🗣', 'Shadowing', 'Hear a line → repeat it → instant score. Hands-free, line after line.');
    h += tile('#sprint', '⚡', 'Conjugation sprint', '60 seconds. How many verbs can you conjugate?', Object.keys(best).length ? '<span class="chip">Best: ' + Math.max(...Object.values(best)) + '</span>' : '');
    h += tile('#dictation', '✍️', 'Dictation', 'Hear a sentence, type what you hear. Trains your ear for fast speech.');
    h += tile('#tests', '🤖', 'Speaking & writing test', 'AI-graded against CEFR criteria (in 📝 Tests).');
    h += tile('#verbs', '🔤', 'Verb lookup & saved words', 'Conjugation charts, tense cheat sheet, your ⭐ words.');
    view.innerHTML = h;
  };

  /* =========================================================
     1. REVIEW
     ========================================================= */
  VIEWS.review = function (mode) {
    let queue = dueCards().slice(0, 20);
    const all = Object.values(srs());
    if (!queue.length && mode === 'extra') queue = shuffle(all).slice(0, 10);
    const top = '<div class="topbar"><button class="back" onclick="location.hash=\'practice\'">‹</button><div class="t"><b>🔁 Review</b><small id="rv-count"></small></div></div>';
    if (!queue.length) {
      const next = all.sort((a, b) => a.due - b.due)[0];
      view.innerHTML = top + '<div class="card" style="text-align:center"><div style="font-size:54px">🎉</div><h2>All caught up!</h2>' +
        (all.length ? '<p class="hint">Next card comes back ' + (next ? new Date(next.due).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' }) : 'soon') + '.</p><a class="btn alt" href="#review/extra">Practice 10 cards anyway</a>'
          : '<p class="hint">Review fills up automatically with: mistakes from 📝 tests, ⭐ saved words, and missed sprint/dictation items.</p><a class="btn" href="#sprint">Do a sprint instead</a>') + '</div>';
      if (all.length) markTask('review');
      return;
    }
    let i = 0, right = 0;
    const show = () => {
      if (i >= queue.length) {
        markTask('review'); bump('practiced');
        view.innerHTML = top + '<div class="card" style="text-align:center"><div style="font-size:54px">✅</div><h2>Review done</h2><p>' + right + ' / ' + queue.length + ' remembered</p><p class="hint">Cards you missed come back in 10 minutes; the ones you knew come back later and later.</p><a class="btn" href="#practice">Back to Practice</a></div>';
        return;
      }
      const c = queue[i];
      let h = top + '<div style="height:8px;background:#e7e3f3;border-radius:9px;overflow:hidden;margin-bottom:10px"><div style="height:100%;width:' + Math.round(100 * i / queue.length) + '%;background:linear-gradient(90deg,#6741d9,#339af0)"></div></div><div class="card" id="rv">';
      const d = c.data;
      if (c.type === 'word') {
        const html = esc(d.text).replace(new RegExp('(^|[^\\wÁÉÍÓÚÑáéíóúñ])(' + d.w.replace(/[.*+?^${}()|[\]\\]/g, '') + ')(?![\\wÁÉÍÓÚÑáéíóúñ])', 'i'), '$1<b style="background:#d0bfff;border-radius:5px;padding:0 3px">$2</b>');
        h += '<p class="hint">Do you remember this word?</p><div class="word-big">' + esc(d.w) + ' <button class="round" data-r="say" style="vertical-align:middle">🔊</button></div><div class="es" style="font-size:17px;margin:8px 0">' + html + '</div>' +
          '<div id="ans"></div><button class="btn block" data-r="show">Show answer</button>';
      } else if (c.type === 'test') {
        const order = shuffle(d.opts.map((o, k) => k));
        h += '<span class="chip">' + esc(d.lvl || '') + ' test mistake</span><p style="font-size:18px"><b>' + esc(d.q) + '</b></p>' + order.map(k => '<button class="btn alt block" style="justify-content:flex-start;margin:6px 0" data-pick="' + k + '">' + esc(d.opts[k]) + '</button>').join('') + '<div id="ans"></div>';
      } else if (c.type === 'verb') {
        h += '<span class="chip">Sprint miss</span><div class="word-big" style="margin-top:8px">' + esc(d.inf) + '</div><p><span class="tense" style="background:' + G.TENSES[d.tense].color + '">' + esc(G.TENSES[d.tense].name) + '</span> <span class="chip">👤 ' + esc(G.PERSONS[d.p].es) + '</span></p>' +
          '<input type="text" id="vt" autocomplete="off" autocapitalize="off" placeholder="Type the verb…"><button class="btn block" data-r="checkv" style="margin-top:8px">Check</button><div id="ans"></div>';
      } else if (c.type === 'sent') {
        h += '<span class="chip">Dictation</span><p class="hint">Listen and type what you hear.</p><div class="row"><button class="btn alt" data-r="play">🔊 Play</button><button class="btn alt" data-r="slow">🐢 Slow</button></div>' +
          '<textarea id="st" style="min-height:80px;margin-top:8px" placeholder="Escribe aquí…"></textarea><button class="btn block" data-r="checks" style="margin-top:8px">Check</button><div id="ans"></div>';
      }
      h += '</div>';
      view.innerHTML = h;
      $('#rv-count').textContent = (i + 1) + ' / ' + queue.length;
      if (c.type === 'sent') setTimeout(() => TTS.speak(d.text, { rate: 0.95 }), 300);
      const done = ok => {
        grade(c.id, ok); if (ok) right++; else if (!mode) queue.push(Object.assign({}, c)); // missed cards repeat at the end of today's session
        if (queue.length > 30) queue.length = 30;
        $('#ans').insertAdjacentHTML('beforeend', '<button class="btn block" data-r="next" style="margin-top:10px">Next ➜</button>');
      };
      const gradeButtons = () => '<div class="row" style="margin-top:10px"><button class="btn red grow" data-r="no">❌ Didn\'t know</button><button class="btn green grow" data-r="yes">✅ Knew it</button></div>';
      view.onclick = e => {
        const p = e.target.closest('[data-pick]');
        if (p && !$('#ans').innerHTML) {
          const k = +p.dataset.pick, ok = k === d.a;
          $$('[data-pick]').forEach(b => { b.disabled = true; if (+b.dataset.pick === d.a) b.className = 'btn green block'; else if (b === p) b.className = 'btn red block'; });
          $('#ans').innerHTML = (d.why ? '<div class="box info">' + esc(d.why) + '</div>' : '');
          done(ok); return;
        }
        const b = e.target.closest('[data-r]'); if (!b) return;
        const r = b.dataset.r;
        if (r === 'say') TTS.speak(d.w, { rate: 0.85 });
        if (r === 'play') TTS.speak(d.text, { rate: 0.95 });
        if (r === 'slow') TTS.speak(d.text, { rate: 0.65 });
        if (r === 'show') { b.remove(); $('#ans').innerHTML = '<div class="box info"><b>' + esc(d.mean || '(no meaning saved)') + '</b>' + (d.en ? '<div class="hint">' + esc(d.en) + '</div>' : '') + '</div>' + gradeButtons(); }
        if (r === 'yes' || r === 'no') { $$('[data-r=yes],[data-r=no]').forEach(x => x.remove()); done(r === 'yes'); }
        if (r === 'checkv') {
          const v = ($('#vt').value || '').trim().toLowerCase(); const ok = G.norm(v) === G.norm(d.answer);
          b.remove(); $('#ans').innerHTML = '<div class="box ' + (ok ? 'ok' : 'bad') + '">' + (ok ? '✅ ' : '❌ ') + 'Answer: <b>' + esc(d.answer) + '</b>' + (ok && v !== d.answer ? ' (watch the accent)' : '') + '</div>'; done(ok);
        }
        if (r === 'checks') {
          const cmp = G.compareSpeech(d.text, $('#st').value || ''); const ok = cmp.score >= 80;
          b.remove(); $('#ans').innerHTML = '<div class="box ' + (ok ? 'ok' : 'tip') + '"><b>' + cmp.score + '%</b><div class="es" style="font-size:17px">' + cmp.words.map((w, k) => '<span class="w ' + (cmp.hit[k] ? 'hit' : 'miss') + '">' + esc(w) + '</span>').join(' ') + '</div></div>'; done(ok);
        }
        if (r === 'next') { i++; show(); }
      };
      const vt = $('#vt'); if (vt) { vt.focus(); vt.onkeydown = e => { if (e.key === 'Enter') $('[data-r=checkv]') && $('[data-r=checkv]').click(); }; }
    };
    show();
  };

  /* =========================================================
     2. SHADOWING
     ========================================================= */
  VIEWS.shadow = function (sceneId) {
    const sc = L.SCENES.find(s => s.id === sceneId);
    if (!sc) {
      let h = '<div class="topbar"><button class="back" onclick="location.hash=\'practice\'">‹</button><div class="t"><b>🗣 Shadowing</b></div></div>' +
        '<div class="box info">Pick a scene. Each line plays, then the mic turns on by itself – repeat it right away, copying the rhythm and melody. 70%+ moves on; otherwise you get one more try.</div>' +
        '<p class="hint">Tip: use headphones so the mic doesn\'t hear the phone\'s voice.</p>';
      h += L.SCENES.map(s => '<a class="card scene-card" href="#shadow/' + s.id + '"><div class="em">' + s.emoji + '</div><div class="grow"><h3>' + esc(s.title) + '</h3><p>' + esc(s.show) + ' · ' + s.lines.length + ' lines</p></div><div>›</div></a>').join('');
      view.innerHTML = h; return;
    }
    const st = { i: 0, run: false, token: 0, hide: false, scores: [] };
    const ch = n => sc.chars.find(c => c.name === n) || sc.chars[0];
    function render() {
      const ln = sc.lines[st.i];
      let h = '<div class="topbar"><button class="back" onclick="location.hash=\'shadow\'">‹</button><div class="t"><b>🗣 ' + esc(sc.title) + '</b><small>Line ' + (st.i + 1) + ' / ' + sc.lines.length + '</small></div></div>';
      h += '<div class="card" style="min-height:180px"><div class="who" style="color:' + ch(ln.s).color + ';font-weight:800">' + ch(ln.s).emoji + ' ' + esc(ln.s) + '</div>' +
        '<div class="es" id="sh-es" style="font-size:22px;margin:8px 0;' + (st.hide ? 'filter:blur(7px)' : '') + '">' + tappable(ln.es, { en: ln.en, notes: ln.n }) + '</div><div class="en">' + esc(ln.en) + '</div></div>';
      h += '<div id="sh-status" class="box info">Press ▶ to start. The mic turns on automatically after each line.</div>';
      h += '<div class="player-bar"><div class="main"><button class="round" data-s="prev">⏮</button><button class="round big" data-s="go">' + (st.run ? '⏸' : '▶') + '</button><button class="round" data-s="next">⏭</button></div>' +
        '<div class="speed">' + [0.5, 0.75, 1].map(s => '<button class="pill' + (S.speed === s ? ' on' : '') + '" data-sp="' + s + '">' + s + 'x</button>').join('') + '<button class="pill' + (st.hide ? ' on' : '') + '" data-s="hide">🙈 Hide text</button></div></div>';
      view.innerHTML = h;
    }
    const status = (html, cls) => { const s = $('#sh-status'); if (s) { s.className = 'box ' + (cls || 'info'); s.innerHTML = html; } };
    async function loop() {
      const my = ++st.token; st.run = true; render();
      while (st.run && my === st.token && st.i < sc.lines.length) {
        const ln = sc.lines[st.i], c = ch(ln.s);
        let passed = false;
        for (let attempt = 0; attempt < 2 && !passed; attempt++) {
          if (my !== st.token) return;
          status(attempt ? '🔁 One more time – listen…' : '👂 Listen…');
          const es = $('#sh-es');
          await TTS.speak(ln.es, { pitch: c.pitch, rate: c.rate * S.speed, onWord: n => lightWords(es, n) });
          if (my !== st.token) return;
          await sleep(250);
          status('<span class="rec-dot"></span> Your turn – repeat it!', 'tip');
          const r = await listen({ target: ln.es, onInterim: t => status('<span class="rec-dot"></span> ' + esc(t), 'tip') });
          if (my !== st.token) return;
          if (!r.text) { status(esc(micError(r.error || 'no-speech')), 'bad'); if (r.error && r.error !== 'no-speech') { st.run = false; render(); status(esc(micError(r.error)), 'bad'); return; } continue; }
          const cmp = G.compareSpeech(ln.es, r.text); bump('spoken');
          passed = cmp.score >= 70;
          status('<b>' + cmp.score + '%</b> ' + (passed ? '🌟' : '') + '<div class="es" style="font-size:17px">' + cmp.words.map((w, k) => '<span class="w ' + (cmp.hit[k] ? 'hit' : 'miss') + '">' + esc(w) + '</span>').join(' ') + '</div>', passed ? 'ok' : 'tip');
          st.scores.push(cmp.score);
          await sleep(1300);
        }
        if (my !== st.token) return;
        st.i++;
        if (st.scores.length >= 6) markTask('listen');
        if (st.i < sc.lines.length) render();
      }
      if (st.i >= sc.lines.length && my === st.token && here('shadow')) {
        st.run = false;
        const avg = Math.round(st.scores.reduce((a, b) => a + b, 0) / Math.max(1, st.scores.length));
        view.innerHTML = '<div class="topbar"><button class="back" onclick="location.hash=\'shadow\'">‹</button><div class="t"><b>🗣 ' + esc(sc.title) + '</b></div></div><div class="card" style="text-align:center"><div style="font-size:54px">🎉</div><h2>Scene shadowed!</h2><p>Average match: <b>' + avg + '%</b></p><p class="hint">Try again at a faster speed, or with 🙈 hidden text to train your ear.</p><a class="btn" href="#shadow/' + sc.id + '" onclick="setTimeout(()=>location.reload(),50)">Again</a> <a class="btn alt" href="#shadow">Other scene</a></div>';
      }
    }
    function stop() { st.token++; st.run = false; TTS.stop(); stopListening(); }
    onCleanup(stop);
    view.onclick = e => {
      const sp = e.target.closest('[data-sp]'); if (sp) { S.speed = +sp.dataset.sp; saveS(); $$('[data-sp]').forEach(x => x.classList.toggle('on', x === sp)); return; }
      const b = e.target.closest('[data-s]'); if (!b) return;
      const a = b.dataset.s;
      if (a === 'go') { if (st.run) { stop(); render(); } else loop(); }
      if (a === 'next') { stop(); st.i = Math.min(sc.lines.length - 1, st.i + 1); render(); }
      if (a === 'prev') { stop(); st.i = Math.max(0, st.i - 1); render(); }
      if (a === 'again') { st.i = 0; st.scores = []; loop(); return; }
      if (a === 'hide') { st.hide = !st.hide; b.classList.toggle('on', st.hide); const es = $('#sh-es'); if (es) es.style.filter = st.hide ? 'blur(7px)' : ''; }
    };
    render();
  };

  /* =========================================================
     3. CONJUGATION SPRINT
     ========================================================= */
  const SPRINT_VERBS = ['ser', 'estar', 'tener', 'hacer', 'ir', 'poder', 'decir', 'querer', 'saber', 'venir', 'poner', 'salir', 'ver', 'dar', 'conocer', 'pensar', 'volver', 'dormir', 'pedir', 'seguir', 'jugar', 'empezar', 'traer', 'oír', 'leer', 'hablar', 'comer', 'vivir', 'trabajar', 'llegar', 'buscar', 'pagar', 'escribir', 'abrir', 'sentir', 'encontrar', 'entender', 'preferir', 'conducir', 'caer'];
  const SPRINT_TENSES = ['presente', 'preterito', 'imperfecto', 'futuro', 'condicional', 'subjPres', 'subjImp'];
  VIEWS.sprint = function () {
    const cfg = Object.assign({ tenses: ['presente', 'preterito', 'imperfecto'], mode: 'type' }, store.get('sprintCfg', {}));
    const key = () => cfg.mode + ':' + cfg.tenses.slice().sort().join(',');
    const top = '<div class="topbar"><button class="back" onclick="location.hash=\'practice\'">‹</button><div class="t"><b>⚡ Conjugation sprint</b><small>60 seconds</small></div></div>';
    function setup() {
      const best = store.get('sprintBest', {})[key()];
      let h = top + '<div class="card"><h3>Tenses</h3><div class="row wrap">' + SPRINT_TENSES.map(t => '<button class="pill' + (cfg.tenses.includes(t) ? ' on' : '') + '" data-t="' + t + '">' + esc(G.TENSES[t].name) + '</button>').join('') + '</div>' +
        '<h3 style="margin-top:14px">Answer by</h3><div class="row"><button class="pill' + (cfg.mode === 'type' ? ' on' : '') + '" data-m="type">⌨️ Typing (harder)</button><button class="pill' + (cfg.mode === 'choice' ? ' on' : '') + '" data-m="choice">👆 Tapping (faster)</button></div>' +
        '<p class="hint">40 of the most-used verbs, mostly irregular. Accents don\'t cost points, but you\'ll see where they go.</p>' +
        (best ? '<p>🏆 Best with these settings: <b>' + best + '</b></p>' : '') + '<button class="btn block green" data-go="1" style="min-height:58px;font-size:20px">Start ⚡</button></div>';
      view.innerHTML = h;
      view.onclick = e => {
        const t = e.target.closest('[data-t]'); if (t) { const k = t.dataset.t; cfg.tenses = cfg.tenses.includes(k) ? cfg.tenses.filter(x => x !== k) : cfg.tenses.concat(k); if (!cfg.tenses.length) cfg.tenses = [k]; store.set('sprintCfg', cfg); setup(); return; }
        const m = e.target.closest('[data-m]'); if (m) { cfg.mode = m.dataset.m; store.set('sprintCfg', cfg); setup(); return; }
        if (e.target.closest('[data-go]')) run();
      };
    }
    function makeQ() {
      const inf = rnd(SPRINT_VERBS), tense = rnd(cfg.tenses), p = rnd([0, 1, 2, 3, 5]), c = G.conjugate(inf);
      const answer = c[tense][p];
      const others = shuffle([0, 1, 2, 3, 5].filter(x => x !== p).map(x => c[tense][x]).concat(SPRINT_TENSES.filter(t => t !== tense).map(t => c[t][p])));
      const opts = [answer]; others.forEach(o => { if (opts.length < 4 && !opts.some(x => G.norm(x) === G.norm(o))) opts.push(o); });
      return { inf, tense, p, answer, opts: shuffle(opts) };
    }
    function run() {
      let score = 0, q = makeQ(), left = 60, misses = [], locked = false;
      const end = Date.now() + 60000;
      const tick = setInterval(() => { left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); const el = $('#sp-t'); if (el) el.textContent = left; if (left <= 0) finish(); }, 250);
      onCleanup(() => clearInterval(tick));
      function draw(flash) {
        if (!here('sprint')) return;
        let h = top + '<div class="row" style="justify-content:space-between;margin:6px 0 10px"><span class="chip" style="font-size:18px;padding:6px 14px">⏱ <span id="sp-t">' + left + '</span>s</span><span class="chip" style="font-size:18px;padding:6px 14px">✅ ' + score + '</span></div>';
        h += '<div class="card" style="text-align:center"><div class="word-big">' + esc(q.inf) + '</div><div class="hint">' + esc(G.VERB_EN[q.inf] || '') + '</div><p style="margin:10px 0"><span class="tense" style="background:' + G.TENSES[q.tense].color + '">' + esc(G.TENSES[q.tense].name) + '</span></p><div style="font-size:22px;font-weight:800">' + esc(G.PERSONS[q.p].es) + '</div></div>';
        if (cfg.mode === 'type') h += '<input type="text" id="sp-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Type and press Enter" style="font-size:20px;text-align:center">';
        else h += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">' + q.opts.map(o => '<button class="btn alt" style="min-height:60px;font-size:19px" data-o="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
        h += '<div id="sp-fb" style="min-height:50px;margin-top:10px">' + (flash || '') + '</div>';
        view.innerHTML = h;
        const inp = $('#sp-in'); if (inp) { inp.focus(); inp.onkeydown = e => { if (e.key === 'Enter') answer(inp.value); }; }
      }
      function answer(v) {
        if (locked || left <= 0) return;
        v = (v || '').trim().toLowerCase(); if (!v) return;
        const ok = G.norm(v) === G.norm(q.answer);
        let fb;
        if (ok) { score++; fb = '<div class="box ok">✅ ' + esc(q.answer) + (v !== q.answer ? ' <span class="hint">(accent!)</span>' : '') + '</div>'; q = makeQ(); draw(fb); }
        else {
          misses.push(q); addCard('verb', { inf: q.inf, tense: q.tense, p: q.p, answer: q.answer }, 'v:' + q.inf + q.tense + q.p);
          fb = '<div class="box bad">❌ ' + esc(q.inf) + ' → <b>' + esc(q.answer) + '</b></div>'; locked = true;
          q = makeQ(); setTimeout(() => { locked = false; draw(fb); }, 1100);
          const f = $('#sp-fb'); if (f) f.innerHTML = fb;
        }
      }
      function finish() {
        clearInterval(tick); if (!here('sprint')) return;
        const bestAll = store.get('sprintBest', {}); const prev = bestAll[key()] || 0;
        if (score > prev) { bestAll[key()] = score; store.set('sprintBest', bestAll); }
        bump('practiced'); if (score >= 5) markTask('review');
        view.innerHTML = top + '<div class="card" style="text-align:center"><div style="font-size:54px">⚡</div><h2>' + score + ' correct</h2><p>' + (score > prev ? '🏆 New best!' : 'Best: ' + prev) + '</p>' +
          (misses.length ? '<div style="text-align:left"><h3>Missed (added to 🔁 Review)</h3>' + misses.map(m => '<div class="saved-word"><span>' + esc(m.inf) + ' · ' + esc(G.TENSES[m.tense].name) + ' · ' + esc(G.PERSONS[m.p].es.split(' / ')[0]) + '</span><b>' + esc(m.answer) + '</b></div>').join('') + '</div>' : '') +
          '<div class="row" style="margin-top:12px"><button class="btn grow" data-again="1">Again</button><a class="btn alt" href="#practice">Done</a></div></div>';
      }
      view.onclick = e => {
        const o = e.target.closest('[data-o]'); if (o) answer(o.dataset.o);
        if (e.target.closest('[data-again]')) run();
      };
      draw();
    }
    setup();
  };

  /* =========================================================
     4. DICTATION
     ========================================================= */
  VIEWS.dictation = function (lenArg) {
    const top = '<div class="topbar"><button class="back" onclick="location.hash=\'practice\'">‹</button><div class="t"><b>✍️ Dictation</b><small id="dc-n"></small></div></div>';
    const pool = [];
    L.SCENES.forEach(s => s.lines.forEach(l => pool.push({ text: l.es, en: l.en, c: s.chars.find(c => c.name === l.s) || {} })));
    L.TOPICS.forEach(t => t.qs.forEach(q => q.ex.forEach(x => pool.push({ text: x, en: '', c: {} }))));
    const len = t => G.wordsOf(t).length;
    const bands = { short: [3, 7], medium: [8, 13], long: [14, 40] };
    if (!bands[lenArg]) {
      view.innerHTML = top + '<div class="box info">You\'ll hear a sentence from the scenes (in different voices). Type exactly what you hear – then see which words you caught.</div>' +
        Object.keys(bands).map(k => '<a class="card scene-card" href="#dictation/' + k + '"><div class="em">' + { short: '🟢', medium: '🟡', long: '🔵' }[k] + '</div><div class="grow"><h3>' + { short: 'Short', medium: 'Medium', long: 'Long' }[k] + ' sentences</h3><p>' + bands[k][0] + '–' + (k === 'long' ? '∞' : bands[k][1]) + ' words</p></div><div>›</div></a>').join('');
      return;
    }
    const items = shuffle(pool.filter(p => { const n = len(p.text); return n >= bands[lenArg][0] && n <= bands[lenArg][1]; })).slice(0, 10);
    let i = 0, total = 0;
    const play = (rate) => { const it = items[i]; TTS.speak(it.text, { pitch: it.c.pitch || 1, rate: (it.c.rate || 1) * rate }); };
    function draw() {
      if (i >= items.length) {
        markTask('dictation'); bump('practiced');
        view.innerHTML = top + '<div class="card" style="text-align:center"><div style="font-size:54px">👂</div><h2>Average: ' + Math.round(total / items.length) + '%</h2><p class="hint">Sentences under 80% were added to 🔁 Review.</p><a class="btn" href="#dictation/' + lenArg + '">Another round</a> <a class="btn alt" href="#practice">Done</a></div>';
        return;
      }
      view.innerHTML = top + '<div class="card"><div class="row"><button class="btn grow" data-d="play">🔊 Play</button><button class="btn alt" data-d="slow">🐢 Slow</button></div>' +
        '<textarea id="dc-in" style="margin-top:10px;min-height:90px" placeholder="Escribe lo que escuchas…" autocapitalize="sentences"></textarea><button class="btn block" data-d="check" style="margin-top:8px">Check ✓</button><div id="dc-res"></div></div>';
      $('#dc-n').textContent = (i + 1) + ' / ' + items.length;
      setTimeout(() => play(1), 300);
    }
    view.onclick = e => {
      const b = e.target.closest('[data-d]'); if (!b) return;
      const a = b.dataset.d, it = items[i];
      if (a === 'play') play(1);
      if (a === 'slow') play(0.65);
      if (a === 'check') {
        const typed = $('#dc-in').value || '';
        const cmp = G.compareSpeech(it.text, typed); total += cmp.score;
        const typedWords = G.wordsOf(typed).map(w => w.toLowerCase());
        const accentSlips = G.wordsOf(it.text).filter(w => !typedWords.includes(w.toLowerCase()) && typedWords.map(G.norm).includes(G.norm(w)));
        if (cmp.score < 80) addCard('sent', { text: it.text, en: it.en }, 's:' + it.text.slice(0, 60));
        b.remove();
        $('#dc-res').innerHTML = '<div class="box ' + (cmp.score >= 80 ? 'ok' : 'tip') + '"><div class="row"><span class="score">' + cmp.score + '%</span><span>' + (cmp.score >= 95 ? '🌟 ¡Perfecto!' : cmp.score >= 80 ? '👍 ¡Muy bien!' : 'Listen again at 🐢 speed') + '</span></div>' +
          '<div class="es" style="font-size:18px">' + tappable(it.text, { en: it.en }) + '</div>' +
          '<div style="margin-top:6px">' + cmp.words.map((w, k) => '<span class="w ' + (cmp.hit[k] ? 'hit' : 'miss') + '">' + esc(w) + '</span>').join(' ') + '</div>' +
          (accentSlips.length ? '<p class="hint">Accents to watch: ' + accentSlips.map(esc).join(', ') + '</p>' : '') + (it.en ? '<p class="hint">' + esc(it.en) + '</p>' : '') + '</div>' +
          '<button class="btn block" data-d="next" style="margin-top:8px">Next ➜</button>';
      }
      if (a === 'next') { i++; draw(); }
    };
    draw();
  };

  /* =========================================================
     5. AI-GRADED SPEAKING & WRITING TEST
     ========================================================= */
  const PROMPTS = {
    A1: { w: ['Escribe un mensaje corto a un amigo nuevo: preséntate (nombre, de dónde eres, dónde vives, qué te gusta).', 'Describe a tu familia: ¿cuántas personas son? ¿Cómo son?', 'Escribe una nota a tu vecino para invitarlo a tomar un café el sábado. Di la hora y el lugar.', 'Describe tu casa o tu departamento.'],
      s: ['Preséntate: ¿cómo te llamas, de dónde eres y qué haces?', 'Habla de tu comida favorita y de lo que comes normalmente.', 'Describe un día normal: ¿a qué hora te levantas y qué haces?', 'Habla de tu ciudad: ¿qué hay y qué te gusta?'], words: [25, 50], secs: 45 },
    A2: { w: ['Escribe un correo a un amigo contando qué hiciste el fin de semana pasado.', 'Cuéntale a una amiga cómo fueron tus últimas vacaciones: adónde fuiste, con quién y qué hiciste.', 'Escribe un mensaje a tu jefe explicando por qué no puedes ir al trabajo mañana y qué vas a hacer.', 'Describe cómo era tu vida cuando eras niño o niña.'],
      s: ['Cuenta qué hiciste ayer, de la mañana a la noche.', 'Habla de tu mejor amigo o amiga: cómo es y qué hacen juntos.', 'Describe tu trabajo o tus estudios y qué planes tienes para el futuro.', '¿Cómo celebras tu cumpleaños? Cuenta tu último cumpleaños.'], words: [50, 80], secs: 60 },
    B1: { w: ['Escribe un correo a un amigo que quiere aprender español. Dale consejos y cuéntale tu experiencia.', 'Cuenta una experiencia inolvidable: qué pasó, cómo te sentiste y qué aprendiste.', 'Escribe una reseña de una película o serie que viste: de qué trata, qué te gustó y si la recomiendas.', 'Escribe una queja a una tienda por un producto que llegó roto. Explica qué pasó y qué quieres.'],
      s: ['Cuenta una anécdota divertida o sorprendente que te pasó.', '¿Cuáles son las ventajas y desventajas de vivir en una ciudad grande? Da tu opinión.', 'Describe un lugar que te gustaría visitar y explica por qué.', 'Habla de un cambio importante en tu vida y cómo te afectó.'], words: [100, 150], secs: 75 },
    B2: { w: ['¿Deberían las empresas permitir el trabajo remoto para siempre? Escribe un texto argumentativo con tu opinión.', 'Escribe una carta al alcalde de tu ciudad proponiendo una mejora y justificándola.', 'Las redes sociales: ¿nos acercan o nos alejan? Argumenta con ejemplos.', 'Escribe un artículo para un blog sobre cómo aprender un idioma siendo adulto.'],
      s: ['¿Qué harías si pudieras cambiar una ley de tu país? Explica y defiende tu idea.', 'Compara cómo se vivía hace 30 años con cómo se vive hoy. ¿Qué ha mejorado y qué ha empeorado?', 'Da tu opinión sobre el turismo masivo: ¿beneficio o problema?', 'Describe un problema de tu comunidad y propón soluciones.'], words: [150, 200], secs: 90 },
    C1: { w: ['"La inteligencia artificial hará más mal que bien a la educación." Escribe un ensayo matizado a favor o en contra.', 'Escribe una carta formal de reclamación a una aerolínea que perdió tu equipaje, exigiendo una compensación.', 'Reflexiona sobre la relación entre el idioma y la identidad cultural en las familias inmigrantes.', 'Analiza las ventajas y los riesgos del teletrabajo para la salud mental.'],
      s: ['Si pudieras volver atrás en el tiempo, ¿qué decisión tomarías de otra manera? Reflexiona sobre las consecuencias.', '¿Hasta qué punto somos responsables del cambio climático como individuos? Argumenta con matices.', 'Explica un tema que conoces bien como si dieras una charla breve a un público no experto.', 'Debate: ¿debería ser obligatorio aprender un segundo idioma en la escuela?'], words: [200, 260], secs: 120 }
  };
  const SECTION_SCHEMA = {
    type: 'object', additionalProperties: false,
    required: ['score', 'cefr_estimate', 'task_completion', 'strengths', 'corrections', 'tip'],
    properties: {
      score: { type: 'integer', description: '0-100. 60 = just meets the target level standard.' },
      cefr_estimate: { type: 'string', enum: ['below A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] },
      task_completion: { type: 'string', description: 'One sentence in English on how well the task was completed.' },
      strengths: { type: 'array', items: { type: 'string' }, description: '1-3 short points in English.' },
      corrections: { type: 'array', description: 'Up to 5 of the most important errors.', items: { type: 'object', additionalProperties: false, required: ['original', 'corrected', 'explanation'], properties: { original: { type: 'string' }, corrected: { type: 'string' }, explanation: { type: 'string', description: 'Short, plain English rule.' } } } },
      tip: { type: 'string', description: 'One concrete next step in English.' }
    }
  };
  const GRADE_SCHEMA = { type: 'object', additionalProperties: false, required: ['writing', 'speaking'], properties: { writing: SECTION_SCHEMA, speaking: SECTION_SCHEMA } };

  VIEWS.aitest = function (lvl) {
    if (!A.LEVELS.includes(lvl)) return go('tests');
    const top = '<div class="topbar"><button class="back" data-a="quit">✕</button><div class="t"><b>🤖 ' + lvl + ' speaking & writing</b><small id="ai-step"></small></div></div>';
    if (!S.aiKey) { view.innerHTML = top + '<div class="box warn">This test is graded by the AI helper. Connect it in <a href="#settings">⚙️ Settings</a> first.</div>'; return; }
    const P = PROMPTS[lvl];
    const st = { step: 'write', wPrompt: rnd(P.w), sPrompt: rnd(P.s), writing: '', speaking: '' };
    const wc = t => G.wordsOf(t).length;
    function draw() {
      let h = top;
      if (st.step === 'write') {
        h += '<div class="card"><span class="chip">Part 1 of 2 · Writing</span><p style="font-size:18px"><b>' + esc(st.wPrompt) + '</b></p><p class="hint">Write ' + P.words[0] + '–' + P.words[1] + ' words. No translators or dictionaries – it\'s a test!</p>' +
          '<textarea id="ai-w" style="min-height:220px" autocapitalize="sentences" placeholder="Escribe aquí…">' + esc(st.writing) + '</textarea><div class="row"><span class="hint grow" id="ai-wc">' + wc(st.writing) + ' words</span></div>' +
          '<button class="btn block" data-a="towrite" style="margin-top:8px">Next: speaking ➜</button></div>';
      } else if (st.step === 'speak') {
        h += '<div class="card"><span class="chip">Part 2 of 2 · Speaking</span><p style="font-size:18px"><b>' + esc(st.sPrompt) + '</b></p><p class="hint">Speak for about ' + P.secs + ' seconds. Think for a moment first, then press the mic. If it stops when you pause, press <b>Add more</b> and keep going.</p>' +
          '<div class="row"><button class="btn green grow" data-a="rec" id="ai-rec">🎤 ' + (st.speaking ? 'Add more' : 'Start speaking') + '</button>' + (st.speaking ? '<button class="btn alt" data-a="redo">🗑 Redo</button>' : '') + '</div>' +
          '<div class="box info" id="ai-tr" style="min-height:80px;margin-top:10px">' + (st.speaking ? esc(st.speaking) : '<span class="hint">Your words will appear here as you speak.</span>') + '</div><div class="hint" id="ai-sc">' + wc(st.speaking) + ' words spoken</div>' +
          '<div class="row" style="margin-top:10px"><button class="btn alt" data-a="back">‹ Writing</button><button class="btn grow" data-a="grade" ' + (wc(st.speaking) < 5 ? 'disabled' : '') + '>Get my grade ✓</button></div></div>';
      }
      view.innerHTML = h;
      const ta = $('#ai-w'); if (ta) ta.oninput = () => { st.writing = ta.value; $('#ai-wc').textContent = wc(ta.value) + ' words'; };
      $('#ai-step').textContent = st.step === 'write' ? 'Writing' : 'Speaking';
    }
    async function gradeIt() {
      view.innerHTML = top + '<div class="card" style="text-align:center"><div style="font-size:50px">🧑‍🏫</div><h2>Grading…</h2><p class="hint">The examiner is reading your answers. This takes about 10–40 seconds.</p></div>';
      const system = 'You are an experienced, fair but strict DELE/SIELE Spanish examiner. Grade an adult learner\'s writing and speaking against the CEFR ' + lvl + ' descriptors (written production and spoken production). ' +
        'Score each part 0-100, where 60 means it clearly meets the ' + lvl + ' standard, 80+ means comfortably above it, and below 60 means not yet at ' + lvl + '. Judge: task completion, grammatical range & accuracy, vocabulary range & precision, coherence/connectors, and (for speaking) fluency and length. ' +
        'Accept Latin American Spanish as the norm (ustedes, regional vocabulary); do not penalize it. The SPEAKING part is a speech-to-text transcript: ignore punctuation, capitalization, accents and obvious transcription errors, and do not judge pronunciation. ' +
        'Off-topic, too-short, or non-Spanish answers must score low. Be specific and kind; write all feedback in plain English.';
      const user = 'LEVEL TESTED: ' + lvl + '\n\nWRITING TASK: ' + st.wPrompt + ' (target ' + P.words[0] + '–' + P.words[1] + ' words)\nLEARNER\'S WRITING (' + wc(st.writing) + ' words):\n"""' + st.writing + '"""\n\nSPEAKING TASK: ' + st.sPrompt + ' (target about ' + P.secs + ' seconds)\nLEARNER\'S SPOKEN ANSWER (transcript, ' + wc(st.speaking) + ' words):\n"""' + st.speaking + '"""';
      let g;
      try { g = await AI.ask({ system, user, schema: GRADE_SCHEMA, maxTokens: 8000, effort: 'medium' }); }
      catch (err) { if (!here('aitest')) return; view.innerHTML = top + '<div class="box bad">' + esc(err.message) + '</div><button class="btn block" data-a="retry">Try again</button>'; return; }
      if (!here('aitest')) { toast('Your speaking & writing grade is in 📝 Tests › history'); }
      const sec = (name, icon, r) => {
        const pass = r.score >= 60;
        return '<div class="card"><div class="row"><h3 class="grow">' + icon + ' ' + name + '</h3><b style="color:' + (pass ? 'var(--ok)' : 'var(--bad)') + '">' + (pass ? 'PASS ' : 'NOT YET ') + r.score + '/100</b></div>' +
          '<p class="hint">Estimated level: <b>' + esc(r.cefr_estimate) + '</b> · ' + esc(r.task_completion) + '</p>' +
          (r.strengths.length ? '<p><b>👍 Strengths</b></p><ul style="margin:0;padding-left:20px">' + r.strengths.map(s => '<li>' + esc(s) + '</li>').join('') + '</ul>' : '') +
          (r.corrections.length ? '<p><b>✏️ Corrections</b></p>' + r.corrections.map(c => '<div class="box tip"><div>❌ ' + esc(c.original) + '</div><div>✅ <b>' + esc(c.corrected) + '</b></div><div class="hint">' + esc(c.explanation) + '</div></div>').join('') : '') +
          '<div class="box info">💡 ' + esc(r.tip) + '</div></div>';
      };
      const overall = Math.round((g.writing.score + g.speaking.score) / 2), pass = g.writing.score >= 60 && g.speaking.score >= 60;
      const hist = store.get('testHistory', []);
      hist.unshift({ at: Date.now(), level: lvl, mode: 'ai', score: overall / 100, pass, ai: { w: g.writing.score, s: g.speaking.score } });
      store.set('testHistory', hist.slice(0, 200)); bump('practiced');
      if (!here('aitest')) return;
      view.innerHTML = top + '<div class="hero" style="text-align:center;background:' + (pass ? 'linear-gradient(135deg,#2b8a3e,#1098ad)' : 'linear-gradient(135deg,#495057,#364fc7)') + '"><div style="font-size:42px;font-weight:900">' + (pass ? 'PASS ✅' : 'NOT YET') + '</div><div style="font-size:20px">Writing ' + g.writing.score + ' · Speaking ' + g.speaking.score + '</div><div style="font-size:14px;opacity:.9">Pass = 60+ in both parts</div></div>' +
        sec('Writing', '✍️', g.writing) + sec('Speaking', '🗣', g.speaking) +
        '<details class="card"><summary>Your answers</summary><p><b>' + esc(st.wPrompt) + '</b></p><p style="white-space:pre-wrap">' + esc(st.writing) + '</p><p><b>' + esc(st.sPrompt) + '</b></p><p>' + esc(st.speaking) + '</p></details>' +
        '<p class="hint">AI grading is a strong estimate, not an official exam result. Each test uses a different random task.</p><a class="btn block" href="#tests" style="margin-bottom:20px">Back to tests</a>';
    }
    onCleanup(() => stopListening());
    view.onclick = async e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a;
      if (a === 'quit') { if (confirm('Leave this test? Your answers won\'t be saved.')) go('tests'); }
      if (a === 'towrite') { if (wc(st.writing) < Math.round(P.words[0] * 0.6)) return toast('Write at least ' + Math.round(P.words[0] * 0.6) + ' words first'); st.step = 'speak'; draw(); }
      if (a === 'back') { st.step = 'write'; draw(); }
      if (a === 'redo') { st.speaking = ''; draw(); }
      if (a === 'grade') gradeIt();
      if (a === 'retry') gradeIt();
      if (a === 'rec') {
        const btn = $('#ai-rec');
        if (btn.dataset.on) { stopListening(); return; }
        btn.dataset.on = '1'; btn.innerHTML = '<span class="rec-dot"></span> Listening… tap to stop'; btn.className = 'btn red grow';
        const base = st.speaking;
        const r = await listen({ continuous: true, onInterim: t => { const tr = $('#ai-tr'); if (tr) tr.textContent = (base + ' ' + t).trim(); } });
        if (!here('aitest')) return;
        if (r.text) st.speaking = (base + ' ' + r.text).trim();
        else if (r.error && r.error !== 'no-speech') toast(micError(r.error));
        draw();
      }
    };
    draw();
  };

  window.HablaPractice = { addCard, removeCard, markTask, planCard, dueCards };
})();
