/* =========================================================
   HABLA – Spanish Lab  (main app)
   No build step, no frameworks. Everything runs on the phone.
   ========================================================= */
(function () {
  'use strict';
  const G = window.Grammar, X = window.Lexicon, L = window.Lessons;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const view = $('#view');

  /* ---------------- storage ---------------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('habla.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('habla.' + k, JSON.stringify(v)); } catch (e) { toast('Storage is full'); } }
  };
  const DEFAULTS = { speed: 1, showEN: true, voice: '', recLang: 'es-MX', hideMine: false, ytcc: true, aiKey: '', aiModel: 'claude-opus-5-5', seenIntro: false };
  const S = Object.assign({}, DEFAULTS, store.get('settings', {}));
  const saveS = () => store.set('settings', S);
  const stats = Object.assign({ days: [], spoken: 0, practiced: 0, calls: 0 }, store.get('stats', {}));
  function bump(k) {
    stats[k] = (stats[k] || 0) + 1;
    const d = new Date().toISOString().slice(0, 10);
    if (!stats.days.includes(d)) stats.days.push(d);
    stats.days = stats.days.slice(-400);
    store.set('stats', stats);
  }
  function streak() {
    const set = new Set(stats.days); let n = 0; const d = new Date();
    if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1);
    while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  let toastT;
  function toast(msg, ms = 2600) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), ms);
  }

  /* =========================================================
     SPEECH: text-to-speech, speech recognition, recorder
     ========================================================= */
  const TTS = {
    voices: [],
    load() {
      if (!('speechSynthesis' in window)) return;
      this.voices = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang));
    },
    latam() { return this.voices.filter(v => !/es[-_]ES/i.test(v.lang)); },
    pick(i) {
      if (S.voice) { const v = this.voices.find(v => v.voiceURI === S.voice); if (v) return v; }
      const order = ['es-mx', 'es-us', 'es-419', 'es-co', 'es-pe', 'es-ar', 'es-cl'];
      const la = this.latam().slice().sort((a, b) => {
        const ia = order.indexOf(a.lang.replace('_', '-').toLowerCase()), ib = order.indexOf(b.lang.replace('_', '-').toLowerCase());
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
      });
      if (la.length) return la[(i || 0) % Math.min(la.length, 2)];
      return this.voices[0] || null;
    },
    speaking: false,
    stop() { if ('speechSynthesis' in window) speechSynthesis.cancel(); this.speaking = false; },
    speak(text, o = {}) {
      return new Promise(resolve => {
        if (!('speechSynthesis' in window)) { toast('This browser cannot speak. Use Chrome.'); return resolve(); }
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const v = this.pick(o.voiceIndex);
        if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'es-MX';
        u.pitch = Math.max(0.1, Math.min(2, o.pitch || 1));
        u.rate = Math.max(0.3, Math.min(2, o.rate || 1));
        // word positions for "light up" effect
        const starts = []; const re = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g; let m;
        while ((m = re.exec(text))) starts.push({ i: m.index, len: m[0].length });
        let boundary = false, timers = [], finished = false;
        const done = () => { if (finished) return; finished = true; timers.forEach(clearTimeout); clearTimeout(safety); this.speaking = false; o.onWord && o.onWord(starts.length); resolve(); };
        u.onboundary = e => {
          if (e.name && e.name !== 'word') return;
          boundary = true; timers.forEach(clearTimeout);
          let k = 0; starts.forEach((s, j) => { if (s.i <= e.charIndex) k = j; });
          o.onWord && o.onWord(k);
        };
        u.onstart = () => {
          this.speaking = true;
          let t = 0; const per = 62 / u.rate;
          starts.forEach((s, j) => { timers.push(setTimeout(() => { if (!boundary) o.onWord && o.onWord(j); }, t)); t += (s.len + 2) * per + 40 / u.rate; });
        };
        u.onend = done; u.onerror = done;
        const safety = setTimeout(done, (text.length * 110) / u.rate + 5000);
        speechSynthesis.speak(u);
      });
    }
  };
  if ('speechSynthesis' in window) {
    TTS.load();
    speechSynthesis.onvoiceschanged = () => { TTS.load(); if (location.hash.startsWith('#settings')) route(); };
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let activeRec = null;
  function listen(o = {}) {
    return new Promise(resolve => {
      if (!SR) { resolve({ text: '', error: 'unsupported' }); return; }
      TTS.stop();
      const r = new SR(); activeRec = r;
      r.lang = S.recLang || 'es-MX'; r.interimResults = true; r.maxAlternatives = 4; r.continuous = !!o.continuous;
      let finals = [], interim = '', error = null;
      r.onresult = e => {
        interim = ''; finals = [];
        for (let i = 0; i < e.results.length; i++) {
          const res = e.results[i];
          if (res.isFinal) finals.push(Array.from(res).map(a => a.transcript));
          else interim += res[0].transcript;
        }
        o.onInterim && o.onInterim(finals.map(f => f[0]).join(' ') + ' ' + interim);
      };
      r.onerror = e => { error = e.error; };
      r.onend = () => {
        activeRec = null;
        let text = finals.map(f => f[0]).join(' ').trim() || interim.trim();
        // pick the alternative that best matches the target line
        if (o.target && finals.length === 1 && finals[0].length > 1) {
          let best = text, bs = -1;
          finals[0].forEach(a => { const sc = G.compareSpeech(o.target, a).score; if (sc > bs) { bs = sc; best = a; } });
          text = best.trim();
        }
        resolve({ text, error: text ? null : error });
      };
      try { r.start(); } catch (e) { resolve({ text: '', error: 'busy' }); }
    });
  }
  function stopListening() { if (activeRec) try { activeRec.stop(); } catch (e) { } }
  function micError(err) {
    const msg = {
      unsupported: 'Speech recognition isn\'t available in this browser. Please open the app in Google Chrome.',
      'not-allowed': 'Microphone is blocked. Tap the lock icon (next to the web address) → Permissions → Microphone → Allow.',
      'service-not-allowed': 'Microphone is blocked. Tap the lock icon → Permissions → Microphone → Allow.',
      'no-speech': 'I didn\'t hear anything. Tap the mic and speak right away, close to the phone.',
      network: 'Speech recognition needs an internet connection.',
      'audio-capture': 'No microphone found or it\'s being used by another app.',
      busy: 'The mic is busy – wait a second and try again.'
    };
    return msg[err] || ('Could not hear you (' + err + '). Try again.');
  }

  const Rec = {
    mr: null, chunks: [], stream: null,
    async start() {
      TTS.stop();
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mr = new MediaRecorder(this.stream); this.chunks = [];
      this.mr.ondataavailable = e => e.data.size && this.chunks.push(e.data);
      this.mr.start();
    },
    stop() {
      return new Promise(res => {
        if (!this.mr) return res(null);
        this.mr.onstop = () => {
          const blob = new Blob(this.chunks, { type: this.mr.mimeType || 'audio/webm' });
          this.stream.getTracks().forEach(t => t.stop());
          this.mr = null; res(URL.createObjectURL(blob));
        };
        this.mr.stop();
      });
    },
    get on() { return !!this.mr; }
  };

  /* =========================================================
     BOTTOM SHEET (pop-up card) – works with the phone's Back gesture
     ========================================================= */
  let sheetOpen = false, sheetOnClose = null;
  function openSheet(html, onClose) {
    $('#sheet-body').innerHTML = html;
    if (!sheetOpen) {
      $('#sheet').hidden = false; $('#sheet-bg').hidden = false;
      history.pushState({ sheet: 1 }, '');
      sheetOpen = true;
    }
    $('#sheet').scrollTop = 0;
    sheetOnClose = onClose || null;
  }
  function closeSheet(fromPop) {
    if (!sheetOpen) return;
    sheetOpen = false;
    $('#sheet').hidden = true; $('#sheet-bg').hidden = true;
    stopListening();
    if (Rec.on) Rec.stop();
    const cb = sheetOnClose; sheetOnClose = null; cb && cb();
    if (!fromPop) history.back();
  }
  $('#sheet-bg').addEventListener('click', () => closeSheet());
  window.addEventListener('popstate', () => { if (sheetOpen) closeSheet(true); });

  /* =========================================================
     TAPPABLE SUBTITLES
     ========================================================= */
  const TAP = {}; let tapN = 0;
  function tappable(text, ctx = {}) {
    const k = 't' + (tapN++);
    TAP[k] = Object.assign({ text }, ctx);
    let i = -1;
    return G.tokenize(text).map(t => {
      if (!t.w) return esc(t.t);
      i++;
      const lw = t.t.toLowerCase();
      const isVerb = !G.NOT_VERB_FIRST.has(lw) && G.lookupForms(lw).matches.length > 0 && !X.DICT[lw];
      return '<span class="w' + (isVerb ? ' verb' : '') + '" data-k="' + k + '" data-i="' + i + '">' + esc(t.t) + '</span>';
    }).join('');
  }
  function lightWords(container, n) {
    if (!container) return;
    $$('.w', container).forEach((el, j) => el.classList.toggle('lit', j === n));
  }
  document.addEventListener('click', e => {
    const w = e.target.closest('.w');
    if (w && w.dataset.k && TAP[w.dataset.k]) { e.preventDefault(); openWord(TAP[w.dataset.k], +w.dataset.i); }
  });

  /* ---------------- word card ---------------- */
  function openWord(ctx, i, forceVerb) {
    const words = G.wordsOf(ctx.text);
    const word = words[i]; if (!word) return;
    const lw = word.toLowerCase();
    const prev = (words[i - 1] || '').toLowerCase();
    const a = G.analyzeVerb(ctx.text, i);
    const lex = X.lookup(lw);
    const sl = X.slang(lw, ctx.text);
    const notVerbFirst = G.NOT_VERB_FIRST.has(lw) && G.SUBJ[prev] === undefined;
    const showVerb = a && (forceVerb || !notVerbFirst) && !(X.DICT[lw] && !forceVerb && !(ctx.notes && ctx.notes[lw]));
    const note = ctx.notes && (ctx.notes[lw] || ctx.notes[G.norm(lw)]);
    const saved = store.get('saved', []);
    const isSaved = saved.some(s => s.w === lw);
    const isName = /^[A-ZÁÉÍÓÚÑ]/.test(word) && !lex && !a;

    let h = '<div class="row"><div class="grow"><div class="word-big">' + esc(word) + '</div></div>' +
      '<button class="round" data-act="say" data-t="' + esc(word) + '" aria-label="Hear it">🔊</button>' +
      '<button class="round" data-act="save" aria-label="Save word">' + (isSaved ? '⭐' : '☆') + '</button></div>';
    h += '<div class="hint" style="margin-bottom:6px">“' + esc(ctx.text) + '”</div>';

    if (showVerb) {
      const t = a.tense;
      h += '<div style="margin:6px 0"><b style="font-size:19px">' + esc(a.inf) + '</b> <span class="muted">– ' + esc(a.en || 'verb') + '</span></div>';
      h += '<div class="row wrap"><span class="tense" style="background:' + t.color + '">' + esc(t.name) + (a.best.neg ? ' (negative)' : '') + '</span>' +
        (a.person ? '<span class="chip">👤 ' + esc(a.person) + '</span>' : '') + '</div>';
      if (note) h += '<div class="why"><b>🎬 Why here?</b><br>' + esc(note) + '</div>';
      if (a.cmdWhy) h += '<div class="why" style="border-color:#364fc7">' + esc(a.cmdWhy) + '</div>';
      if (a.construction) h += '<div class="why" style="border-color:#1c7ed6"><b>🧩 ' + esc(a.construction.name) + '</b><br>' + esc(a.construction.why) + '</div>';
      if (a.trigger) h += '<div class="why" style="border-color:#5f3dc4"><b>Why subjunctive?</b> ' + esc(a.trigger) + '</div>';
      if (a.context && !note) h += '<div class="why" style="border-color:#2f9e44">' + esc(a.context) + '</div>';
      h += '<div class="box info"><b>' + esc(t.name) + ':</b> ' + esc(t.why) + '</div>';
      if (a.ambiguous.length) h += '<div class="box tip">👀 Heads-up: “' + esc(word) + '” can also be ' + a.ambiguous.slice(0, 2).map(m => G.TENSES[m.tense].name.toLowerCase() + (m.p >= 0 ? ' (' + G.PERSONS[m.p].es + ')' : '')).join(' or ') + '. The context decides.</div>';
      if (a.spainOnly) h += '<div class="box warn">🇪🇸 This is a <b>vosotros</b> form – Spain only. In Latin America you\'d say the <b>ustedes</b> form: “' + esc(G.conjugate(a.inf)[a.best.tense] ? G.conjugate(a.inf)[a.best.tense][5] : '') + '”.</div>';
      if (a.reflexiveHint) h += '<div class="box tip">🔁 “' + esc(prev) + ' ' + esc(word) + '” – the little word before the verb matches the person. With reflexive verbs it changes too: me llamo, te llamas, se llama, nos llamamos, se llaman.</div>';
      if (a.clitics.length && a.best.tense !== 'imperativo') h += '<div class="box tip">📎 Pronoun(s) “' + esc(a.clitics.join(' + ')) + '” are glued onto the end of the verb.</div>';
      h += '<h3 style="margin-top:14px">How it changes for each person</h3>';
      h += '<div class="scroll-x" id="tense-tabs">' + G.CHART_TENSES.map(tk => '<button class="pill' + (tk === a.best.tense || (a.best.tense === 'imperativo' && tk === 'presente' && false) ? ' on' : '') + '" data-act="chart" data-inf="' + esc(a.inf) + '" data-t="' + tk + '" data-p="' + a.best.p + '">' + esc(G.TENSES[tk].name) + '</button>').join('') +
        '<button class="pill' + (a.best.tense === 'imperativo' ? ' on' : '') + '" data-act="chart" data-inf="' + esc(a.inf) + '" data-t="imperativo" data-p="' + a.best.p + '">Commands</button></div>';
      const ct = (G.CHART_TENSES.includes(a.best.tense) || a.best.tense === 'imperativo') ? a.best.tense : 'presente';
      h += '<div id="chart">' + chartHTML(a.inf, ct, a.best.p) + '</div>';
      const c = G.conjugate(a.inf);
      h += '<p class="hint">-ing form: <b>' + esc(c.gerundio) + '</b> · past participle: <b>' + esc(c.participio) + '</b> · (“vosotros” is Spain-only, so it\'s hidden)</p>';
      if (lex) h += '<div class="box tip">This word can also be a ' + esc(X.POS[lex.pos] || lex.pos) + ': <b>' + esc(lex.en) + '</b></div>';
    } else if (lex) {
      h += '<div class="chip">' + esc(X.POS[lex.pos] || lex.pos) + '</div>';
      h += '<p style="font-size:19px;margin:8px 0"><b>' + esc(lex.en) + '</b></p>';
      if (lex.base) h += '<p class="hint">Base form: ' + esc(lex.base) + '</p>';
      if (note) h += '<div class="why"><b>🎬 In this line:</b> ' + esc(note) + '</div>';
      if (a) h += '<button class="btn alt small" data-act="asverb" data-i="' + i + '">It can also be a verb (' + esc(a.inf) + ') → show verb card</button>';
    } else if (isName) {
      h += '<p style="font-size:18px">📛 A name (person or place).</p>';
    } else {
      h += '<p>This word isn\'t in the offline dictionary yet.</p>';
      if (note) h += '<div class="why"><b>🎬 In this line:</b> ' + esc(note) + '</div>';
    }
    if (sl) h += '<div class="box ' + (sl.spain ? 'warn' : 'tip') + '"><b>' + (sl.spain ? '🇪🇸 Spain Spanish' : '🌎 Latin American slang / regional') + '</b> · ' + esc(sl.region) + '<br>' + esc(sl.note) + '</div>';
    if (ctx.en) h += '<p class="hint">Whole line: ' + esc(ctx.en) + '</p>';

    h += '<div class="row wrap" style="margin-top:12px">';
    h += '<button class="btn soft small" data-act="practice" data-i="' + i + '">🧩 Practice this sentence</button>';
    h += S.aiKey ? '<button class="btn blue small" data-act="askai" data-i="' + i + '">🤖 Ask AI helper</button>' : '';
    h += '<a class="btn alt small" target="_blank" rel="noopener" href="https://www.spanishdict.com/translate/' + encodeURIComponent(lw) + '">📖 SpanishDict</a></div>';
    if (!S.aiKey) h += '<p class="hint">Want a deeper explanation? Connect an AI helper in ⚙️ Settings.</p>';
    h += '<div id="ai-out"></div>';
    openSheet(h);
    const body = $('#sheet-body');
    body.onclick = async e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const act = b.dataset.act;
      if (act === 'say') TTS.speak(b.dataset.t, { rate: 0.85 * S.speed });
      if (act === 'save') {
        let sv = store.get('saved', []);
        if (sv.some(s => s.w === lw)) { sv = sv.filter(s => s.w !== lw); window.__hablaHooks().removeCard('w:' + lw); b.textContent = '☆'; toast('Removed'); }
        else { const card = { w: lw, text: ctx.text, en: ctx.en || '', i, mean: showVerb ? a.inf + ' – ' + (a.en || '') + ' (' + a.tense.name + (a.person ? ', ' + a.person : '') + ')' : (lex ? lex.en : '') }; sv.unshift(card); window.__hablaHooks().addCard('word', card, 'w:' + lw); b.textContent = '⭐'; toast('Saved – it will come back in 🔁 Review'); }
        store.set('saved', sv);
      }
      if (act === 'chart') {
        $$('#tense-tabs .pill').forEach(p => p.classList.toggle('on', p === b));
        $('#chart').innerHTML = chartHTML(b.dataset.inf, b.dataset.t, +b.dataset.p);
      }
      if (act === 'asverb') openWord(ctx, i, true);
      if (act === 'practice') openPractice(ctx, +b.dataset.i);
      if (act === 'askai') {
        const out = $('#ai-out'); out.innerHTML = '<div class="box info">🤖 Thinking…</div>';
        try {
          const txt = await AI.ask({
            system: 'You are a warm, clear Spanish tutor for an English-speaking adult who finished the Duolingo course and wants to truly understand Latin American Spanish grammar. Use plain English, no jargon without explaining it. Never recommend Spain-only forms (vosotros).',
            user: 'In the line "' + ctx.text + '"' + (ctx.en ? ' (English: "' + ctx.en + '")' : '') + ', explain the word "' + word + '". Give: 1) what it means here, 2) the grammar (if it is a verb: infinitive, tense, person), 3) WHY the speaker uses this form in this exact moment, 4) one new short example sentence with English. Keep it under 130 words. Mention if it is slang or regional.'
          });
          out.innerHTML = '<div class="box info" style="white-space:pre-wrap">🤖 ' + esc(txt) + '</div>';
        } catch (err) { out.innerHTML = '<div class="box bad">' + esc(err.message) + '</div>'; }
      }
    };
  }

  function chartHTML(inf, tense, p) {
    const c = G.conjugate(inf);
    if (!c) return '';
    if (tense === 'imperativo') {
      const rows = [['tú (friendly)', c.imperativo.tu, 1], ['tú – negative', c.imperativo.tuNeg, 1], ['usted (formal)', c.imperativo.usted, 2], ['nosotros (let\'s…)', c.imperativo.nosotros, 3], ['ustedes (you all)', c.imperativo.ustedes, 5]];
      return '<table class="conj">' + rows.map(r => '<tr' + (r[2] === p ? ' class="me"' : '') + '><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>';
    }
    const labels = { 0: 'yo · I', 1: 'tú · you', 2: 'él / ella / usted · he, she, you (formal)', 3: 'nosotros · we', 5: 'ellos / ustedes · they, you all' };
    return '<table class="conj">' + G.CHART_ROWS.map(r => '<tr' + (r === p ? ' class="me"' : '') + '><td>' + esc(labels[r]) + '</td><td>' + esc(c[tense][r]) + '</td></tr>').join('') + '</table>' +
      '<p class="hint" style="margin-top:6px">' + esc(G.TENSES[tense].why) + '</p>';
  }

  /* =========================================================
     PRACTICE THIS SENTENCE – mini game
     ========================================================= */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  // Build practice only from the single sentence that has the verb (fewer, clearer word blocks)
  function practiceFor(text, wi, seed) {
    const parts = text.match(/[^.!?…]+[.!?…]*\s*/g) || [text];
    let offset = 0; const opts = [];
    parts.forEach(part => {
      const n = G.wordsOf(part).length;
      const localWi = wi != null && wi >= offset && wi < offset + n ? wi - offset : undefined;
      const seen = new Set();
      for (let k = 0; k < 3; k++) {
        const p = G.makePractice(part.trim(), localWi, k);
        if (p && !seen.has(p.answer)) { seen.add(p.answer); p.preferred = localWi != null && p.wordIndex === localWi; opts.push(p); }
      }
      offset += n;
    });
    if (!opts.length) return null;
    opts.sort((a, b) => (b.preferred ? 1 : 0) - (a.preferred ? 1 : 0));
    return opts[seed % opts.length];
  }
  function openPractice(ctx, wi, seed = 0, mode) {
    const p = practiceFor(ctx.text, wi, seed);
    if (!p) {
      openSheet('<h2>🧩 Practice</h2><p>This line has no verb that changes by person (for example it\'s a command or a “gustar” sentence).</p><p>Try saying it out loud instead:</p>' +
        '<div class="card es">' + tappable(ctx.text, ctx) + '</div><button class="btn block" id="pr-say">🎤 Say it</button><div id="pr-res"></div>');
      $('#pr-say').onclick = () => sayCheck(ctx.text, $('#pr-res'));
      return;
    }
    mode = mode || 'blocks';
    const ans = G.wordsOf(p.answer);
    const tiles = shuffle(ans.concat(p.distractors.filter(d => !ans.map(x => x.toLowerCase()).includes(d))));
    let chosen = [];
    const render = () => {
      let h = '<h2 style="margin-top:4px">🧩 Practice this sentence</h2>';
      h += '<div class="card"><div class="es">' + tappable(ctx.text, ctx) + '</div>' + (ctx.en ? '<div class="en">' + esc(ctx.en) + '</div>' : '') + '</div>';
      h += '<div class="box tip"><b>Your task:</b> ' + esc(p.prompt) + '<div class="es" style="margin-top:6px;font-size:18px">' + esc(p.original).replace(new RegExp('(^|[^A-Za-zÁÉÍÓÚÑáéíóúñ])(' + p.verbWord + ')(?![A-Za-zÁÉÍÓÚÑáéíóúñ])'), '$1<b style="background:#d0bfff;border-radius:5px;padding:0 3px">$2</b>') + '</div></div>';
      h += '<div class="row" style="margin:8px 0"><button class="pill' + (mode === 'blocks' ? ' on' : '') + '" data-m="blocks">🧱 Word blocks</button><button class="pill' + (mode === 'type' ? ' on' : '') + '" data-m="type">⌨️ Type it</button></div>';
      if (mode === 'blocks') {
        h += '<div class="slots" id="slots">' + chosen.map((ti, k) => '<button class="tile in" data-out="' + k + '">' + esc(tiles[ti]) + '</button>').join('') + '</div>';
        h += '<div class="bank">' + tiles.map((t, ti) => '<button class="tile' + (chosen.includes(ti) ? ' used' : '') + '" data-in="' + ti + '">' + esc(t) + '</button>').join('') + '</div>';
      } else {
        h += '<input type="text" id="pr-type" autocomplete="off" autocapitalize="sentences" placeholder="Type the new sentence…">';
        h += '<p class="hint">Tip: accents are nice but not required here (á é í ó ú ñ — long-press a letter on the Samsung keyboard).</p>';
      }
      h += '<div class="row" style="margin-top:12px"><button class="btn grow" id="pr-check">Check ✓</button><button class="btn alt" id="pr-clear">Clear</button></div>';
      h += '<div id="pr-res"></div>';
      openSheet(h);
      const body = $('#sheet-body');
      body.onclick = e => {
        const m = e.target.closest('[data-m]'); if (m) { mode = m.dataset.m; chosen = []; render(); return; }
        const inb = e.target.closest('[data-in]'); if (inb) { chosen.push(+inb.dataset.in); render(); return; }
        const outb = e.target.closest('[data-out]'); if (outb) { chosen.splice(+outb.dataset.out, 1); render(); return; }
      };
      $('#pr-clear').onclick = () => { chosen = []; render(); };
      $('#pr-check').onclick = check;
      if (mode === 'type') { const inp = $('#pr-type'); inp.onkeydown = e => { if (e.key === 'Enter') check(); }; }
    };
    const check = () => {
      const userText = mode === 'blocks' ? chosen.map(ti => tiles[ti]).join(' ') : ($('#pr-type').value || '');
      const u = G.wordsOf(userText), t = G.wordsOf(p.answer);
      const exact = u.length === t.length && u.every((w, k) => w.toLowerCase() === t[k].toLowerCase());
      const loose = u.length === t.length && u.every((w, k) => G.norm(w) === G.norm(t[k]));
      let h;
      if (exact || loose) {
        bump('practiced');
        h = '<div class="box ok"><b>✅ ¡Muy bien!</b>' + (exact ? '' : ' (Watch the accents: <b>' + esc(p.answer) + '</b>)') + '<br>' + esc(p.rule) + '</div>';
      } else {
        h = '<div class="box bad"><b>Almost!</b> The answer is:<br><span style="font-size:18px"><b>' + esc(p.answer) + '</b></span><br>' + esc(p.rule) + '</div>';
      }
      h += '<div class="row wrap"><button class="btn alt small" id="pr-hear">🔊 Hear it</button><button class="btn alt small" id="pr-say">🎤 Say it</button><button class="btn small" id="pr-next">Try another ➜</button></div><div id="pr-say-res"></div>';
      $('#pr-res').innerHTML = h;
      $('#pr-hear').onclick = () => TTS.speak(p.answer, { rate: 0.9 * S.speed });
      $('#pr-say').onclick = () => sayCheck(p.answer, $('#pr-say-res'));
      $('#pr-next').onclick = () => openPractice(ctx, undefined, seed + 1, mode);
      $('#pr-res').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
    render();
  }

  /* say a sentence and get a score */
  async function sayCheck(target, out, onDone) {
    out.innerHTML = '<div class="box info"><span class="rec-dot"></span> Listening… speak now</div>';
    const r = await listen({ target, onInterim: t => { out.innerHTML = '<div class="box info"><span class="rec-dot"></span> ' + esc(t) + '</div>'; } });
    if (!r.text) { out.innerHTML = '<div class="box bad">' + esc(micError(r.error || 'no-speech')) + '</div>'; return null; }
    bump('spoken');
    const c = G.compareSpeech(target, r.text);
    const msg = c.score >= 90 ? '🌟 ¡Excelente!' : c.score >= 70 ? '👍 ¡Muy bien!' : c.score >= 45 ? '🙂 Good try – listen again and repeat.' : '💪 Keep going – try it slower.';
    out.innerHTML = '<div class="box ' + (c.score >= 70 ? 'ok' : 'tip') + '"><div class="row"><span class="score">' + c.score + '%</span><b>' + msg + '</b></div>' +
      '<div class="es" style="font-size:17px">' + c.words.map((w, k) => '<span class="w ' + (c.hit[k] ? 'hit' : 'miss') + '">' + esc(w) + '</span>').join(' ') + '</div>' +
      '<div class="hint">I heard: “' + esc(r.text) + '”</div></div>';
    onDone && onDone(c);
    return c;
  }

  /* =========================================================
     AI HELPER (optional – uses your own Claude API key)
     ========================================================= */
  const AI = {
    mod: null,
    async ask({ system, user, messages, maxTokens, schema, effort }) {
      if (!S.aiKey) throw new Error('No AI helper connected. Add your API key in ⚙️ Settings.');
      if (!navigator.onLine) throw new Error('You\'re offline – the AI helper needs internet.');
      if (!this.mod) {
        try { this.mod = await import('./ai.js'); } catch (e) { throw new Error('Could not load the AI helper (are you online?).'); }
      }
      return this.mod.ask({ apiKey: S.aiKey, model: S.aiModel, system, messages: messages || [{ role: 'user', content: user }], maxTokens, schema, effort });
    }
  };

  /* =========================================================
     ROUTER
     ========================================================= */
  let cleanupFns = [];
  function onCleanup(fn) { cleanupFns.push(fn); }
  function route() {
    cleanupFns.forEach(f => { try { f(); } catch (e) { } }); cleanupFns = [];
    TTS.stop(); stopListening();
    if (sheetOpen) { sheetOpen = false; $('#sheet').hidden = true; $('#sheet-bg').hidden = true; }
    document.body.classList.remove('fullscreen');
    const parts = (location.hash.slice(1) || 'home').split('/').map(decodeURIComponent);
    const name = parts[0];
    const fn = VIEWS[name] || VIEWS.home;
    $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === ({ scene: 'home', video: 'videos', help: 'settings', test: 'tests', aitest: 'tests', verbs: 'practice', review: 'practice', shadow: 'practice', sprint: 'practice', dictation: 'practice' }[name] || name)));
    view.innerHTML = '';
    fn.apply(null, parts.slice(1));
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  const go = h => { location.hash = h; };

  /* =========================================================
     VIEWS
     ========================================================= */
  const VIEWS = {};

  /* ---------------- HOME ---------------- */
  VIEWS.home = function () {
    const cats = [['telenovelas', '🌹 Telenovela scenes'], ['sitcoms', '📺 Sitcom scenes'], ['life', '🏙️ Everyday life'], ['kids', '🧸 Storybooks']];
    let h = '<div class="hero"><h1>¡Hola! 👋</h1><div>Ready to practice your Spanish today?</div>' +
      '<div class="stats"><div><b>🔥 ' + streak() + '</b>day streak</div><div><b>🎤 ' + stats.spoken + '</b>lines spoken</div><div><b>🧩 ' + stats.practiced + '</b>practices</div></div></div>';
    h += '<div class="quick"><a href="#call"><span>📞</span>Video call</a><a href="#practice"><span>🏋️</span>Practice</a><a href="#tests"><span>📝</span>Level test</a></div>';
    h += window.HablaPractice ? window.HablaPractice.planCard() : '';
    if ('speechSynthesis' in window && TTS.voices.length === 0) h += '<div class="box warn" id="novoice">🔈 No Spanish voice found yet on this phone. The scenes will still show, but can\'t speak. <a href="#help">How to fix (1 minute)</a></div>';
    if (!S.seenIntro) h += '<div class="card"><h3>👋 Start here</h3><div class="step"><b class="n">1</b><div>Open a scene below and press <b>▶</b>. The words light up as each character talks.</div></div><div class="step"><b class="n">2</b><div><b>Tap any word</b> to see its meaning. Verbs (underlined in blue) show the tense, why it\'s used, and a chart.</div></div><div class="step"><b class="n">3</b><div>In a scene, tap <b>🎭 Play as: María</b> – her voice goes quiet and YOU say her lines!</div></div><button class="btn small" id="intro-ok">Got it</button></div>';
    cats.forEach(([c, title]) => {
      if (!L.SCENES.some(s => s.cat === c)) return;
      h += '<h2>' + title + '</h2>';
      L.SCENES.filter(s => s.cat === c).forEach(s => {
        h += '<a class="card scene-card" href="#scene/' + s.id + '"><div class="em">' + s.emoji + '</div><div class="grow"><h3>' + esc(s.title) + '</h3><p>' + esc(s.show) + ' · ' + esc(s.level) + '</p><p>🎯 ' + esc(s.focus) + '</p></div><div>›</div></a>';
      });
    });
    h += '<p class="hint" style="margin-top:18px">Practice scenes are original dialogues written for learning, inspired by the shows\' characters and situations – not official scripts. Watch the real episodes in 📺 Videos.</p>';
    view.innerHTML = h;
    const ok = $('#intro-ok'); if (ok) ok.onclick = () => { S.seenIntro = true; saveS(); ok.parentElement.remove(); };
  };

  /* ---------------- SCENE PLAYER ---------------- */
  VIEWS.scene = function (id) {
    const sc = L.SCENES.find(s => s.id === id);
    if (!sc) return go('home');
    const st = { idx: -1, playing: false, token: 0, role: null, showEN: S.showEN, turnResolve: null, revealed: {} };
    const charOf = name => sc.chars.find(c => c.name === name) || sc.chars[0];
    const charIdx = name => Math.max(0, sc.chars.findIndex(c => c.name === name));
    const ctxOf = (ln) => ({ notes: ln.n, en: ln.en, scene: sc.id });

    function lineHTML(ln, k) {
      const c = charOf(ln.s); const mine = st.role === ln.s;
      const hide = mine && S.hideMine && !st.revealed[k];
      return '<div class="line' + (mine ? ' mine' : '') + (k === st.idx ? ' now' : '') + '" id="ln' + k + '">' +
        '<div class="av" style="background:' + c.color + '22">' + c.emoji + '</div><div class="grow">' +
        '<div class="who" style="color:' + c.color + '">' + esc(ln.s) + (mine ? ' · 🎭 YOU' : '') + '</div>' +
        '<div class="es' + (hide ? ' hidden-line' : '') + '" data-reveal="' + k + '">' + tappable(ln.es, ctxOf(ln)) + '</div>' +
        (st.showEN ? '<div class="en">' + esc(ln.en) + '</div>' : '') +
        '<div class="line-actions"><button data-a="play" data-k="' + k + '">🔊</button><button data-a="slow" data-k="' + k + '">🐢 Slow</button>' +
        '<button data-a="say" data-k="' + k + '">🎤 Say it</button><button class="prac" data-a="prac" data-k="' + k + '">🧩 Practice</button></div>' +
        '<div class="turn-slot" id="turn' + k + '"></div><div id="say' + k + '"></div></div></div>';
    }
    function render() {
      let h = '<div class="topbar"><button class="back" onclick="history.length>1?history.back():location.hash=\'home\'">‹</button><div class="t"><b>' + sc.emoji + ' ' + esc(sc.title) + '</b><small>' + esc(sc.show) + ' · 🎯 ' + esc(sc.focus) + '</small></div></div>';
      h += '<p class="hint">' + esc(sc.desc) + '</p>';
      h += '<div class="scroll-x" style="margin:8px 0"><span class="pill" style="border:0;background:none;padding-left:0">🎭 Play as:</span>' +
        '<button class="pill' + (!st.role ? ' on' : '') + '" data-role="">Just listen</button>' +
        sc.chars.map(c => '<button class="pill' + (st.role === c.name ? ' on' : '') + '" data-role="' + esc(c.name) + '">' + c.emoji + ' ' + esc(c.name) + '</button>').join('') + '</div>';
      if (st.role) h += '<div class="box tip">🎭 You are <b>' + esc(st.role) + '</b>. Their voice is muted – when it\'s your line, say it out loud! <label style="display:block;margin-top:4px"><input type="checkbox" id="hide-mine"' + (S.hideMine ? ' checked' : '') + '> Challenge: hide my lines (tap to peek)</label></div>';
      h += '<div id="lines">' + sc.lines.map(lineHTML).join('') + '</div>';
      h += '<div class="player-bar"><div class="main"><button class="round" data-a="prev">⏮</button><button class="round big" data-a="toggle" id="pp">' + (st.playing ? '⏸' : '▶') + '</button><button class="round" data-a="next">⏭</button></div>' +
        '<div class="speed">' + [0.5, 0.75, 1, 1.25].map(s => '<button class="pill' + (S.speed === s ? ' on' : '') + '" data-speed="' + s + '">' + s + 'x</button>').join('') +
        '<button class="pill' + (st.showEN ? ' on' : '') + '" data-a="en">EN</button></div></div>';
      view.innerHTML = h;
      if (st.idx >= 0 && st.role === (sc.lines[st.idx] || {}).s && st.turnResolve) showTurn(st.idx);
    }
    function setNow(k) {
      st.idx = k;
      $$('.line', view).forEach(el => el.classList.remove('now'));
      const el = $('#ln' + k);
      if (el) { el.classList.add('now'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
    function setPlaying(p) { st.playing = p; const b = $('#pp'); if (b) b.textContent = p ? '⏸' : '▶'; }
    async function speakLine(k, mul = 1) {
      const ln = sc.lines[k], c = charOf(ln.s);
      const esEl = $('#ln' + k + ' .es');
      await TTS.speak(ln.es, { pitch: c.pitch, rate: c.rate * S.speed * mul, voiceIndex: charIdx(ln.s), onWord: n => lightWords(esEl, n) });
      lightWords(esEl, -1);
    }
    function showTurn(k) {
      const ln = sc.lines[k]; const slot = $('#turn' + k); if (!slot) return;
      slot.innerHTML = '<div class="turn"><b>🎭 Your line!</b> Say it out loud, then continue.' +
        '<div class="row wrap" style="margin-top:8px"><button class="btn green grow" data-t="say">🎤 Say it</button><button class="btn alt" data-t="rec">⏺ Record</button></div>' +
        '<div class="row wrap" style="margin-top:8px"><button class="btn alt small" data-t="hear">🔊 Hear it</button><button class="btn alt small" data-t="skip">Skip</button><button class="btn small grow" data-t="cont">Continue ➜</button></div>' +
        '<div class="t-out"></div><div class="t-audio"></div></div>';
      setTimeout(() => { const t = $('.turn', slot); t && t.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, 400);
      slot.onclick = async e => {
        const b = e.target.closest('[data-t]'); if (!b) return;
        const out = $('.t-out', slot);
        if (b.dataset.t === 'say') {
          await sayCheck(ln.es, out, () => { st.revealed[k] = true; const es = $('#ln' + k + ' .es'); es && es.classList.remove('hidden-line'); });
        }
        if (b.dataset.t === 'rec') {
          if (!Rec.on) {
            try { await Rec.start(); b.innerHTML = '<span class="rec-dot"></span> Stop'; } catch (err) { out.innerHTML = '<div class="box bad">' + esc(micError('not-allowed')) + '</div>'; }
          } else {
            const url = await Rec.stop(); b.textContent = '⏺ Record';
            $('.t-audio', slot).innerHTML = '<p class="hint">Your recording – compare it with the original:</p><audio controls src="' + url + '" style="width:100%"></audio>';
            bump('spoken');
          }
        }
        if (b.dataset.t === 'hear') speakLine(k);
        if (b.dataset.t === 'cont' || b.dataset.t === 'skip') { slot.innerHTML = ''; const r = st.turnResolve; st.turnResolve = null; r && r(); }
      };
    }
    async function playFrom(k) {
      const my = ++st.token; setPlaying(true);
      for (let i = k; i < sc.lines.length; i++) {
        if (my !== st.token) return;
        setNow(i);
        if (st.role && sc.lines[i].s === st.role) {
          await new Promise(res => { st.turnResolve = res; showTurn(i); });
        } else {
          await speakLine(i);
        }
        if (my !== st.token) return;
        await sleep(350);
      }
      if (my === st.token) { setPlaying(false); st.idx = -1; window.__hablaHooks().markTask('listen'); { const sd = store.get('scenesDone', {}); sd[sc.id] = Date.now(); store.set('scenesDone', sd); } toast(st.role ? '🎉 Scene complete! Great speaking practice.' : '🎉 Done! Now try 🎭 Play as a character.'); bump('spoken'); }
    }
    function stop() { st.token++; TTS.stop(); setPlaying(false); if (st.turnResolve) { const t = $('#turn' + st.idx); t && (t.innerHTML = ''); st.turnResolve = null; } }
    onCleanup(stop);

    view.onclick = async e => {
      const r = e.target.closest('[data-role]');
      if (r) { stop(); st.role = r.dataset.role || null; st.revealed = {}; render(); return; }
      const sp = e.target.closest('[data-speed]');
      if (sp) { S.speed = +sp.dataset.speed; saveS(); $$('[data-speed]', view).forEach(x => x.classList.toggle('on', x === sp)); toast('Speed ' + S.speed + 'x'); return; }
      const rv = e.target.closest('.hidden-line');
      if (rv && !e.target.closest('.w')) { rv.classList.remove('hidden-line'); st.revealed[rv.dataset.reveal] = true; return; }
      const b = e.target.closest('[data-a]'); if (!b) return;
      const k = +b.dataset.k; const a = b.dataset.a;
      if (a === 'toggle') { if (st.playing) stop(); else playFrom(st.idx >= 0 ? st.idx : 0); }
      if (a === 'prev') { const to = Math.max(0, (st.idx >= 0 ? st.idx : 0) - 1); stop(); playFrom(to); }
      if (a === 'next') { const to = Math.min(sc.lines.length - 1, st.idx + 1); stop(); playFrom(to); }
      if (a === 'en') { st.showEN = !st.showEN; S.showEN = st.showEN; saveS(); const keep = st.idx; render(); if (keep >= 0) setNow(keep); }
      if (a === 'play') { stop(); setNow(k); await speakLine(k); }
      if (a === 'slow') { stop(); setNow(k); await speakLine(k, 0.6); }
      if (a === 'say') { stop(); sayCheck(sc.lines[k].es, $('#say' + k)); }
      if (a === 'prac') { stop(); openPractice(Object.assign({ text: sc.lines[k].es }, ctxOf(sc.lines[k]))); }
    };
    view.onchange = e => { if (e.target.id === 'hide-mine') { S.hideMine = e.target.checked; saveS(); render(); } };
    render();
  };

  /* ---------------- VIDEOS LIBRARY ---------------- */
  function ytId(s) {
    if (!s) return null; s = s.trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/|v\/))([\w-]{11})/);
    return m ? m[1] : null;
  }
  function ytStart(s) { const m = (s || '').match(/[?&]t=(\d+)/); return m ? +m[1] : 0; }
  function savedCards() { return store.get('cards', {}); }
  function myVideos() { return store.get('myvideos', []); }
  function addMyVideo(id, title) {
    let v = myVideos().filter(x => x.id !== id); v.unshift({ id, title: title || 'My video', at: Date.now() }); store.set('myvideos', v.slice(0, 50));
  }

  VIEWS.videos = function () {
    const cards = savedCards();
    let h = '<h1>📺 Videos</h1><p class="hint">Watch with Spanish subtitles, tap words, slow it down, and roleplay.</p>';
    h += '<div class="card"><b>Paste any YouTube link</b><div class="paste-bar" style="margin-top:8px"><input type="url" id="yt-in" placeholder="https://youtu.be/…" inputmode="url"><button class="btn" id="yt-go">▶</button></div>' +
      '<div class="row wrap" style="margin-top:8px"><button class="btn alt small" id="yt-paste">📋 Paste from clipboard</button><a class="btn alt small" href="https://m.youtube.com/results?search_query=' + encodeURIComponent('telenovela capítulo completo') + '" target="_blank" rel="noopener">🔎 Search YouTube</a></div>' +
      '<p class="hint">Shortcut: in the YouTube app tap <b>Share → Habla</b> (works after you install this app to your home screen).</p></div>';
    const mine = myVideos();
    if (mine.length) {
      h += '<h2>⭐ My videos</h2>' + mine.map(v => '<a class="card vid-card" style="text-decoration:none;color:inherit" href="#video/id/' + v.id + '"><div class="thumb" style="background-image:url(https://i.ytimg.com/vi/' + v.id + '/mqdefault.jpg)"></div><div class="grow"><h3>' + esc(v.title) + '</h3><p class="hint">' + (store.get('tr.' + v.id) ? '✅ tappable subtitles' : 'YouTube captions') + '</p></div><button class="round" data-delvid="' + v.id + '" aria-label="Remove video" title="Remove">🗑</button></a>').join('');
    }
    L.VIDEO_CATS.forEach(cat => {
      h += '<h2>' + cat.emoji + ' ' + esc(cat.name) + '</h2>';
      L.VIDEOS.forEach((v, i) => {
        if (v.cat !== cat.id) return;
        const id = v.id || cards[i];
        h += '<a class="card vid-card" style="text-decoration:none;color:inherit" href="#video/c/' + i + '"><div class="thumb"' + (id ? ' style="background-image:url(https://i.ytimg.com/vi/' + id + '/mqdefault.jpg)"' : '') + '>' + (id ? '' : '🔎') + '</div><div class="grow"><h3>' + esc(v.title) + '</h3><p class="hint">' + esc(v.note) + '</p>' + (v.scene ? '<span class="chip">🎬 practice scene inside</span>' : '') + '</div></a>';
      });
    });
    view.innerHTML = h;
    view.onclick = e => {
      const d = e.target.closest('[data-delvid]'); if (!d) return;
      e.preventDefault(); e.stopPropagation();
      const v = myVideos().find(x => x.id === d.dataset.delvid);
      if (!confirm('Remove “' + (v ? v.title : 'this video') + '” from My videos?')) return;
      store.set('myvideos', myVideos().filter(x => x.id !== d.dataset.delvid));
      localStorage.removeItem('habla.tr.' + d.dataset.delvid);
      toast('🗑 Video removed'); route();
    };
    const open = () => {
      const raw = $('#yt-in').value; const id = ytId(raw);
      if (!id) return toast('That doesn\'t look like a YouTube link');
      addMyVideo(id, 'Video ' + id); go('video/id/' + id + (ytStart(raw) ? '/' + ytStart(raw) : ''));
    };
    $('#yt-go').onclick = open;
    $('#yt-in').onkeydown = e => { if (e.key === 'Enter') open(); };
    $('#yt-paste').onclick = async () => {
      try { const t = await navigator.clipboard.readText(); $('#yt-in').value = t; if (ytId(t)) open(); else toast('No YouTube link in your clipboard'); }
      catch (e) { toast('Long-press the box and choose Paste'); $('#yt-in').focus(); }
    };
  };

  /* ---------------- VIDEO PLAYER ---------------- */
  let ytReady = null;
  function loadYT() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (ytReady) return ytReady;
    ytReady = new Promise((res, rej) => {
      window.onYouTubeIframeAPIReady = () => res();
      const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api';
      s.onerror = () => { ytReady = null; rej(new Error('offline')); };
      document.head.appendChild(s);
      setTimeout(() => { if (!(window.YT && window.YT.Player)) { ytReady = null; rej(new Error('timeout')); } }, 15000);
    });
    return ytReady;
  }

  function parseTime(s) {
    const p = s.trim().replace(',', '.').split(':').map(Number);
    return p.reduce((a, b) => a * 60 + b, 0);
  }
  function splitSpeaker(text) {
    const m = text.match(/^\s*(?:-\s*)?([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ. ]{0,24}):\s*(.+)$/);
    return m ? { speaker: m[1].trim(), text: m[2].trim() } : { speaker: '', text: text.trim() };
  }
  function parseTranscript(txt) {
    txt = (txt || '').replace(/\r/g, '').replace(/^﻿/, '').trim();
    const cues = [];
    if (/-->/.test(txt)) {
      txt.split(/\n\s*\n/).forEach(block => {
        const lines = block.split('\n'); const ti = lines.findIndex(l => l.includes('-->'));
        if (ti < 0) return;
        const [a, b] = lines[ti].split('-->');
        const text = lines.slice(ti + 1).join(' ').replace(/<[^>]+>/g, '').replace(/\{[^}]+\}/g, '').trim();
        if (text) cues.push(Object.assign({ start: parseTime(a), end: parseTime(b.trim().split(' ')[0]) }, splitSpeaker(text)));
      });
      // auto-generated YouTube VTT repeats lines – drop exact duplicates in a row
      return { cues: cues.filter((c, i) => !i || c.text !== cues[i - 1].text) };
    }
    const timeRe = /^\s*\(?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\)?\s*(.*)$/;
    const lines = txt.split('\n').map(l => l.trim()).filter(Boolean);
    if (lines.some(l => timeRe.test(l))) {
      let cur = null;
      lines.forEach(l => {
        const m = l.match(timeRe);
        if (m && /^\d/.test(l.replace('(', ''))) {
          if (cur && cur.text) cues.push(cur);
          cur = { start: parseTime(m[1]), text: m[2] || '' };
        } else if (cur) cur.text = (cur.text + ' ' + l).trim();
      });
      if (cur && cur.text) cues.push(cur);
      cues.forEach((c, i) => { c.end = cues[i + 1] ? cues[i + 1].start : c.start + 5; Object.assign(c, splitSpeaker(c.text)); });
      return { cues };
    }
    return { plain: lines.map(splitSpeaker) };
  }

  VIEWS.video = function (kind, arg, startArg) {
    let card = null, id = null;
    if (kind === 'c') { card = L.VIDEOS[+arg]; if (!card) return go('videos'); id = card.id || savedCards()[+arg] || null; }
    else id = ytId(arg);
    const title = card ? card.title : ((myVideos().find(v => v.id === id) || {}).title || 'YouTube video');
    const scene = card && card.scene ? L.SCENES.find(s => s.id === card.scene) : null;
    let h = '<div class="topbar"><button class="back" onclick="location.hash=\'videos\'">‹</button><div class="t"><b>' + esc(title) + '</b><small>' + esc(card ? card.note : 'Your video') + '</small></div></div>';

    if (!id) {
      h += '<div class="card"><h3>Let\'s find this one on YouTube</h3>' +
        '<div class="step"><b class="n">1</b><div>Tap <b>Find on YouTube</b>. Pick an episode you like.</div></div>' +
        '<div class="step"><b class="n">2</b><div>Under the video, tap <b>Share → Copy link</b>.</div></div>' +
        '<div class="step"><b class="n">3</b><div>Come back here and tap <b>Paste link</b>. I\'ll remember it for this card.</div></div>' +
        '<a class="btn block" style="margin-top:8px;text-decoration:none" target="_blank" rel="noopener" href="https://m.youtube.com/results?search_query=' + encodeURIComponent(card.q) + '">🔎 Find on YouTube</a>' +
        '<div class="paste-bar" style="margin-top:10px"><input type="url" id="card-in" placeholder="Paste the link here"><button class="btn" id="card-go">✓</button></div>' +
        '<button class="btn alt small" id="card-paste" style="margin-top:8px">📋 Paste link</button></div>';
      if (scene) h += '<a class="card scene-card" href="#scene/' + scene.id + '"><div class="em">🎬</div><div class="grow"><h3>Practice scene ready now: ' + esc(scene.title) + '</h3><p>Tappable words, speed control & roleplay – works right away.</p></div><div>›</div></a>';
      view.innerHTML = h;
      const save = raw => {
        const vid = ytId(raw); if (!vid) return toast('That doesn\'t look like a YouTube link');
        const c = savedCards(); c[+arg] = vid; store.set('cards', c); route();
      };
      $('#card-go').onclick = () => save($('#card-in').value);
      $('#card-paste').onclick = async () => { try { save(await navigator.clipboard.readText()); } catch (e) { toast('Long-press the box and choose Paste'); $('#card-in').focus(); } };
      return;
    }

    const trKey = 'tr.' + id;
    const st = { cues: (store.get(trKey) || {}).cues || [], cur: -1, role: null, roleMode: 'mute', loop: false, paused4me: -1, player: null, timer: null, syncing: null, showEN: false };
    h += '<div class="yt-wrap"><div id="yt"></div></div>';
    h += '<div class="speed" style="margin-top:10px">' + [0.5, 0.75, 1, 1.25].map(s => '<button class="pill' + (S.speed === s ? ' on' : '') + '" data-speed="' + s + '">' + s + 'x</button>').join('') + '</div>';
    h += '<div class="row wrap" style="margin-top:8px;justify-content:center"><button class="pill" data-v="back5">⏪ 5s</button><button class="pill" data-v="pp">▶ Play / ⏸</button><button class="pill" data-v="fwd5">5s ⏩</button>' +
      '<button class="pill' + (S.ytcc ? ' on' : '') + '" data-v="cc">CC</button><button class="pill" data-v="loop">🔁 Line</button></div>';
    h += '<div id="subs"></div>';
    if (scene) h += '<a class="card scene-card" href="#scene/' + scene.id + '"><div class="em">🎬</div><div class="grow"><h3>Practice scene: ' + esc(scene.title) + '</h3><p>Built-in voiced scene with tappable words and roleplay.</p></div><div>›</div></a>';
    if (card) h += '<p class="hint">Wrong video? <a href="#" id="forget">Choose a different one</a></p>';
    view.innerHTML = h;

    const forget = $('#forget');
    if (forget) forget.onclick = e => { e.preventDefault(); const c = savedCards(); delete c[+arg]; store.set('cards', c); route(); };

    function subsHTML() {
      if (st.syncing) return syncHTML();
      if (!st.cues.length) {
        return '<div class="card"><h3>📝 Tappable subtitles</h3><p class="hint">' + (S.ytcc ? 'YouTube\'s own Spanish captions show on the video (if the video has them). ' : '') +
          'To get subtitles you can <b>tap</b>, add the video\'s transcript once:</p>' +
          '<button class="btn block" data-v="addtr">➕ Add subtitles (paste or upload)</button><p class="hint" style="margin-top:8px"><a href="#help">How do I get a transcript?</a></p></div>';
      }
      const speakers = Array.from(new Set(st.cues.map(c => c.speaker).filter(Boolean)));
      let s = '<div class="sub-now" id="sub-now"><div class="hint" style="color:#adb5bd">Press play – subtitles appear here. Tap any word.</div></div>';
      s += '<div class="row wrap" style="margin-top:8px"><button class="btn soft small" data-v="prac">🧩 Practice this line</button><button class="btn alt small" data-v="say">🎤 Say it</button><button class="btn alt small" data-v="replay">↩️ Replay line</button></div><div id="v-say"></div>';
      if (speakers.length) {
        s += '<div class="card"><b>🎭 Roleplay</b> – pick a character. ' +
          '<div class="scroll-x" style="margin-top:8px"><button class="pill' + (!st.role ? ' on' : '') + '" data-rp="">Off</button>' + speakers.map(sp => '<button class="pill' + (st.role === sp ? ' on' : '') + '" data-rp="' + esc(sp) + '">' + esc(sp) + '</button>').join('') + '</div>' +
          (st.role ? '<div class="row" style="margin-top:8px"><button class="pill' + (st.roleMode === 'mute' ? ' on' : '') + '" data-rm="mute">🔇 Mute their voice</button><button class="pill' + (st.roleMode === 'pause' ? ' on' : '') + '" data-rm="pause">⏸ Pause for me</button></div>' : '') + '</div>';
      } else {
        s += '<p class="hint">🎭 Roleplay needs speaker names in the transcript, like “María: Hola”. <a href="#" data-v="addtr">Edit subtitles</a></p>';
      }
      s += '<h2>Transcript <button class="btn alt small" data-v="addtr" style="float:right">✏️ Edit</button></h2><div class="card" style="max-height:45vh;overflow:auto" id="cue-list">' +
        st.cues.map((c, i) => '<div class="cue" data-cue="' + i + '" id="cue' + i + '"><span class="ts">' + fmt(c.start) + '</span><span>' + (c.speaker ? '<b>' + esc(c.speaker) + ':</b> ' : '') + esc(c.text) + '</span></div>').join('') + '</div>';
      return s;
    }
    function fmt(t) { t = Math.floor(t); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
    function renderSubs() { $('#subs').innerHTML = subsHTML(); st.cur = -1; }

    function syncHTML() {
      const s = st.syncing; const k = s.times.length;
      if (k >= s.lines.length) return '<div class="card"><h3>✅ All lines timed!</h3><button class="btn block" data-v="syncsave">Save subtitles</button></div>';
      return '<div class="card"><h3>⏱ Tap-to-time</h3><p class="hint">Play the video. Each time someone starts saying the line below, tap the big button.</p>' +
        '<div class="sub-now"><div class="who">' + esc(s.lines[k].speaker || '') + '</div><div class="es">' + esc(s.lines[k].text) + '</div></div>' +
        '<button class="btn block green" style="margin-top:10px;min-height:64px;font-size:20px" data-v="synctap">⏱ Line starts NOW (' + (k + 1) + '/' + s.lines.length + ')</button>' +
        '<div class="row" style="margin-top:8px"><button class="btn alt small" data-v="syncundo">↩️ Undo</button><button class="btn alt small" data-v="syncsave">Save what I have</button></div></div>';
    }

    function openTranscriptEditor() {
      const cur = st.cues.map(c => fmt(c.start) + '\n' + (c.speaker ? c.speaker + ': ' : '') + c.text).join('\n');
      openSheet('<h2>📝 Add subtitles</h2><p class="hint">Paste a transcript below. These formats work:</p>' +
        '<ul class="hint" style="padding-left:18px;margin:4px 0"><li>YouTube transcript (time on one line, words on the next)</li><li>.srt or .vtt subtitle files</li><li>Plain lines with no times – then you tap along to time them</li><li>Add names for roleplay: <b>María: ¿Qué haces aquí?</b></li></ul>' +
        '<textarea id="tr-text" placeholder="0:01\nMaría: Hola, ¿cómo estás?\n0:04\nLuis Fernando: Muy bien…">' + esc(cur) + '</textarea>' +
        '<div class="row wrap" style="margin-top:8px"><label class="btn alt small">📁 Upload file<input type="file" id="tr-file" accept=".srt,.vtt,.txt,text/plain" hidden></label><button class="btn alt small" id="tr-paste">📋 Paste</button>' +
        (st.cues.length ? '<button class="btn alt small" id="tr-del">🗑 Remove</button>' : '') + '</div>' +
        '<button class="btn block" id="tr-save" style="margin-top:12px">Save</button>');
      $('#tr-file').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { $('#tr-text').value = r.result; }; r.readAsText(f); };
      $('#tr-paste').onclick = async () => { try { $('#tr-text').value = await navigator.clipboard.readText(); } catch (e) { toast('Long-press the box and choose Paste'); } };
      const del = $('#tr-del'); if (del) del.onclick = () => { localStorage.removeItem('habla.' + trKey); st.cues = []; closeSheet(); renderSubs(); };
      $('#tr-save').onclick = () => {
        const p = parseTranscript($('#tr-text').value);
        if (p.cues && p.cues.length) { st.cues = p.cues; store.set(trKey, { cues: p.cues }); addMyVideo(id, title); closeSheet(); renderSubs(); toast('✅ ' + p.cues.length + ' subtitle lines saved'); }
        else if (p.plain && p.plain.length) { st.syncing = { lines: p.plain, times: [] }; closeSheet(); renderSubs(); toast('No times found – let\'s tap along to time them'); }
        else toast('Nothing to save yet');
      };
    }

    const P = () => st.player;
    function tick() {
      const p = P(); if (!p || !p.getCurrentTime || !st.cues.length || st.syncing) return;
      const t = p.getCurrentTime();
      let i = st.cues.findIndex(c => t >= c.start && t < c.end);
      // loop current line
      if (st.loop && st.cur >= 0 && (i !== st.cur) && t >= st.cues[st.cur].end && t < st.cues[st.cur].end + 1.5) { p.seekTo(st.cues[st.cur].start, true); return; }
      if (i !== st.cur && i >= 0) {
        st.cur = i; const c = st.cues[i];
        const box = $('#sub-now');
        if (box) box.innerHTML = (c.speaker ? '<div class="who">' + esc(c.speaker) + (st.role === c.speaker ? ' · 🎭 YOU' : '') + '</div>' : '') + '<div class="es">' + tappable(c.text, { en: '' }) + '</div>';
        $$('.cue', view).forEach(el => el.classList.remove('now'));
        const ce = $('#cue' + i); if (ce) { ce.classList.add('now'); const list = $('#cue-list'); list && (list.scrollTop = ce.offsetTop - list.offsetTop - 60); }
        // roleplay
        if (st.role) {
          if (c.speaker === st.role) {
            if (st.roleMode === 'mute') p.mute();
            else if (st.paused4me !== i) { st.paused4me = i; p.pauseVideo(); showVideoTurn(i); }
          } else p.unMute();
        } else if (p.isMuted && p.isMuted()) p.unMute();
      }
      if (i >= 0) {
        const c = st.cues[i]; const box = $('#sub-now');
        const n = box ? $$('.w', box).length : 0;
        if (n) lightWords(box, Math.min(n - 1, Math.floor(((t - c.start) / Math.max(0.5, c.end - c.start)) * n)));
      }
    }
    function showVideoTurn(i) {
      const out = $('#v-say'); if (!out) return;
      const c = st.cues[i];
      out.innerHTML = '<div class="turn"><b>🎭 Your line!</b><div class="es">' + esc(c.text) + '</div><div class="row wrap" style="margin-top:8px"><button class="btn green grow" id="vt-say">🎤 Say it</button><button class="btn small" id="vt-cont">Continue ➜</button></div><div id="vt-out"></div></div>';
      $('#vt-say').onclick = () => sayCheck(c.text, $('#vt-out'));
      $('#vt-cont').onclick = () => { out.innerHTML = ''; P().seekTo(c.end, true); P().playVideo(); };
    }

    function makePlayer(start) {
      loadYT().then(() => {
        if (!document.getElementById('yt')) return;
        st.player = new YT.Player('yt', {
          videoId: id,
          playerVars: { playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: S.ytcc ? 1 : 0, cc_lang_pref: 'es', hl: 'es', start: Math.floor(start || 0), origin: location.origin },
          events: {
            onReady: e => { try { e.target.setPlaybackRate(S.speed); } catch (x) { } const d = e.target.getVideoData && e.target.getVideoData(); if (d && d.title && !card) { addMyVideo(id, d.title); const tb = $('.topbar b', view); tb && (tb.textContent = d.title); } },
            onError: e => {
              const msg = { 2: 'That link doesn\'t look right.', 5: 'The phone couldn\'t play this video.', 100: 'This video was removed or is private.', 101: 'The owner doesn\'t allow this video to play inside other apps. Try a different upload of the same episode.', 150: 'The owner doesn\'t allow this video to play inside other apps. Try a different upload of the same episode.', 153: 'YouTube blocked playback here. Open the app from its web address (not a saved file).' }[e.data] || 'YouTube error ' + e.data;
              const w = $('.yt-wrap'); if (w) w.insertAdjacentHTML('afterend', '<div class="box warn">⚠️ ' + esc(msg) + ' <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + id + '">Open in YouTube</a>' + (card ? ' · <a href="#" onclick="return false" id="forget2">Pick another</a>' : '') + '</div>');
              const f2 = $('#forget2'); if (f2) f2.onclick = () => { const c = savedCards(); delete c[+arg]; store.set('cards', c); route(); };
            }
          }
        });
        st.timer = setInterval(tick, 150);
      }).catch(() => { const w = $('.yt-wrap'); if (w) w.innerHTML = '<div class="box warn" style="position:absolute;inset:0;margin:0;display:grid;place-items:center;text-align:center">📶 Couldn\'t reach YouTube. Check your internet connection.</div>'; });
    }
    onCleanup(() => { clearInterval(st.timer); try { st.player && st.player.destroy(); } catch (e) { } });

    view.onclick = e => {
      const sp = e.target.closest('[data-speed]');
      if (sp) { S.speed = +sp.dataset.speed; saveS(); $$('[data-speed]', view).forEach(x => x.classList.toggle('on', x === sp)); try { P().setPlaybackRate(S.speed); } catch (x) { } toast('Speed ' + S.speed + 'x'); return; }
      const rp = e.target.closest('[data-rp]'); if (rp) { st.role = rp.dataset.rp || null; st.paused4me = -1; try { P().unMute(); } catch (x) { } renderSubs(); if (st.role) toast('🎭 You are ' + st.role); return; }
      const rm = e.target.closest('[data-rm]'); if (rm) { st.roleMode = rm.dataset.rm; try { P().unMute(); } catch (x) { } renderSubs(); return; }
      const cue = e.target.closest('[data-cue]'); if (cue && !e.target.closest('.w')) { const c = st.cues[+cue.dataset.cue]; try { P().seekTo(c.start, true); P().playVideo(); } catch (x) { } return; }
      const b = e.target.closest('[data-v]'); if (!b) return;
      e.preventDefault();
      const p = P(); const a = b.dataset.v;
      try {
        if (a === 'back5') p.seekTo(Math.max(0, p.getCurrentTime() - 5), true);
        if (a === 'fwd5') p.seekTo(p.getCurrentTime() + 5, true);
        if (a === 'pp') { if (p.getPlayerState() === 1) p.pauseVideo(); else p.playVideo(); }
      } catch (x) { }
      if (a === 'cc') { S.ytcc = !S.ytcc; saveS(); b.classList.toggle('on', S.ytcc); let t = 0; try { t = p.getCurrentTime(); p.destroy(); } catch (x) { } clearInterval(st.timer); $('.yt-wrap').innerHTML = '<div id="yt"></div>'; makePlayer(t); toast(S.ytcc ? 'YouTube captions on' : 'YouTube captions off'); }
      if (a === 'loop') { st.loop = !st.loop; b.classList.toggle('on', st.loop); toast(st.loop ? '🔁 Repeating the current line' : 'Repeat off'); }
      if (a === 'addtr') openTranscriptEditor();
      const c = st.cues[st.cur];
      if (a === 'replay' && c) { p.seekTo(c.start, true); p.playVideo(); }
      if (a === 'prac') { if (!c) return toast('Play the video first'); try { p.pauseVideo(); } catch (x) { } openPractice({ text: c.text, en: '' }); }
      if (a === 'say') { if (!c) return toast('Play the video first'); try { p.pauseVideo(); } catch (x) { } sayCheck(c.text, $('#v-say')); }
      if (a === 'synctap') { let t = 0; try { t = p.getCurrentTime(); } catch (x) { } st.syncing.times.push(t); renderSubs(); }
      if (a === 'syncundo') { st.syncing.times.pop(); renderSubs(); }
      if (a === 'syncsave') {
        const s = st.syncing; const cues = s.times.map((t, i) => ({ start: t, end: s.times[i + 1] != null ? s.times[i + 1] : t + 5, speaker: s.lines[i].speaker, text: s.lines[i].text }));
        st.syncing = null; if (cues.length) { st.cues = cues; store.set(trKey, { cues }); toast('✅ Subtitles saved'); }
        renderSubs();
      }
    };
    renderSubs();
    makePlayer(+startArg || 0);
  };

  /* ---------------- VIDEO CALL ---------------- */
  VIEWS.call = function (live) {
    const sel = store.get('callSel', { partner: 'sofia', topic: 'hoy', mode: 'coach' });
    if (live === 'live') return callScreen(sel);
    let h = '<h1>📞 Video call</h1><p class="hint">Have a real spoken conversation. Your partner talks, you answer with your voice, and you get gentle grammar feedback.</p>';
    h += '<h2>Who do you want to call?</h2>';
    h += L.PARTNERS.map(p => '<button class="card partner" style="width:100%;text-align:left;' + (sel.partner === p.id ? 'border:2px solid ' + p.color : '') + '" data-p="' + p.id + '"><div class="face">' + p.emoji + '</div><div class="grow"><h3>' + esc(p.name) + ' · ' + esc(p.from) + '</h3><p class="hint" style="margin:0">' + esc(p.bio) + '</p></div>' + (sel.partner === p.id ? '✅' : '') + '</button>').join('');
    h += '<h2>Conversation mode</h2><div class="row wrap"><button class="pill' + (sel.mode === 'coach' ? ' on' : '') + '" data-mode="coach">🎯 Guided topics (free, works now)</button><button class="pill' + (sel.mode === 'ai' ? ' on' : '') + '" data-mode="ai">🤖 Free chat with AI</button></div>';
    if (sel.mode === 'ai' && !S.aiKey) h += '<div class="box warn">Free chat needs the AI helper. <a href="#settings">Connect it in Settings</a> – or use Guided topics.</div>';
    h += '<h2>Topic</h2><div class="row wrap">' + L.TOPICS.map(t => '<button class="pill' + (sel.topic === t.id ? ' on' : '') + '" data-topic="' + t.id + '">' + t.emoji + ' ' + esc(t.name) + '</button>').join('') + '</div>';
    const tp = L.TOPICS.find(t => t.id === sel.topic);
    h += '<p class="hint">' + esc(tp.en) + (tp.tip ? ' · ' + esc(tp.tip) : '') + '</p>';
    h += '<button class="btn block green" style="margin-top:14px;min-height:58px;font-size:19px" id="start-call">📞 Start call</button>';
    h += '<p class="hint" style="margin-top:10px">Tip: use headphones or hold the phone a little away so the mic doesn\'t hear your partner\'s voice.</p>';
    view.innerHTML = h;
    view.onclick = e => {
      const p = e.target.closest('[data-p]'); if (p) { sel.partner = p.dataset.p; store.set('callSel', sel); route(); return; }
      const m = e.target.closest('[data-mode]'); if (m) { sel.mode = m.dataset.mode; store.set('callSel', sel); route(); return; }
      const t = e.target.closest('[data-topic]'); if (t) { sel.topic = t.dataset.topic; store.set('callSel', sel); route(); return; }
      if (e.target.closest('#start-call')) { if (sel.mode === 'ai' && !S.aiKey) return toast('Connect the AI helper first, or choose Guided topics'); go('call/live'); }
    };
  };

  function callScreen(sel) {
    const P = L.PARTNERS.find(p => p.id === sel.partner) || L.PARTNERS[0];
    const topic = L.TOPICS.find(t => t.id === sel.topic) || L.TOPICS[0];
    const ai = sel.mode === 'ai' && S.aiKey;
    const st = { qi: 0, last: '', lastEN: '', t0: Date.now(), said: 0, tensesUsed: {}, history: [], ended: false, showEN: false, cam: null, busy: false };
    document.body.classList.add('fullscreen');
    view.innerHTML = '<div class="call"><div class="top"><span>' + (ai ? '🤖 AI chat' : '🎯 ' + esc(topic.name)) + '</span><span id="clock">0:00</span></div>' +
      '<video class="selfcam" id="selfcam" autoplay muted playsinline hidden></video>' +
      '<div class="stage"><div class="face" id="face">' + P.emoji + '</div><div class="name">' + esc(P.name) + '</div><div class="hint" style="color:#ced4da">' + esc(P.from) + '</div>' +
      '<div class="bubble" id="pbub"><span class="hint" style="color:#ced4da">Connecting…</span></div>' +
      '<div class="fb" id="fb" hidden></div><div class="bubble me" id="mbub" hidden></div>' +
      '<div id="typebox" hidden style="width:100%;max-width:560px" class="paste-bar"><input type="text" id="typein" placeholder="Escribe tu respuesta…" autocomplete="off"><button class="btn" id="typesend">➤</button></div></div>' +
      '<div class="ctrls"><button class="cbtn" data-c="cam" title="Camera">📷</button><button class="cbtn" data-c="help" title="Help me answer">💡</button><button class="cbtn mic" data-c="mic" id="micbtn">🎤</button><button class="cbtn" data-c="type" title="Type">⌨️</button><button class="cbtn end" data-c="end" title="End call">✕</button></div>' +
      '<div class="row" style="justify-content:center;gap:8px;margin-top:8px"><button class="pill" data-c="repeat" style="background:rgba(255,255,255,.15);color:#fff;border:0">🔁 Repeat</button><button class="pill" data-c="slow" style="background:rgba(255,255,255,.15);color:#fff;border:0">🐢 Slower</button><button class="pill" data-c="en" style="background:rgba(255,255,255,.15);color:#fff;border:0">EN</button></div></div>';
    const clock = setInterval(() => { const s = Math.floor((Date.now() - st.t0) / 1000); const c = $('#clock'); if (c) c.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 1000);
    onCleanup(() => { clearInterval(clock); st.ended = true; stopCam(); document.body.classList.remove('fullscreen'); });

    async function say(text, en, rateMul = 1) {
      st.last = text; st.lastEN = en || '';
      const b = $('#pbub'); if (!b) return;
      b.innerHTML = '<div>' + tappable(text, { en }) + '</div>' + (st.showEN && en ? '<div class="en">' + esc(en) + '</div>' : '');
      const face = $('#face'); face.classList.add('talk'); face.classList.remove('listen');
      await TTS.speak(text, { pitch: P.pitch, rate: P.rate * S.speed * rateMul, onWord: n => lightWords(b, n) });
      face.classList.remove('talk'); lightWords(b, -1);
    }
    function feedback(html, good) { const f = $('#fb'); f.hidden = !html; f.className = 'fb ' + (good ? 'good' : 'tip'); f.innerHTML = html; }
    function showMine(text) { const m = $('#mbub'); m.hidden = false; m.innerHTML = '<b>Tú:</b> ' + tappable(text, {}); }

    // ---------- guided (offline) conversation ----------
    const q = () => topic.qs[st.qi];
    async function startCoach() {
      await say(P.hello + ' ' + q().q, 'Hello! … ' + q().en);
    }
    function matches(found, want) {
      if (!found.length) return false;
      if (want === 'presente') return found.some(f => ['presente', 'imperativo'].includes(f.tense) || f.construction);
      if (want === 'futuro') return found.some(f => ['futuro', 'condicional'].includes(f.tense) || (f.construction && /ir a/.test(f.construction.name)));
      if (want === 'subjPres') return found.some(f => f.all.includes('subjPres') && f.tense !== 'presente');
      if (want === 'pasado') return found.some(f => ['preterito', 'imperfecto'].includes(f.tense));
      if (want === 'condicional') return found.some(f => ['condicional', 'subjImp'].includes(f.tense));
      if (want === 'perfecto') return found.some(f => f.construction && /perfect/i.test(f.construction.name));
      return found.some(f => f.tense === want || f.all.includes(want));
    }
    function echo(text) {
      // turn "Fui al cine con mi novio" into "¿Fuiste al cine con tu novio?"
      const words = G.wordsOf(text); const lw = words.map(w => w.toLowerCase());
      for (let i = 0; i < words.length; i++) {
        if (G.NOT_VERB_FIRST.has(lw[i])) continue;
        const a = G.analyzeVerb(text, i);
        if (!a || a.best.p !== 0 || !G.CHART_TENSES.includes(a.best.tense)) continue;
        const c = G.conjugate(a.inf); const tu = c[a.best.tense][1];
        const swap = { mi: 'tu', mis: 'tus', me: 'te', conmigo: 'contigo', yo: '', mí: 'ti' };
        const rest = [];
        const toks = G.tokenize(text); let wi = -1, started = false;
        for (const t of toks) {
          if (t.w) { wi++; if (wi === i) { started = true; continue; } if (started) { if (rest.length >= 5) break; rest.push(swap[t.t.toLowerCase()] != null ? swap[t.t.toLowerCase()] : t.t); } }
          else if (started && /[.,;!?]/.test(t.t)) break;
        }
        const pre = lw[i - 1] === 'me' ? 'te ' : '';
        const s = (pre + tu + ' ' + rest.filter(Boolean).join(' ')).trim();
        return '¿' + s.charAt(0).toUpperCase() + s.slice(1) + '?';
      }
      return '';
    }
    const pick = arr => arr[Math.floor(Math.random() * arr.length)];
    async function coachReply(text) {
      const n = G.norm(text);
      if (/^(no se|no entiendo|que\b|como\b|repite|otra vez|mas despacio|perdon)/.test(n) && G.wordsOf(text).length <= 4) {
        feedback('No problem! Here\'s the question again, slower. 💡 tap for ideas.', false);
        st.showEN = true;
        return say('¡Claro! Te lo repito. ' + q().q, q().en, 0.75);
      }
      if (G.wordsOf(text).length < 2) { feedback('Try a full sentence. Start with: <b>' + esc(q().starter) + '</b>', false); return say('Cuéntame un poco más.', 'Tell me a little more.'); }
      const found = G.tensesIn(text);
      found.forEach(f => { st.tensesUsed[f.tense] = (st.tensesUsed[f.tense] || 0) + 1; });
      const ok = matches(found, topic.tense);
      const f = found.find(x => matches([x], topic.tense)) || found[0];
      if (ok && f) feedback('✅ Nice! <b>“' + esc(f.word) + '”</b> – ' + esc(f.construction ? f.construction.name : f.inf + ', ' + G.TENSES[f.tense].name.toLowerCase()) + '.', true);
      else feedback('💡 ' + esc(topic.tip || 'Try answering with a full sentence.') + '<br>Example: <i>' + esc(q().ex[0]) + '</i>', false);
      const e = echo(text);
      st.qi++;
      if (st.qi < topic.qs.length) {
        await say((e ? e + ' ' : '') + pick(P.praise) + ' Oye, ' + lowerFirst(q().q), q().en);
      } else {
        await say((e ? e + ' ' : '') + pick(P.praise) + ' Me encantó platicar contigo. ¡Hablas muy bien! ¿Hablamos otra vez pronto?', 'I loved chatting with you. You speak very well! Shall we talk again soon?');
        st.qi = 0; feedback('🎉 Topic complete! Tap ✕ to end, or keep answering to go around again.', true);
      }
    }
    const lowerFirst = s => s.replace(/^¿?[A-ZÁÉÍÓÚ]/, m => m.toLowerCase()).replace(/^¿?/, m => m);

    // ---------- AI conversation ----------
    const city = P.from.replace(/[^\wÁÉÍÓÚáéíóúñ ,.-]/g, '').trim();
    const system = 'You are ' + P.name + ', from ' + city + '. About you: ' + P.bio + '. You are on a friendly video call with an adult English speaker who finished the whole Duolingo Spanish course and wants to get better at SPEAKING and understanding. ' +
      'Suggested topic: ' + topic.name + ' (' + topic.en + ').\n' +
      'Rules:\n- Speak natural Latin American Spanish from your country, including a little everyday slang from there. Always use "ustedes", never "vosotros" or Spain-only words.\n' +
      '- Keep each reply short and spoken-style: 1 to 3 sentences, then ask ONE follow-up question. Use vocabulary an intermediate learner understands.\n' +
      '- No emojis, lists or markdown in the Spanish part – it is read aloud by text-to-speech.\n' +
      '- After your Spanish reply, write a line containing only ### and then ONE short English coaching note about the learner\'s LAST message: if it had a mistake, give the corrected sentence and the rule in one sentence; if it was correct, name one thing they did well (for example the tense they used). On the very first turn, the note can be a tip for answering.';
    async function aiTurn(userText) {
      if (userText) st.history.push({ role: 'user', content: userText });
      const msgs = st.history.length ? st.history : [{ role: 'user', content: '(The video call just connected. Greet me warmly and ask your first question.)' }];
      $('#pbub').innerHTML = '<span class="hint" style="color:#ced4da">' + esc(P.name) + ' is thinking…</span>';
      let txt;
      try { txt = await AI.ask({ system, messages: msgs, maxTokens: 4000 }); }
      catch (err) { $('#pbub').innerHTML = '<span style="color:#ffc9c9">' + esc(err.message) + '</span>'; return; }
      const [es, note] = txt.split(/\n?\s*###\s*\n?/);
      const spoken = (es || '').replace(/[*_#>]/g, '').trim();
      if (!st.history.length) st.history.push(msgs[0]);
      st.history.push({ role: 'assistant', content: txt });
      if (note && userText) feedback('🤖 ' + esc(note.trim()), /well|great|good|correct|nice|perfect/i.test(note));
      else if (note) feedback('💡 ' + esc(note.trim()), true);
      await say(spoken, '');
    }

    async function handleUser(text) {
      if (!text || st.busy) return;
      st.busy = true; st.said++; bump('spoken');
      showMine(text);
      try { if (ai) await aiTurn(text); else await coachReply(text); } finally { st.busy = false; }
    }

    async function mic() {
      const btn = $('#micbtn');
      if (activeRec) { stopListening(); return; }
      TTS.stop(); $('#face').classList.remove('talk');
      btn.classList.add('on'); btn.textContent = '⏹'; $('#face').classList.add('listen');
      const m = $('#mbub'); m.hidden = false; m.innerHTML = '<span class="rec-dot"></span> Listening…';
      const r = await listen({ onInterim: t => { m.innerHTML = '<span class="rec-dot"></span> ' + esc(t); } });
      btn.classList.remove('on'); btn.textContent = '🎤'; $('#face').classList.remove('listen');
      if (st.ended) return;
      if (!r.text) { m.innerHTML = esc(micError(r.error || 'no-speech')); return; }
      handleUser(r.text);
    }

    async function startCam() {
      try {
        st.cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
        const v = $('#selfcam'); v.srcObject = st.cam; v.hidden = false;
      } catch (e) { toast('Camera not available or blocked'); }
    }
    function stopCam() { if (st.cam) { st.cam.getTracks().forEach(t => t.stop()); st.cam = null; } const v = $('#selfcam'); if (v) v.hidden = true; }

    view.onclick = e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      const c = b.dataset.c;
      if (c === 'mic') mic();
      if (c === 'cam') { if (st.cam) stopCam(); else startCam(); }
      if (c === 'type') { const tb = $('#typebox'); tb.hidden = !tb.hidden; if (!tb.hidden) $('#typein').focus(); }
      if (c === 'repeat') say(st.last, st.lastEN);
      if (c === 'slow') say(st.last, st.lastEN, 0.7);
      if (c === 'en') { st.showEN = !st.showEN; const b2 = $('#pbub'); if (st.showEN && st.lastEN) b2.insertAdjacentHTML('beforeend', '<div class="en">' + esc(st.lastEN) + '</div>'); else $$('.en', b2).forEach(x => x.remove()); if (st.showEN && !st.lastEN) toast(ai ? 'Tap any word for its meaning' : 'No translation for this line'); }
      if (c === 'help') {
        if (ai) { feedback('💡 Tap any word above to see what it means. Answer in short, simple sentences – it\'s okay to make mistakes!', true); return; }
        feedback('💡 Start with: <b>' + esc(q().starter) + '</b><br>Examples: ' + q().ex.map(x => '<i>' + esc(x) + '</i>').join(' · ') + '<br><span style="opacity:.8">(' + esc(q().en) + ')</span>', true);
      }
      if (c === 'end') endCall();
    };
    $('#typesend').onclick = () => { const v = $('#typein').value.trim(); $('#typein').value = ''; handleUser(v); };
    $('#typein').onkeydown = e => { if (e.key === 'Enter') $('#typesend').click(); };

    function endCall() {
      st.ended = true; TTS.stop(); stopListening(); stopCam(); bump('calls'); if (st.said >= 3) window.__hablaHooks().markTask('call');
      const mins = Math.max(1, Math.round((Date.now() - st.t0) / 60000));
      const used = Object.keys(st.tensesUsed).map(t => G.TENSES[t].name + ' ×' + st.tensesUsed[t]).join(', ');
      go('call');
      setTimeout(() => openSheet('<h2>📞 Call ended</h2><div class="card"><p>⏱ About <b>' + mins + ' min</b> with ' + esc(P.name) + '</p><p>🗣 You answered <b>' + st.said + '</b> time' + (st.said === 1 ? '' : 's') + '</p>' +
        (used ? '<p>🧠 Tenses you used: ' + esc(used) + '</p>' : '') + '</div><p>¡Buen trabajo! Speaking every day – even 5 minutes – makes a huge difference.</p><button class="btn block" id="again">Call again</button>'), 50);
      setTimeout(() => { const a = $('#again'); if (a) a.onclick = () => { closeSheet(); setTimeout(() => go('call/live'), 350); }; }, 100);
    }

    (async () => { await sleep(600); if (st.ended) return; if (ai) aiTurn(null); else startCoach(); })();
  }

  /* ---------------- VERBS (lookup, cheat sheet, saved) ---------------- */
  VIEWS.verbs = function () {
    let h = '<div class="topbar"><button class="back" onclick="location.hash=\'practice\'">‹</button><div class="t"><b>🔤 Verbs & saved words</b></div></div><h1 style="display:none">🔤 Verbs</h1><p class="hint">Type any verb – the base form (tener) or a form you heard (tuvo, fuimos, dímelo).</p>';
    h += '<div class="paste-bar"><input type="text" id="vin" placeholder="e.g. ir, hice, vengas" autocapitalize="off" autocomplete="off"><button class="btn" id="vgo">Go</button></div><div id="vout"></div>';
    const saved = store.get('saved', []);
    h += '<h2>⭐ Saved words (' + saved.length + ')</h2>';
    h += saved.length ? '<div class="card">' + saved.map((s, k) => '<div class="saved-word"><div class="grow" data-sv="' + k + '"><b>' + esc(s.w) + '</b> <span class="hint">' + esc(s.mean || '') + '</span><div class="hint" style="font-size:13px">“' + esc(s.text) + '”</div></div><button class="btn alt small" data-del="' + k + '">✕</button></div>').join('') + '</div>'
      : '<p class="hint">Tap ☆ on any word card to save it here.</p>';
    h += '<h2>📘 Tense cheat sheet</h2>';
    const ex = { presente: 'Hablo español. = I speak Spanish.', preterito: 'Ayer hablé con ella. = Yesterday I talked to her.', imperfecto: 'De niña hablaba mucho. = As a kid I used to talk a lot.', futuro: 'Mañana hablaré con él. = Tomorrow I will talk to him.', condicional: 'Yo hablaría con ella. = I would talk to her.', subjPres: 'Quiero que hables. = I want you to talk.', subjImp: 'Si hablara español... = If I spoke Spanish...', imperativo: '¡Habla más fuerte! = Speak louder!', gerundio: 'Estoy hablando. = I am talking.', participio: 'He hablado. = I have talked.' };
    Object.keys(ex).forEach(t => { const T = G.TENSES[t]; h += '<div class="card tense-card" style="border-left-color:' + T.color + '"><b>' + esc(T.name) + '</b> <span class="hint">· ' + esc(T.es) + '</span><p style="font-size:15px">' + esc(T.why) + '</p><p><i>' + esc(ex[t]) + '</i></p></div>'; });
    h += '<div class="card"><b>🌎 Ser vs. Estar</b><p style="font-size:15px"><b>Ser</b> = what something IS (identity, origin, description, time): <i>Soy de México. Es alta.</i><br><b>Estar</b> = how/where something is RIGHT NOW (location, feelings, states): <i>Estoy cansada. Está en casa.</i></p></div>';
    h += '<div class="card"><b>🌎 Tú, usted, ustedes</b><p style="font-size:15px"><b>tú</b> = friends, family, kids · <b>usted</b> = respect: older people, strangers, customers (Colombians use it even with friends!) · <b>ustedes</b> = ANY group of people in Latin America (no vosotros).</p></div>';
    view.innerHTML = h;
    const run = () => {
      const v = $('#vin').value.trim().toLowerCase(); if (!v) return;
      const out = $('#vout');
      const r = G.lookupForms(v);
      let inf = null, info = '';
      if (r.matches.length) {
        inf = r.matches[0].inf;
        const ms = r.matches.filter(m => m.tense !== 'infinitivo');
        if (ms.length) info = '<div class="box info">“' + esc(v) + '” is ' + ms.slice(0, 3).map(m => '<b>' + esc(m.inf) + '</b> · ' + esc(G.TENSES[m.tense].name) + (m.p >= 0 ? ' · ' + esc(G.PERSONS[m.p].es) : '')).join('<br>or ') + '</div>';
      } else if (/(ar|er|ir|ír)(se)?$/.test(v)) { inf = v.replace(/se$/, ''); info = '<div class="box tip">“' + esc(inf) + '” isn\'t in my verb list – showing the REGULAR pattern. Double-check irregular verbs.</div>'; }
      if (!inf) { out.innerHTML = '<div class="box bad">I don\'t recognize that verb. Try the base form (ending in -ar, -er or -ir).</div>'; return; }
      const c = G.conjugate(inf);
      let h2 = info + '<div class="card"><div class="row"><div class="grow"><div class="word-big">' + esc(inf) + '</div><div class="hint">' + esc(G.VERB_EN[inf] || '') + '</div></div><button class="round" id="vsay">🔊</button></div>';
      h2 += '<p class="hint">-ing: <b>' + esc(c.gerundio) + '</b> · participle: <b>' + esc(c.participio) + '</b></p>';
      h2 += '<div class="scroll-x" id="vtabs">' + G.CHART_TENSES.concat(['imperativo']).map((t, i) => '<button class="pill' + (i === 0 ? ' on' : '') + '" data-vt="' + t + '">' + esc(t === 'imperativo' ? 'Commands' : G.TENSES[t].name) + '</button>').join('') + '</div><div id="vchart">' + chartHTML(inf, 'presente', -1) + '</div></div>';
      out.innerHTML = h2;
      $('#vsay').onclick = () => TTS.speak(inf, { rate: 0.85 });
      $('#vtabs').onclick = e => { const b = e.target.closest('[data-vt]'); if (!b) return; $$('#vtabs .pill').forEach(p => p.classList.toggle('on', p === b)); $('#vchart').innerHTML = chartHTML(inf, b.dataset.vt, -1); };
    };
    $('#vgo').onclick = run; $('#vin').onkeydown = e => { if (e.key === 'Enter') run(); };
    view.onclick = e => {
      const d = e.target.closest('[data-del]'); if (d) { const s = store.get('saved', []); s.splice(+d.dataset.del, 1); store.set('saved', s); route(); return; }
      const sv = e.target.closest('[data-sv]'); if (sv) { const s = store.get('saved', [])[+sv.dataset.sv]; if (s) openWord({ text: s.text, en: s.en }, s.i); }
    };
  };

  /* ---------------- SETTINGS ---------------- */
  VIEWS.settings = function () {
    const voices = TTS.voices;
    let h = '<h1>⚙️ Settings</h1>';
    h += '<div class="card"><label class="set" style="margin-top:0">🔈 Spanish voice</label>';
    if (!voices.length) h += '<div class="box warn">No Spanish voice found on this phone. <a href="#help">See how to add one</a>.</div>';
    h += '<select id="s-voice"><option value="">Automatic (Latin American first)</option>' + voices.map(v => '<option value="' + esc(v.voiceURI) + '"' + (S.voice === v.voiceURI ? ' selected' : '') + '>' + esc(v.name) + ' (' + esc(v.lang) + ')' + (/es[-_]ES/i.test(v.lang) ? ' – Spain' : '') + '</option>').join('') + '</select>';
    h += '<button class="btn alt small" style="margin-top:8px" id="s-test">▶ Test voice</button>';
    h += '<label class="set">🎤 Speech recognition accent</label><select id="s-rec">' + [['es-MX', 'Mexico'], ['es-US', 'United States (Latino)'], ['es-CO', 'Colombia'], ['es-419', 'Latin America (general)'], ['es-PE', 'Peru'], ['es-AR', 'Argentina']].map(([v, n]) => '<option value="' + v + '"' + (S.recLang === v ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>';
    h += '<button class="btn alt small" style="margin-top:8px" id="s-mic">🎤 Test microphone</button><div id="s-mic-out"></div>';
    h += '<label class="set">🐢 Default speed</label><div class="row wrap">' + [0.5, 0.75, 1, 1.25].map(s => '<button class="pill' + (S.speed === s ? ' on' : '') + '" data-speed="' + s + '">' + s + 'x</button>').join('') + '</div>';
    h += '<label class="set"><input type="checkbox" id="s-en"' + (S.showEN ? ' checked' : '') + '> Show English translations under scenes</label>';
    h += '<label class="set" style="margin-top:6px"><input type="checkbox" id="s-cc"' + (S.ytcc ? ' checked' : '') + '> Turn on YouTube\'s Spanish captions on videos</label></div>';

    h += '<div class="card"><h3>🤖 AI helper (optional)</h3><p class="hint">Everything in the app works without this. Connecting an AI helper adds: “Ask AI” on any word (explains it in context), and free-form video-call conversations.</p>';
    h += '<p class="hint">It uses <b>your own Claude API key</b> from Anthropic. The key is saved only on this phone and sent only to Anthropic. You pay Anthropic per use (no subscription).</p>';
    h += '<label class="set">API key</label><input type="password" id="s-key" placeholder="sk-ant-…" value="' + esc(S.aiKey) + '" autocomplete="off">';
    h += '<label class="set">Model</label><select id="s-model">' +
      [['claude-opus-5-5', 'Claude Opus 5.5 – best quality (≈ 1–3¢ per reply)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 – fast & great (≈ ½–1¢ per reply)'], ['claude-haiku-5-5', 'Claude Haiku 5.5 – cheapest (a tiny fraction of a cent per reply)']]
        .map(([v, n]) => '<option value="' + v + '"' + (S.aiModel === v ? ' selected' : '') + '>' + n + '</option>').join('') + '</select>';
    h += '<p class="hint">Costs are rough estimates. Haiku costs about 40× less than Opus and is great for casual chat – try it if budget matters.</p>';
    h += '<div class="row wrap" style="margin-top:10px"><button class="btn small" id="s-keysave">Save</button><button class="btn alt small" id="s-keytest">Test connection</button>' + (S.aiKey ? '<button class="btn alt small" id="s-keydel">Remove key</button>' : '') + '</div><div id="s-ai-out"></div>';
    h += '<p class="hint"><a href="#help">How do I get a key?</a></p></div>';

    h += '<div class="card"><h3>❓ Help</h3><a class="btn alt block" href="#help" style="text-decoration:none">How to use the app & fix problems</a></div>';
    h += '<div class="card"><h3>🗂 Your data</h3><p class="hint">Progress, saved words and subtitles are stored on this phone only.</p><button class="btn alt small" id="s-reset">Reset progress & saved words</button></div>';
    h += '<p class="hint" style="text-align:center">Habla · Spanish Lab · v1.0</p>';
    view.innerHTML = h;
    $('#s-voice').onchange = e => { S.voice = e.target.value; saveS(); };
    $('#s-test').onclick = () => TTS.speak('¡Hola! ¿Cómo estás? Vamos a practicar español juntos.', { rate: S.speed });
    $('#s-rec').onchange = e => { S.recLang = e.target.value; saveS(); };
    $('#s-mic').onclick = () => sayCheck('Hola, me llamo María', $('#s-mic-out'));
    $('#s-en').onchange = e => { S.showEN = e.target.checked; saveS(); };
    $('#s-cc').onchange = e => { S.ytcc = e.target.checked; saveS(); };
    $('#s-model').onchange = e => { S.aiModel = e.target.value; saveS(); };
    view.onclick = e => { const sp = e.target.closest('[data-speed]'); if (sp) { S.speed = +sp.dataset.speed; saveS(); $$('[data-speed]').forEach(x => x.classList.toggle('on', x === sp)); } };
    $('#s-keysave').onclick = () => { S.aiKey = $('#s-key').value.trim(); saveS(); toast(S.aiKey ? '✅ AI helper saved' : 'Key removed'); route(); };
    $('#s-keytest').onclick = async () => {
      S.aiKey = $('#s-key').value.trim(); saveS();
      const out = $('#s-ai-out'); out.innerHTML = '<div class="box info">Testing…</div>';
      try { const t = await AI.ask({ system: 'You are a friendly Mexican Spanish tutor.', user: 'Say hello in one short Spanish sentence.', maxTokens: 2000 }); out.innerHTML = '<div class="box ok">✅ Connected! AI says: ' + esc(t) + '</div>'; }
      catch (err) { out.innerHTML = '<div class="box bad">' + esc(err.message) + '</div>'; }
    };
    const del = $('#s-keydel'); if (del) del.onclick = () => { S.aiKey = ''; saveS(); route(); toast('Key removed'); };
    $('#s-reset').onclick = () => { if (confirm('Reset your streak, stats and saved words?')) { ['stats', 'saved'].forEach(k => localStorage.removeItem('habla.' + k)); location.reload(); } };
  };

  /* ---------------- HELP ---------------- */
  VIEWS.help = function () {
    view.innerHTML = '<div class="topbar"><button class="back" onclick="history.back()">‹</button><div class="t"><b>❓ Help</b></div></div>' +
      '<div class="card"><h3>🔈 No voice / it doesn\'t speak</h3><div class="step"><b class="n">1</b><div>Open your phone\'s <b>Settings</b> and search for <b>“Text-to-speech”</b>.</div></div><div class="step"><b class="n">2</b><div>Set <b>Preferred engine</b> to <b>Speech Services by Google</b>.</div></div><div class="step"><b class="n">3</b><div>Tap the ⚙️ next to it → <b>Install voice data</b> → <b>Spanish (United States)</b> or <b>Spanish (Mexico)</b> → download.</div></div><div class="step"><b class="n">4</b><div>Close and reopen this app. Check the volume isn\'t on mute.</div></div></div>' +
      '<div class="card"><h3>🎤 The mic doesn\'t work</h3><p>When Chrome asks “Allow microphone?”, tap <b>Allow</b>. If you tapped Block: tap the ⋮ menu or the icon left of the address → <b>Permissions</b> → <b>Microphone</b> → Allow. Speech recognition needs internet.</p></div>' +
      '<div class="card"><h3>📺 A video won\'t play</h3><p>Some channels (especially TV networks) block their videos from playing inside other apps. Just pick a different upload of the same episode. Use the 🔎 search and try another result.</p></div>' +
      '<div class="card"><h3>📝 Getting tappable subtitles for a YouTube video</h3><p><b>Option A – on a computer:</b> open the video on youtube.com, click <b>…more</b> under the video → <b>Show transcript</b>. Choose Spanish if offered. Select all the transcript text, copy it, and send it to yourself (email/notes). On your phone, open the video in Habla → <b>Add subtitles</b> → paste.</p>' +
      '<p><b>Option B – on the phone:</b> use a free subtitle-download website (search “download YouTube subtitles srt”). Paste the video link, download the Spanish <b>.srt</b> file, then in Habla tap <b>Add subtitles → Upload file</b>.</p>' +
      '<p><b>Option C:</b> paste any Spanish lines (no times) and use <b>tap-to-time</b> while the video plays.</p><p>💡 Add names like <b>María:</b> at the start of lines to unlock 🎭 Roleplay on videos.</p></div>' +
      '<div class="card"><h3>🤖 Getting an AI helper key (optional)</h3><div class="step"><b class="n">1</b><div>Go to <b>console.anthropic.com</b> and create an account.</div></div><div class="step"><b class="n">2</b><div>Add a small amount of credit (for example $5) under Billing.</div></div><div class="step"><b class="n">3</b><div>Open <b>API Keys</b> → <b>Create key</b> → copy it.</div></div><div class="step"><b class="n">4</b><div>In Habla: ⚙️ Settings → paste the key → Save → Test connection.</div></div><p class="hint">Keep your key private – anyone with it can spend your credit. You can delete it on the Anthropic website anytime.</p></div>' +
      '<div class="card"><h3>📲 Daily routine idea (15 min)</h3><p>1️⃣ One scene at 0.75x, tapping new words · 2️⃣ Same scene in 🎭 roleplay · 3️⃣ Two 🧩 practices · 4️⃣ A 5-minute 📞 call.</p></div>';
  };

  /* =========================================================
     CEFR-ALIGNED LEVEL TESTS
     - Questions are drawn at random, preferring ones you haven't seen recently
     - Extra grammar & listening questions are GENERATED fresh every time
     - Pass = 60% overall AND at least 50% in every section
     ========================================================= */
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const LEVEL_INFO = {
    A1: 'Beginner – simple everyday phrases, introducing yourself.',
    A2: 'Elementary – routine tasks, simple past, describing your background.',
    B1: 'Intermediate – travel, experiences, opinions, connected speech.',
    B2: 'Upper intermediate – fluent conversation with natives, abstract topics.',
    C1: 'Advanced – flexible, precise language, implicit meaning.'
  };
  const PASS_OVERALL = 0.6, PASS_SECTION = 0.5;
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const keyOf = q => (q.lvl || '') + '|' + (q.title || q.q || '').slice(0, 80);

  /* ---------- fresh (generated) grammar questions ---------- */
  const SUBJ_POOL = [['yo', 0], ['tú', 1], ['ella', 2], ['mi hermano', 2], ['usted', 2], ['nosotros', 3], ['mis padres', 5], ['ustedes', 5], ['ellos', 5]];
  const VERB_POOL = {
    A1: [['hablar', 'español con mis amigos'], ['vivir', 'en Lima'], ['comer', 'arroz con frijoles'], ['trabajar', 'en un hospital'], ['estudiar', 'inglés'], ['tener', 'dos perros'], ['ir', 'al parque'], ['hacer', 'la tarea'], ['beber', 'mucha agua'], ['leer', 'el periódico'], ['escribir', 'mensajes'], ['querer', 'un café']],
    A2: [['comer', 'tacos'], ['ir', 'al mercado'], ['hacer', 'ejercicio'], ['tener', 'un examen'], ['ver', 'una película'], ['llegar', 'tarde'], ['comprar', 'pan'], ['dormir', 'muy poco'], ['decir', 'la verdad'], ['poder', 'terminar'], ['estar', 'en casa'], ['jugar', 'fútbol'], ['pedir', 'una pizza'], ['traer', 'el postre']],
    B1: [['viajar', 'a Colombia'], ['venir', 'a la fiesta'], ['salir', 'temprano'], ['poner', 'la mesa'], ['saber', 'la respuesta'], ['decir', 'la verdad'], ['hacer', 'la cena'], ['tener', 'más paciencia'], ['conocer', 'a mis abuelos'], ['volver', 'pronto'], ['estudiar', 'para el examen'], ['empezar', 'el proyecto']],
    B2: [['tener', 'más tiempo'], ['poder', 'ayudarte'], ['saber', 'cocinar'], ['ser', 'más paciente'], ['estar', 'aquí'], ['ir', 'a la reunión'], ['hacer', 'ese viaje'], ['decir', 'algo'], ['venir', 'con nosotros'], ['querer', 'cambiar de trabajo']],
    C1: [['saber', 'la verdad'], ['ver', 'el mensaje'], ['tener', 'dinero'], ['ir', 'a la entrevista'], ['decir', 'algo'], ['hacer', 'la reserva'], ['poder', 'venir'], ['estudiar', 'más']]
  };
  function uniqOpts(correct, others) {
    const out = [correct];
    others.forEach(o => { if (o && !out.some(x => G.norm(x) === G.norm(o)) && out.length < 4) out.push(o); });
    return out.length >= 3 ? out : null;
  }
  function capFirst(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  const GENERATORS = {
    A1: [() => { // present tense agreement
      const [sj, p] = rnd(SUBJ_POOL), [inf, rest] = rnd(VERB_POOL.A1), c = G.conjugate(inf);
      const o = uniqOpts(c.presente[p], [0, 1, 2, 3, 5].filter(x => x !== p).map(x => c.presente[x]).sort(() => Math.random() - .5).concat([inf]));
      return o && { q: capFirst(sj) + ' ___ (' + inf + ') ' + rest + '.', opts: o, a: 0, why: 'Present tense of ' + inf + ' for “' + sj + '”: ' + c.presente[p] + '.' };
    }],
    A2: [() => { // preterite with a time marker
      const [sj, p] = rnd(SUBJ_POOL), [inf, rest] = rnd(VERB_POOL.A2), c = G.conjugate(inf), when = rnd(['Ayer', 'Anoche', 'El sábado pasado', 'Hace dos días', 'La semana pasada']);
      const o = uniqOpts(c.preterito[p], [c.presente[p], c.imperfecto[p], c.futuro[p], c.preterito[p === 0 ? 2 : 0]]);
      return o && { q: when + ' ' + sj + ' ___ (' + inf + ') ' + rest + '.', opts: o, a: 0, why: '“' + when + '” marks a finished moment → preterite: ' + c.preterito[p] + '.' };
    }, () => { // imperfect habit
      const [sj, p] = rnd(SUBJ_POOL.filter(x => x[1] !== 1)), [inf, rest] = rnd(VERB_POOL.A2.filter(v => v[0] !== 'poder' && v[0] !== 'estar')), c = G.conjugate(inf), when = rnd(['De niño', 'Cuando era pequeña', 'Antes', 'Todos los veranos']);
      const o = uniqOpts(c.imperfecto[p], [c.preterito[p], c.presente[p], c.subjPres[p]]);
      return o && { q: when + ', ' + sj + ' siempre ___ (' + inf + ') ' + rest + '.', opts: o, a: 0, why: 'A repeated habit in the past (“siempre”) → imperfect: ' + c.imperfecto[p] + '.' };
    }],
    B1: [() => { // subjunctive after querer que / para que / cuando
      const [sj, p] = rnd(SUBJ_POOL.filter(x => x[1] !== 0)), [inf, rest] = rnd(VERB_POOL.B1), c = G.conjugate(inf);
      const frame = rnd([['Mi mamá quiere que', 'After “querer que” with a different subject → present subjunctive'], ['Espero que', 'After “espero que” (hope) → present subjunctive'], ['Te llamo para que', '“Para que” (so that) always takes the subjunctive'], ['Avísame cuando', '“Cuando” about a future moment → subjunctive']]);
      const o = uniqOpts(c.subjPres[p], [c.presente[p], inf, c.subjImp[p], c.futuro[p]]);
      return o && { q: frame[0] + ' ' + sj + ' ___ (' + inf + ') ' + rest + '.', opts: o, a: 0, why: frame[1] + ': ' + c.subjPres[p] + '.' };
    }, () => { // future with a future time marker
      const [sj, p] = rnd(SUBJ_POOL), [inf, rest] = rnd(VERB_POOL.B1), c = G.conjugate(inf), when = rnd(['El próximo año', 'Dentro de un mes', 'En el futuro']);
      const o = uniqOpts(c.futuro[p], [c.condicional[p], c.preterito[p], c.subjImp[p]]);
      return o && { q: when + ' ' + sj + ' ___ (' + inf + ') ' + rest + '.', opts: o, a: 0, why: 'A future plan → simple future: ' + c.futuro[p] + ' (“va a…” also works in conversation).' };
    }],
    B2: [() => { // si + imperfect subjunctive + conditional
      const [sj, p] = rnd(SUBJ_POOL), [inf, rest] = rnd(VERB_POOL.B2), c = G.conjugate(inf);
      const o = uniqOpts(c.subjImp[p], [c.condicional[p], c.subjPres[p], c.imperfecto[p]]);
      return o && { q: 'Si ' + sj + ' ___ (' + inf + ') ' + rest + ', todo sería más fácil.', opts: o, a: 0, why: 'Imaginary situation: Si + past subjunctive, then conditional → ' + c.subjImp[p] + '.' };
    }, () => { // doubt → subjunctive
      const [sj, p] = rnd(SUBJ_POOL.filter(x => x[1] !== 0)), [inf, rest] = rnd(VERB_POOL.B2), c = G.conjugate(inf);
      const neg = Math.random() < .5;
      const frame = neg ? 'No creo que' : 'Dudo que';
      const o = uniqOpts(c.subjPres[p], [c.presente[p], c.futuro[p], c.condicional[p]]);
      return o && { q: frame + ' ' + sj + ' ___ (' + inf + ') ' + rest + ' mañana.', opts: o, a: 0, why: 'Doubt or disbelief (“' + frame + '”) → subjunctive: ' + c.subjPres[p] + '.' };
    }],
    C1: [() => { // si + pluperfect subjunctive
      const [sj, p] = rnd(SUBJ_POOL), [inf, rest] = rnd(VERB_POOL.C1), c = G.conjugate(inf), h = G.conjugate('haber');
      const o = uniqOpts(h.subjImp[p] + ' ' + c.participio, [h.condicional[p] + ' ' + c.participio, h.imperfecto[p] + ' ' + c.participio, h.subjPres[p] + ' ' + c.participio]);
      return o && { q: 'Si ' + sj + ' ___ (' + inf + ') ' + rest + ' a tiempo, las cosas habrían salido mejor.', opts: o, a: 0, why: 'Regret about the past: Si + pluperfect subjunctive (hubiera + participle), then “habría…” → ' + h.subjImp[p] + ' ' + c.participio + '.' };
    }, () => { // regret with ojalá + pluperfect subjunctive
      const [sj, p] = rnd(SUBJ_POOL.filter(x => x[1] !== 0)), [inf, rest] = rnd(VERB_POOL.C1), c = G.conjugate(inf), h = G.conjugate('haber');
      const o = uniqOpts(h.subjImp[p] + ' ' + c.participio, [h.presente[p] + ' ' + c.participio, h.imperfecto[p] + ' ' + c.participio, h.condicional[p] + ' ' + c.participio]);
      return o && { q: 'Ya es tarde, pero ojalá ' + sj + ' ___ (' + inf + ') ' + rest + ' la semana pasada.', opts: o, a: 0, why: 'A wish about the PAST that can\'t change (“la semana pasada”) → ojalá + pluperfect subjunctive: ' + h.subjImp[p] + ' ' + c.participio + '.' };
    }]
  };
  function genGrammar(lvl, n) {
    const out = [], seen = new Set();
    for (let tries = 0; out.length < n && tries < n * 20; tries++) {
      const q = rnd(GENERATORS[lvl])();
      if (q && !seen.has(q.q)) { seen.add(q.q); out.push(Object.assign({ lvl, gen: true }, q)); }
    }
    return out;
  }
  /* ---------- fresh listening questions (numbers, prices, times) ---------- */
  function genListening(lvl) {
    const kind = rnd(['price', 'time', 'phone']);
    if (kind === 'price') {
      const n = lvl === 'A1' ? 20 + Math.floor(Math.random() * 80) : 120 + Math.floor(Math.random() * 880);
      const opts = uniqOpts(n + ' pesos', [(n + 10) + ' pesos', (n > 60 ? n - 12 : n + 21) + ' pesos', (n + 100) + ' pesos']);
      return { lvl, gen: true, title: 'Un precio', lines: [{ v: 'f', t: 'Buenas tardes. El total de su compra es ' + n + ' pesos. ¿Va a pagar en efectivo o con tarjeta?' }], qs: [{ q: '¿Cuánto tiene que pagar el cliente?', opts, a: 0 }] };
    }
    if (kind === 'time') {
      const h = 1 + Math.floor(Math.random() * 11), m = rnd([0, 15, 20, 30, 45, 50]);
      const say = (hh, mm) => (hh === 1 ? 'la una' : 'las ' + hh) + (mm === 0 ? ' en punto' : mm === 15 ? ' y cuarto' : mm === 30 ? ' y media' : ' y ' + mm);
      const fmt = (hh, mm) => hh + ':' + String(mm).padStart(2, '0');
      const opts = uniqOpts(fmt(h, m), [fmt(h === 12 ? 1 : h + 1, m), fmt(h, m === 30 ? 15 : 30), fmt(h === 1 ? 12 : h - 1, m === 45 ? 15 : 45)]);
      return { lvl, gen: true, title: 'Un horario', lines: [{ v: 'm', t: 'Atención, por favor. El autobús a Cuernavaca sale a ' + say(h, m) + ' desde la puerta número cuatro.' }], qs: [{ q: '¿A qué hora sale el autobús?', opts, a: 0 }] };
    }
    const d = () => Math.floor(Math.random() * 10);
    const num = [d(), d(), d(), d(), d(), d(), d(), d()];
    const words = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
    const asText = a => a.slice(0, 4).join('') + ' ' + a.slice(4).join('');
    const alt = (i, v) => { const c = num.slice(); c[i] = (c[i] + v) % 10; return asText(c); };
    return { lvl, gen: true, title: 'Un número de teléfono', lines: [{ v: 'f', t: 'Hola, soy Daniela. Llámame a mi celular, por favor. Es el ' + num.map(x => words[x]).join(', ') + '.' }], qs: [{ q: '¿Cuál es el número de Daniela?', opts: uniqOpts(asText(num), [alt(2, 3), alt(5, 1), alt(7, 4)]), a: 0 }] };
  }

  /* ---------- pick questions, preferring ones not seen recently ---------- */
  function pickFresh(pool, n) {
    const seen = store.get('testSeen', {});
    return pool.map(q => ({ q, t: seen[keyOf(q)] || 0, r: Math.random() }))
      .sort((a, b) => a.t - b.t || a.r - b.r).slice(0, n).map(x => x.q);
  }
  function markSeen(items) {
    const seen = store.get('testSeen', {}); const now = Date.now();
    items.forEach(q => { if (!q.gen) seen[keyOf(q)] = now; });
    store.set('testSeen', seen);
  }
  function prepQ(q) { // shuffle options, remember which is right
    const order = shuffle(q.opts.map((o, i) => i));
    return Object.assign({}, q, { opts: order.map(i => q.opts[i]), a: order.indexOf(q.a) });
  }
  const SECTIONS = { grammar: '✍️ Grammar', vocab: '📚 Vocabulary', reading: '📖 Reading', listening: '🎧 Listening' };

  function buildTest(lvl, quick) {
    const B = window.TestBank || {};
    const bank = k => (B[k] || []).filter(x => x.lvl === lvl);
    const nG = quick ? 6 : 12, nGen = quick ? 2 : 4, nV = quick ? 4 : 8, nR = quick ? 1 : 2, nL = quick ? 1 : 2;
    const pages = [];
    const gBank = pickFresh(bank('grammar'), nG - nGen);
    const grammar = shuffle(gBank.concat(genGrammar(lvl, nG - gBank.length)));
    grammar.forEach(q => pages.push({ sec: 'grammar', items: [prepQ(q)], src: q }));
    pickFresh(bank('vocab'), nV).forEach(q => pages.push({ sec: 'vocab', items: [prepQ(q)], src: q }));
    pickFresh(bank('reading'), nR).forEach(p => pages.push({ sec: 'reading', passage: p, items: p.qs.map(prepQ), src: p }));
    const lis = pickFresh(bank('listening'), nL);
    if (['A1', 'A2'].includes(lvl) || lis.length < nL) { const g = genListening(lvl); if (g.qs[0].opts) lis.push(g); }
    lis.forEach(p => pages.push({ sec: 'listening', passage: p, items: p.qs.map(prepQ), src: p, plays: 0 }));
    return pages;
  }
  function buildPlacementBlock(lvl) {
    const B = window.TestBank || {};
    const g = pickFresh((B.grammar || []).filter(x => x.lvl === lvl), 3).concat(genGrammar(lvl, 1));
    const v = pickFresh((B.vocab || []).filter(x => x.lvl === lvl), 2);
    return shuffle(g).map(q => ({ sec: 'grammar', items: [prepQ(q)], src: q, lvl })).concat(v.map(q => ({ sec: 'vocab', items: [prepQ(q)], src: q, lvl })));
  }

  VIEWS.tests = function () {
    const hist = store.get('testHistory', []);
    const hasBank = !!(window.TestBank && window.TestBank.grammar);
    let h = '<h1>📝 Level tests</h1><p class="hint">CEFR-aligned practice tests (A1 → C1). Different questions every time – many are generated fresh, and the rest rotate so you don\'t see repeats until you\'ve seen everything.</p>';
    if (!hasBank) h += '<div class="box warn">The test question files are missing. Make sure test-bank-gv.js and test-bank-rl.js were uploaded.</div>';
    h += '<div class="card"><h3>🧭 Not sure where you are?</h3><p class="hint">Placement test: ~5–15 min, grammar & vocabulary only. It climbs level by level and stops when it gets too hard.</p><a class="btn block" href="#test/place">Start placement test</a></div>';
    h += '<h2>Full level tests</h2><p class="hint">Grammar · Vocabulary · Reading · Listening. <b>Pass</b> = 60% overall and at least 50% in every section (similar to official exams).</p>';
    LEVELS.forEach(l => {
      const mine = hist.filter(r => r.level === l && r.mode !== 'place' && r.mode !== 'ai');
      const last = mine[0], passed = mine.some(r => r.pass);
      h += '<div class="card"><div class="row"><div class="grow"><h3>' + l + (passed ? ' ✅' : '') + '</h3><p class="hint" style="margin:0">' + esc(LEVEL_INFO[l]) + '</p>' +
        (last ? '<p class="hint" style="margin:4px 0 0">Last: <b>' + Math.round(last.score * 100) + '%</b> ' + (last.pass ? '– PASS' : '– not yet') + ' · ' + new Date(last.at).toLocaleDateString() + '</p>' : '') + '</div></div>' +
        '<div class="row" style="margin-top:8px"><a class="btn small grow" href="#test/' + l + '/full">Full test (~20 min)</a><a class="btn alt small" href="#test/' + l + '/quick">Quick (~8 min)</a></div></div>';
    });
    h += '<h2>🤖 Speaking & writing</h2><div class="card"><p class="hint" style="margin-top:0">A writing task + a speaking task, graded by the AI helper against CEFR criteria with corrections. Different random tasks each time. Pass = 60+ in both.</p>' +
      (S.aiKey ? '<div class="row wrap">' + LEVELS.map(l => '<a class="btn small" href="#aitest/' + l + '">' + l + '</a>').join('') + '</div>' : '<div class="box warn">Needs the AI helper – connect it in <a href="#settings">⚙️ Settings</a>.</div>') + '</div>';
    if (hist.length) {
      h += '<h2>📈 Your history</h2><div class="card">' + hist.slice(0, 30).map((r, i) => '<div class="saved-word" data-hist="' + i + '"><div class="grow"><b>' + (r.mode === 'place' ? 'Placement → ' + r.level : r.level + ' ' + (r.mode === 'quick' ? 'quick' : r.mode === 'ai' ? 'speaking & writing' : 'full')) + '</b> <span class="hint">' + new Date(r.at).toLocaleDateString() + '</span></div><b style="color:' + (r.pass ? 'var(--ok)' : 'var(--bad)') + '">' + (r.mode === 'place' ? r.level : (r.pass ? 'PASS ' : 'FAIL ') + Math.round(r.score * 100) + '%') + '</b></div>').join('') + '</div>';
    }
    h += '<p class="hint" style="margin-top:16px">These are practice tests modeled on CEFR descriptors – a good real-world estimate, but not an official certificate. For an official result, the DELE or SIELE exams are the recognized ones.</p>';
    view.innerHTML = h;
  };

  VIEWS.test = function (lvl, mode) {
    const placement = lvl === 'place';
    if (!placement && !LEVELS.includes(lvl)) return go('tests');
    if (!window.TestBank || !window.TestBank.grammar) { toast('Test questions not found'); return go('tests'); }
    const st = { pages: placement ? buildPlacementBlock('A1') : buildTest(lvl, mode === 'quick'), i: 0, answers: {}, placeLvl: 0, placeResults: [], t0: Date.now() };
    onCleanup(() => TTS.stop());

    function header() {
      const total = st.pages.length, pct = Math.round(100 * st.i / total);
      return '<div class="topbar"><button class="back" data-x="quit">✕</button><div class="t"><b>' + (placement ? 'Placement test · ' + LEVELS[st.placeLvl] : lvl + ' ' + (mode === 'quick' ? 'quick test' : 'test')) + '</b><small>' + SECTIONS[st.pages[st.i].sec] + ' · ' + (st.i + 1) + ' / ' + total + '</small></div></div>' +
        '<div style="height:8px;background:#e7e3f3;border-radius:9px;overflow:hidden;margin-bottom:10px"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#6741d9,#339af0)"></div></div>';
    }
    function render() {
      const pg = st.pages[st.i];
      let h = header();
      if (pg.sec === 'reading') h += '<div class="card"><h3>' + esc(pg.passage.title) + '</h3><div style="white-space:pre-wrap;font-size:17px">' + esc(pg.passage.text) + '</div></div>';
      if (pg.sec === 'listening') {
        h += '<div class="card" style="text-align:center"><h3>🎧 ' + esc(pg.passage.title) + '</h3><p class="hint">Listen carefully – you can play it up to 2 times. The text is hidden, like in a real exam.</p>' +
          '<button class="btn" data-x="play" ' + (pg.plays >= 2 ? 'disabled' : '') + '>▶ Play (' + (2 - pg.plays) + ' left)</button></div>';
      }
      pg.items.forEach((q, k) => {
        h += '<div class="card"><p style="font-size:18px;margin-top:0"><b>' + esc(q.q) + '</b></p>' + q.opts.map((o, j) => {
          const sel = st.answers[st.i + '.' + k] === j;
          return '<button class="btn ' + (sel ? '' : 'alt') + ' block" style="justify-content:flex-start;text-align:left;margin:6px 0;font-weight:600" data-ans="' + k + '.' + j + '">' + esc(o) + '</button>';
        }).join('') + '</div>';
      });
      const done = pg.items.every((q, k) => st.answers[st.i + '.' + k] != null);
      h += '<div class="row" style="margin:12px 0 20px"><button class="btn alt" data-x="skip">Skip</button><button class="btn grow" data-x="next" ' + (done ? '' : 'disabled') + '>' + (st.i === st.pages.length - 1 ? 'Finish ✓' : 'Next ➜') + '</button></div>';
      view.innerHTML = h; window.scrollTo(0, 0);
    }
    async function play(pg) {
      if (pg.plays >= 2) return;
      pg.plays++; render();
      const rate = { A1: 0.85, A2: 0.9, B1: 0.95, B2: 1, C1: 1.05 }[pg.passage.lvl || lvl] || 1;
      for (const ln of pg.passage.lines) {
        if (location.hash.indexOf('#test') !== 0) return;
        await TTS.speak(ln.t, { pitch: ln.v === 'm' ? 0.85 : 1.2, rate, voiceIndex: ln.v === 'm' ? 1 : 0 });
        await sleep(350);
      }
    }
    function scorePages(pages, offset) {
      const bySec = {}; const wrong = [];
      pages.forEach((pg, pi) => pg.items.forEach((q, k) => {
        const s = bySec[pg.sec] = bySec[pg.sec] || { right: 0, total: 0 };
        const ans = st.answers[(pi + offset) + '.' + k];
        s.total++; if (ans === q.a) s.right++; else wrong.push({ q, ans, pg });
      }));
      return { bySec, wrong };
    }
    function next() {
      TTS.stop();
      if (st.i < st.pages.length - 1) { st.i++; render(); return; }
      if (placement) return placementStep();
      finish();
    }
    function placementStep() {
      // score the latest level block (the last 6 pages)
      const start = st.pages.findIndex(p => p.lvl === LEVELS[st.placeLvl]);
      const block = st.pages.slice(start);
      const { bySec } = scorePages(block, start);
      const right = Object.values(bySec).reduce((a, s) => a + s.right, 0), total = Object.values(bySec).reduce((a, s) => a + s.total, 0);
      st.placeResults.push({ lvl: LEVELS[st.placeLvl], right, total });
      const ok = right / total >= 0.67;
      if (ok && st.placeLvl < LEVELS.length - 1) {
        st.placeLvl++; st.pages = st.pages.concat(buildPlacementBlock(LEVELS[st.placeLvl])); st.i++; render(); return;
      }
      finishPlacement();
    }
    function finishPlacement() {
      markSeen(st.pages.map(p => p.src));
      scorePages(st.pages, 0).wrong.forEach(w => { const s = w.pg.src; window.__hablaHooks().addCard('test', { q: s.q, opts: s.opts, a: s.a, why: s.why || '', lvl: s.lvl }, 't:' + keyOf(s)); });
      const passedLv = st.placeResults.filter(r => r.right / r.total >= 0.67).map(r => r.lvl);
      const est = passedLv.length ? passedLv[passedLv.length - 1] : 'Below A1';
      const nextLv = LEVELS[Math.min(LEVELS.length - 1, LEVELS.indexOf(est) + 1)];
      const hist = store.get('testHistory', []);
      hist.unshift({ at: Date.now(), level: est, mode: 'place', score: 0, pass: est !== 'Below A1', detail: st.placeResults });
      store.set('testHistory', hist.slice(0, 200));
      let h = '<div class="topbar"><button class="back" data-x="home">‹</button><div class="t"><b>Placement result</b></div></div>';
      h += '<div class="hero" style="text-align:center"><div style="font-size:15px">Estimated level (grammar & vocabulary)</div><div style="font-size:52px;font-weight:900">' + esc(est) + '</div><div>' + esc(LEVEL_INFO[est] || '') + '</div></div>';
      h += '<div class="card">' + st.placeResults.map(r => '<div class="saved-word"><b>' + r.lvl + '</b><span>' + r.right + ' / ' + r.total + ' ' + (r.right / r.total >= 0.67 ? '✅' : '❌') + '</span></div>').join('') + '</div>';
      h += '<div class="box info">Next step: take the full <b>' + esc(est === 'Below A1' ? 'A1' : est) + '</b> test to confirm with reading & listening, then try <b>' + esc(est === 'Below A1' ? 'A1' : nextLv) + '</b>.</div>';
      h += '<a class="btn block" href="#tests">Back to tests</a>';
      view.innerHTML = h; bump('practiced');
    }
    function finish() {
      markSeen(st.pages.map(p => p.src));
      const { bySec, wrong } = scorePages(st.pages, 0);
      const right = Object.values(bySec).reduce((a, s) => a + s.right, 0), total = Object.values(bySec).reduce((a, s) => a + s.total, 0);
      const score = right / total;
      const secPass = Object.keys(bySec).every(k => bySec[k].right / bySec[k].total >= PASS_SECTION);
      const pass = score >= PASS_OVERALL && secPass;
      const mins = Math.max(1, Math.round((Date.now() - st.t0) / 60000));
      const hist = store.get('testHistory', []);
      hist.unshift({ at: Date.now(), level: lvl, mode: mode === 'quick' ? 'quick' : 'full', score, pass, sections: bySec });
      store.set('testHistory', hist.slice(0, 200));
      bump('practiced');
      wrong.filter(w => ['grammar', 'vocab'].includes(w.pg.sec)).forEach(w => { const s = w.pg.src; window.__hablaHooks().addCard('test', { q: s.q, opts: s.opts, a: s.a, why: s.why || '', lvl: s.lvl }, 't:' + keyOf(s)); });
      let h = '<div class="topbar"><button class="back" data-x="home">‹</button><div class="t"><b>' + lvl + ' result</b><small>' + mins + ' min</small></div></div>';
      h += '<div class="hero" style="text-align:center;background:' + (pass ? 'linear-gradient(135deg,#2b8a3e,#1098ad)' : 'linear-gradient(135deg,#495057,#364fc7)') + '"><div style="font-size:46px;font-weight:900">' + (pass ? 'PASS ✅' : 'NOT YET') + '</div><div style="font-size:22px">' + Math.round(score * 100) + '% · ' + right + ' / ' + total + ' correct</div>' +
        '<div style="font-size:14px;opacity:.9;margin-top:4px">Pass = 60% overall + at least 50% in every section</div></div>';
      h += '<div class="card">' + Object.keys(SECTIONS).filter(k => bySec[k]).map(k => {
        const s = bySec[k], p = s.right / s.total, ok = p >= PASS_SECTION;
        return '<div style="margin:8px 0"><div class="row"><b class="grow">' + SECTIONS[k] + '</b><span>' + s.right + '/' + s.total + ' ' + (ok ? '✅' : '❌') + '</span></div><div style="height:8px;background:#e7e3f3;border-radius:9px;overflow:hidden"><div style="height:100%;width:' + Math.round(p * 100) + '%;background:' + (ok ? '#2b8a3e' : '#e03131') + '"></div></div></div>';
      }).join('') + '</div>';
      if (pass && LEVELS.indexOf(lvl) < LEVELS.length - 1) h += '<div class="box ok">🎉 ¡Felicidades! You\'re solid at ' + lvl + '. Try the <a href="#test/' + LEVELS[LEVELS.indexOf(lvl) + 1] + '/full">' + LEVELS[LEVELS.indexOf(lvl) + 1] + ' test</a> next.</div>';
      if (!pass) h += '<div class="box tip">Review the mistakes below, practice for a few days, and retake it – you\'ll get different questions.</div>';
      if (wrong.length) {
        h += '<h2>🔍 Review your mistakes (' + wrong.length + ')</h2>';
        wrong.forEach(w => {
          h += '<div class="card"><p style="margin-top:0"><b>' + esc(w.q.q) + '</b></p>' + (w.pg.passage ? '<p class="hint">from: ' + esc(w.pg.passage.title) + '</p>' : '') +
            (w.ans != null ? '<p>❌ You: ' + esc(w.q.opts[w.ans]) + '</p>' : '<p>⏭ Skipped</p>') + '<p>✅ Answer: <b>' + esc(w.q.opts[w.q.a]) + '</b></p>' + (w.q.why ? '<p class="hint">' + esc(w.q.why) + '</p>' : '') + '</div>';
        });
      }
      const lp = st.pages.filter(p => p.sec === 'listening');
      if (lp.length) h += '<h2>🎧 Listening transcripts</h2>' + lp.map(p => '<div class="card"><b>' + esc(p.passage.title) + '</b>' + p.passage.lines.map(l => '<p style="margin:4px 0">' + tappable(l.t, {}) + '</p>').join('') + '</div>').join('');
      h += '<a class="btn block" href="#tests" style="margin-bottom:20px">Back to tests</a>';
      view.innerHTML = h; window.scrollTo(0, 0);
    }
    view.onclick = e => {
      const a = e.target.closest('[data-ans]');
      if (a) { const [k, j] = a.dataset.ans.split('.').map(Number); st.answers[st.i + '.' + k] = j; const y = window.scrollY; render(); window.scrollTo(0, y); return; }
      const x = e.target.closest('[data-x]'); if (!x) return;
      const act = x.dataset.x;
      if (act === 'play') play(st.pages[st.i]);
      if (act === 'next') next();
      if (act === 'skip') next();
      if (act === 'home') go('tests');
      if (act === 'quit' && confirm('Leave this test? Your answers won\'t be saved.')) go('tests');
    };
    render();
  };

  /* =========================================================
     START
     ========================================================= */
  function handleShare() {
    const q = new URLSearchParams(location.search);
    const shared = [q.get('url'), q.get('text'), q.get('title')].filter(Boolean).join(' ');
    if (!shared) return;
    const m = shared.match(/https?:\/\/\S+/); const id = ytId(m ? m[0] : shared);
    history.replaceState(null, '', location.pathname + (id ? '#video/id/' + id : '#videos'));
    if (id) addMyVideo(id, q.get('title') || 'Shared video');
  }
  // Shared tools for practice.js (review, shadowing, sprints, dictation, daily plan, AI tests)
  window.HablaApp = { VIEWS, TTS, listen, stopListening, micError, openSheet, closeSheet, tappable, lightWords, toast, store, esc, go, route, onCleanup, bump, sayCheck, AI, S, saveS, shuffle, sleep, $, $$, view, LEVELS, LEVEL_INFO, Rec };
  const H = () => window.HablaPractice || { addCard() {}, removeCard() {}, markTask() {} };
  window.__hablaHooks = H;
  function init() { handleShare(); route(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
