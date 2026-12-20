(function () {
  "use strict";
  var COURSES = window.COURSES || [];
  var app = document.getElementById("app");
  var KEY = "parle-progress-v1";
  var INTERVALS = [0, 1, 2, 4, 8, 16]; // days per Leitner box
  var DAY = 86400000;

  /* ---------- storage ---------- */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) { s.dialogs = s.dialogs || {}; s.settings = s.settings || {}; return s; } } catch (e) {}
    return { items: {}, xp: 0, streak: { last: "", count: 0 }, dialogs: {}, settings: {} };
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function ikey(c, u, i) { return c.id + ":" + u.id + ":" + i.id; }
  function rec(c, u, i) { return state.items[ikey(c, u, i)]; }
  function today() { return new Date().toISOString().slice(0, 10); }
  function bumpStreak() {
    var t = today(), s = state.streak;
    if (s.last === t) return;
    var y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    s.count = s.last === y ? s.count + 1 : 1;
    s.last = t;
  }
  function grade(c, u, i, ok) {
    var k = ikey(c, u, i), r = state.items[k] || { box: 0, due: 0 };
    r.box = ok ? Math.min(5, r.box + 1) : 0;
    r.due = Date.now() + INTERVALS[r.box] * DAY;
    state.items[k] = r;
    if (ok) state.xp += 10;
    bumpStreak();
    save();
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function course(id) { return COURSES.filter(function (c) { return c.id === id; })[0]; }
  function unitOf(c, id) { return c.units.filter(function (u) { return u.id === id; })[0]; }
  function allItems(c) { var out = []; c.units.forEach(function (u) { u.items.forEach(function (i) { out.push({ c: c, u: u, i: i }); }); }); return out; }
  function mastered(c, u) { return u.items.filter(function (i) { var r = rec(c, u, i); return r && r.box >= 3; }).length; }
  function courseStats(c) { var all = allItems(c), m = 0, due = 0, now = Date.now(); all.forEach(function (x) { var r = rec(c, x.u, x.i); if (r && r.box >= 3) m++; if (r && r.due <= now) due++; }); return { total: all.length, mastered: m, due: due }; }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function tierTag(c) { return c.tier === "seed" ? '<span class="tag seed">Seed course</span>' : '<span class="tag draft">Draft: awaiting native review</span>'; }
  function banner(c) { return '<div class="banner ' + esc(c.tier) + '"><strong>' + (c.tier === "seed" ? "Early seed course." : "Draft content.") + "</strong> " + esc(c.tierNote) + "</div>"; }

  /* ---------- speech ---------- */
  var voices = [];
  function loadVoices() { if (window.speechSynthesis) voices = speechSynthesis.getVoices() || []; }
  if (window.speechSynthesis) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  function pickVoice(c) {
    var wanted = [c.speechLang].concat(c.speechFallback || []);
    for (var w = 0; w < wanted.length; w++) {
      var want = wanted[w].toLowerCase();
      var hit = voices.filter(function (v) { return v.lang.replace("_", "-").toLowerCase() === want; })[0] ||
        (want.length === 2 && voices.filter(function (v) { return v.lang.toLowerCase().indexOf(want) === 0; })[0]);
      if (hit) return { voice: hit, exact: w === 0 };
    }
    return null;
  }
  function speak(c, text, slow) {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ", "));
    var p = pickVoice(c);
    u.lang = c.speechLang;
    if (p) { u.voice = p.voice; u.lang = p.voice.lang; }
    u.rate = slow ? 0.6 : 0.9;
    speechSynthesis.speak(u);
  }
  function voiceNote(c) {
    if (!window.speechSynthesis) return "Your browser has no speech support, so audio is unavailable.";
    var p = pickVoice(c);
    if (!p) return "No matching voice is installed on this device, so audio may be unavailable or use a default voice.";
    if (!p.exact) return "No " + c.speechLang + " voice found. Using " + p.voice.lang + " instead, so the accent will differ.";
    return "";
  }

  /* ---------- views ---------- */
  function home() {
    var groups = {};
    COURSES.forEach(function (c) { (groups[c.language] = groups[c.language] || []).push(c); });
    var html = "<h1>Learn the dialect people actually speak.</h1>" +
      '<p class="lede">Textbook language gets you part way. These courses teach the words, sounds and habits of specific communities, starting with the ones nearest Louisiana.</p>' +
      '<div class="stats"><div><b>' + state.xp + '</b><span class="meter">XP</span></div><div><b>' + state.streak.count + '</b><span class="meter">day streak</span></div></div>';
    Object.keys(groups).forEach(function (lang) {
      html += "<h2>" + esc(lang) + "</h2><div class=\"grid\">";
      groups[lang].forEach(function (c) {
        var s = courseStats(c);
        html += '<a class="card" href="#/c/' + c.id + '"><div class="flag">' + c.flag + "</div><h3>" + esc(c.dialect) + "</h3>" +
          '<p class="muted small">' + esc(c.tagline) + "</p>" + tierTag(c) +
          '<div class="bar-prog" aria-hidden="true"><i style="width:' + pct(s.mastered, s.total) + '%"></i></div>' +
          '<div class="meter">' + s.mastered + " of " + s.total + " mastered" + (s.due ? " · " + s.due + " due" : "") + "</div></a>";
      });
      html += "</div>";
    });
    app.innerHTML = html;
  }

  function coursePage(c) {
    var s = courseStats(c);
    var html = '<div class="crumb"><a href="#/">← All courses</a></div><h1>' + c.flag + " " + esc(c.dialect) + "</h1>" +
      '<p class="lede">' + esc(c.tagline) + "</p>" + banner(c) +
      '<div class="row"><a class="btn" href="#/c/' + c.id + '/review">Review due' + (s.due ? " (" + s.due + ")" : "") + '</a>' +
      '<a class="btn alt" href="#/c/' + c.id + '/practice">Practice everything</a></div>' +
      "<h2>Conversations</h2><div class=\"words\">" + (c.dialogues || []).map(function (d) {
        var b = state.dialogs[c.id + ":" + d.id];
        return '<a class="card unit" href="#/c/' + c.id + "/d/" + d.id + '"><div><h3>' + esc(d.title) + '</h3><span class="muted small">' + esc(d.setting) + '</span></div><div class="meter">' + (b ? "best " + b : "new") + "</div></a>";
      }).join("") + "</div>" +
      (SR ? '<label class="small" style="display:block;margin-top:14px"><input type="checkbox" id="speakopt"' + (state.settings.speak ? " checked" : "") + '> Include speaking exercises in practice (uses your microphone; your browser may send audio to its speech service)</label>' : '<p class="small muted" style="margin-top:14px">Speaking exercises need a browser with speech recognition, such as Chrome or Edge.</p>') +
      "<h2>How this dialect differs</h2>";
    c.notes.forEach(function (n, idx) { html += "<details" + (idx === 0 ? " open" : "") + "><summary>" + esc(n.title) + "</summary><p>" + esc(n.body) + "</p></details>"; });
    html += "<h2>Units</h2><div class=\"words\">";
    c.units.forEach(function (u) {
      var m = mastered(c, u);
      html += '<a class="card unit" href="#/c/' + c.id + "/u/" + u.id + '"><div><h3>' + esc(u.title) + '</h3><span class="muted small">' + esc(u.blurb) + '</span></div><div class="meter">' + m + "/" + u.items.length + "</div></a>";
    });
    html += "</div>";
    app.innerHTML = html;
    var so = document.getElementById("speakopt"); if (so) so.onchange = function () { state.settings.speak = so.checked; save(); };
  }

  function unitPage(c, u) {
    var vn = voiceNote(c);
    var html = '<div class="crumb"><a href="#/c/' + c.id + '">← ' + esc(c.dialect) + "</a></div><h1>" + esc(u.title) + "</h1>" +
      '<p class="lede">' + esc(u.blurb) + "</p>" +
      '<div class="row"><a class="btn" href="#/c/' + c.id + "/u/" + u.id + '/practice">Practice this unit</a></div>' +
      (vn ? '<p class="small muted">🔈 ' + esc(vn) + "</p>" : "") +
      '<h2>Learn</h2><div class="words">';
    u.items.forEach(function (i, idx) {
      html += '<div class="word"><div><div class="t">' + esc(i.t) + "</div>" + (i.heard ? '<div class="heard">often heard: ' + esc(i.heard) + "</div>" : "") + '</div><div class="en">' + esc(i.en) + '</div>' +
        '<div class="row"><button class="spk" data-say="' + idx + '" aria-label="Listen to ' + esc(i.t) + '">🔊</button><button class="spk" data-slow="' + idx + '" aria-label="Listen slowly to ' + esc(i.t) + '">🐢</button></div>' +
        (i.note ? '<div class="note">' + esc(i.note) + "</div>" : "") + "</div>";
    });
    html += "</div>";
    app.innerHTML = html;
    app.querySelectorAll("[data-say]").forEach(function (b) { b.onclick = function () { speak(c, u.items[+b.dataset.say].t, false); }; });
    app.querySelectorAll("[data-slow]").forEach(function (b) { b.onclick = function () { speak(c, u.items[+b.dataset.slow].t, true); }; });
  }

  /* ---------- text matching ---------- */
  function strict(s) { return s.toLowerCase().normalize("NFC").replace(/\(e\)/g, "").replace(/\.\.\./g, "").replace(/[¿?¡!.,;:"…]/g, "").replace(/\s+/g, " ").trim(); }
  function plain(s) { return strict(s).normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function noArt(s) { return s.replace(/^(el|la|los|las|le|les|un|una|une)\s+|^l'/, ""); }
  function alts(t) { var out = []; t.split(/\s\/\s/).forEach(function (a) { out.push(a); if (/\(e\)/.test(a)) out.push(a.replace(/\(e\)/, "e")); }); return out; }
  function judge(t, input) {
    var inp = plain(input); if (!inp) return null;
    var best = null;
    alts(t).forEach(function (a) {
      if (plain(a) === inp || noArt(plain(a)) === noArt(inp)) best = strict(a) === strict(input) ? "exact" : (best === "exact" ? best : "accent");
    });
    return best;
  }
  function lev(a, b) { var m = [], i, j; for (i = 0; i <= a.length; i++) m[i] = [i]; for (j = 1; j <= b.length; j++) m[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length]; }
  function similar(a, b) { a = plain(a); b = plain(b); var L = Math.max(a.length, b.length) || 1; return 1 - lev(a, b) / L; }
  function bestSim(t, said) { return Math.max.apply(null, alts(t).map(function (a) { return similar(a, said); })); }

  var SPECIAL = { Spanish: ["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"], French: ["à", "â", "ç", "é", "è", "ê", "ë", "î", "ï", "ô", "û", "ù", "œ"] };
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;

  /* ---------- practice engine ---------- */
  function session(c, entries, title, backHref) {
    var chosen = shuffle(entries).slice(0, 10);
    var pool = allItems(c);
    var tasks = [];
    var speakOn = state.settings.speak && SR;
    chosen.forEach(function (e) {
      var kinds = ["mc-en2t", "mc-t2en", "type", "type"];
      if (window.speechSynthesis) kinds.push("listen-mc", "dictation");
      if (e.i.t.split(/\s+/).length >= 3 && alts(e.i.t)[0].indexOf("...") < 0) kinds.push("build", "build");
      if (speakOn) kinds.push("speak", "speak");
      tasks.push({ kind: kinds[Math.floor(Math.random() * kinds.length)], e: e });
    });
    if (chosen.length >= 4) tasks.splice(Math.min(3, tasks.length), 0, { kind: "match", es: shuffle(chosen).slice(0, Math.min(5, chosen.length)) });
    var total = chosen.length, done = 0, correct = 0, retried = {};
    if (!chosen.length) {
      app.innerHTML = '<div class="crumb"><a href="' + backHref + '">← Back</a></div><h1>' + esc(title) + '</h1><p class="lede">Nothing is due right now. Come back later, or practice a unit.</p>';
      return;
    }
    function head(label) {
      return '<div class="crumb"><a href="' + backHref + '">← Quit</a></div><div class="meter" style="margin-top:14px">' + esc(title) + " · " + Math.min(done, total) + " of " + total + ' done</div>' +
        '<div class="bar-prog" aria-hidden="true"><i style="width:' + pct(done, total) + '%"></i></div><div class="q"><div class="meter">' + label + "</div>";
    }
    function distractors(e, pick) {
      var seen = {}, out = [], p = shuffle(pool); seen[pick(e)] = 1;
      for (var k = 0; k < p.length && out.length < 3; k++) { var v = pick(p[k]); if (!seen[v]) { seen[v] = 1; out.push(v); } }
      return out;
    }
    // Records the result, shows feedback, and wires the Continue button.
    function resolve(e, ok, extra, keepPlace) {
      grade(c, e.u, e.i, ok); done++;
      if (ok) correct++;
      else { var rk = e.u.id + e.i.id; if (!retried[rk]) { retried[rk] = 1; tasks.push({ kind: "mc-t2en", e: e }); total++; } }
      var fb = app.querySelector(".fb");
      fb.innerHTML = (ok ? "<strong>Correct.</strong> " : "<strong>Not quite.</strong> ") + esc(e.i.t) + " = " + esc(e.i.en) + (extra ? " " + extra : "") +
        (e.i.note ? '<div class="small muted">' + esc(e.i.note) + "</div>" : "") +
        '<div class="row" style="margin-top:10px"><button class="btn" id="next">Continue</button><button class="btn alt" id="again">🔊 Hear it</button></div>';
      document.getElementById("next").focus();
      document.getElementById("next").onclick = next;
      document.getElementById("again").onclick = function () { speak(c, e.i.t, false); };
    }
    function playBtns(e) { return '<button class="btn" id="play">🔊 Play</button> <button class="btn alt" id="slow">🐢 Slow</button>'; }
    function wirePlay(e) { document.getElementById("play").onclick = function () { speak(c, e.i.t, false); }; document.getElementById("slow").onclick = function () { speak(c, e.i.t, true); }; }

    function mc(task) {
      var e = task.e, listen = task.kind === "listen-mc", en2t = task.kind === "mc-en2t";
      var answer = en2t ? e.i.t : e.i.en, pick = en2t ? function (x) { return x.i.t; } : function (x) { return x.i.en; };
      var opts = shuffle([answer].concat(distractors(e, pick)));
      app.innerHTML = head(listen ? "Listen, then choose the meaning" : en2t ? "How do you say this?" : "What does this mean?") +
        '<div class="prompt">' + (listen ? playBtns(e) : esc(en2t ? e.i.en : e.i.t)) + "</div>" +
        '<div class="opts">' + opts.map(function (o, n) { return '<button class="opt" data-o="' + n + '">' + (n + 1) + ". " + esc(o) + "</button>"; }).join("") + '</div><div class="fb" aria-live="polite"></div></div>';
      if (listen) { wirePlay(e); speak(c, e.i.t, false); }
      var answered = false;
      function choose(btn) {
        if (answered) return; answered = true;
        var ok = opts[+btn.dataset.o] === answer;
        app.querySelectorAll(".opt").forEach(function (b) { b.disabled = true; if (opts[+b.dataset.o] === answer) b.classList.add("right"); });
        if (!ok) btn.classList.add("wrong");
        resolve(e, ok);
      }
      app.querySelectorAll(".opt").forEach(function (b) { b.onclick = function () { choose(b); }; });
      window.onkeydown = function (ev) { var n = parseInt(ev.key, 10); if (!answered && n >= 1 && n <= opts.length) choose(app.querySelector('[data-o="' + (n - 1) + '"]')); };
    }

    function typed(task) {
      var e = task.e, dict = task.kind === "dictation";
      var chars = (SPECIAL[c.language] || []).map(function (ch) { return '<button type="button" class="chr" data-ch="' + ch + '" aria-label="insert ' + ch + '">' + ch + "</button>"; }).join("");
      app.innerHTML = head(dict ? "Listen and type what you hear" : "Type it in " + esc(c.language)) +
        '<div class="prompt">' + (dict ? playBtns(e) : esc(e.i.en)) + "</div>" +
        '<form id="f"><input id="inp" class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" lang="' + esc(c.speechLang) + '">' +
        '<div class="chars">' + chars + '</div><div class="row" style="margin-top:12px"><button class="btn" type="submit">Check</button><button class="btn alt" type="button" id="idk">I don\'t know</button></div></form><div class="fb" aria-live="polite"></div></div>';
      var inp = document.getElementById("inp"); inp.focus();
      if (dict) { wirePlay(e); speak(c, e.i.t, false); }
      app.querySelectorAll(".chr").forEach(function (b) { b.onclick = function () { var p = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, p) + b.dataset.ch + inp.value.slice(inp.selectionEnd || p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); }; });
      var finished = false;
      function lock() { finished = true; inp.disabled = true; app.querySelectorAll("form .btn, .chr").forEach(function (b) { b.disabled = true; }); }
      document.getElementById("f").onsubmit = function (ev) {
        ev.preventDefault(); if (finished) return;
        var r = judge(e.i.t, inp.value); if (r === null && !inp.value.trim()) return;
        lock();
        resolve(e, !!r, r === "accent" ? "Right, but watch the accents or spelling." : "");
      };
      document.getElementById("idk").onclick = function () { if (!finished) { lock(); resolve(e, false); } };
    }

    function build(task) {
      var e = task.e, words = alts(e.i.t)[0].replace(/\.\.\./g, "").split(/\s+/).filter(Boolean), target = words.map(plain);
      var others = shuffle(pool.filter(function (x) { return x.i !== e.i && x.i.t.indexOf("...") < 0; })).slice(0, 4).map(function (x) { return x.i.t.split(/\s+/)[0]; });
      var extra = others.filter(function (w) { return target.indexOf(plain(w)) < 0; }).slice(0, 2);
      var tiles = shuffle(words.concat(extra)), picked = [];
      function paint() {
        app.innerHTML = head("Build the sentence") + '<div class="prompt">' + esc(e.i.en) + "</div>" +
          '<div class="slot" aria-label="Your sentence">' + (picked.length ? picked.map(function (ix, n) { return '<button class="tile on" data-un="' + n + '">' + esc(tiles[ix]) + "</button>"; }).join("") : '<span class="muted small">Tap the words in order</span>') + "</div>" +
          '<div class="bank">' + tiles.map(function (w, ix) { return '<button class="tile" data-ix="' + ix + '"' + (picked.indexOf(ix) >= 0 ? " disabled" : "") + ">" + esc(w) + "</button>"; }).join("") + "</div>" +
          '<div class="row" style="margin-top:12px"><button class="btn" id="chk"' + (picked.length ? "" : " disabled") + '>Check</button><button class="btn alt" id="clr">Clear</button></div><div class="fb" aria-live="polite"></div></div>';
        app.querySelectorAll("[data-ix]").forEach(function (b) { b.onclick = function () { picked.push(+b.dataset.ix); paint(); }; });
        app.querySelectorAll("[data-un]").forEach(function (b) { b.onclick = function () { picked.splice(+b.dataset.un, 1); paint(); }; });
        document.getElementById("clr").onclick = function () { picked = []; paint(); };
        document.getElementById("chk").onclick = function () {
          var got = picked.map(function (ix) { return tiles[ix]; }).join(" ");
          var ok = judge(e.i.t, got) !== null;
          app.querySelectorAll(".tile, .btn").forEach(function (b) { b.disabled = true; });
          resolve(e, ok);
        };
      }
      paint();
    }

    function match(task) {
      var es = task.es, left = shuffle(es), right = shuffle(es), sel = null, solved = {}, slips = {};
      function paint() {
        app.innerHTML = head("Match each phrase with its meaning") +
          '<div class="pairs"><div>' + left.map(function (x, n) { return '<button class="opt m" data-l="' + n + '"' + (solved[x.i.id + x.u.id] ? " disabled" : "") + (sel === n ? ' aria-pressed="true"' : "") + ">" + esc(x.i.t) + "</button>"; }).join("") +
          "</div><div>" + right.map(function (x, n) { return '<button class="opt m" data-r="' + n + '"' + (solved[x.i.id + x.u.id] ? " disabled" : "") + ">" + esc(x.i.en) + "</button>"; }).join("") + '</div></div><div class="fb" aria-live="polite"></div></div>';
        app.querySelectorAll("[data-l]").forEach(function (b) { b.onclick = function () { sel = +b.dataset.l; speak(c, left[sel].i.t, false); paint(); }; });
        app.querySelectorAll("[data-r]").forEach(function (b) { b.onclick = function () {
          if (sel === null) return;
          var L = left[sel], R = right[+b.dataset.r];
          if (L === R) { solved[L.i.id + L.u.id] = 1; sel = null; if (Object.keys(solved).length === es.length) { finishMatch(); return; } paint(); }
          else { slips[L.i.id + L.u.id] = 1; slips[R.i.id + R.u.id] = 1; b.classList.add("wrong"); app.querySelector(".fb").textContent = "Not a match. Try again."; sel = null; setTimeout(paint, 500); }
        }; });
      }
      function finishMatch() {
        es.forEach(function (x) { grade(c, x.u, x.i, !slips[x.i.id + x.u.id]); });
        var clean = es.filter(function (x) { return !slips[x.i.id + x.u.id]; }).length;
        app.innerHTML = head("Matching complete") + '<p><strong>' + clean + " of " + es.length + "</strong> matched with no mistakes.</p>" + '<div class="fb"><button class="btn" id="next">Continue</button></div></div>';
        document.getElementById("next").focus(); document.getElementById("next").onclick = next;
      }
      paint();
    }

    function speakTask(task) {
      var e = task.e;
      app.innerHTML = head("Say it out loud") + '<div class="prompt">' + esc(alts(e.i.t)[0]) + '<div class="small muted" style="margin-top:6px">' + esc(e.i.en) + "</div></div>" +
        '<div class="row">' + playBtns(e) + '<button class="btn" id="mic">🎤 Say it</button><button class="btn alt" id="skip">Skip</button></div><div class="fb" aria-live="polite"></div></div>';
      wirePlay(e); speak(c, e.i.t, false);
      var busy = false;
      document.getElementById("skip").onclick = function () { done++; next(); };
      document.getElementById("mic").onclick = function () {
        if (busy) return; busy = true;
        var fb = app.querySelector(".fb"); fb.textContent = "Listening… (your browser may ask for microphone permission)";
        var r = new SR(); r.lang = c.speechLang; r.maxAlternatives = 3; r.interimResults = false;
        r.onresult = function (ev) {
          var heard = ev.results[0][0].transcript, sim = bestSim(e.i.t, heard);
          resolve(e, sim >= 0.7, 'You said "' + esc(heard) + '" (' + Math.round(sim * 100) + "% match).");
        };
        r.onerror = function () { busy = false; fb.innerHTML = "Couldn't hear you. Check microphone permission and try again, or skip."; };
        r.onnomatch = r.onend = function () { busy = false; };
        try { r.start(); } catch (x) { busy = false; fb.textContent = "Speech recognition couldn't start."; }
      };
    }

    function next() {
      window.onkeydown = null;
      if (!tasks.length) return finish();
      var t = tasks.shift();
      if (t.kind === "match") match(t);
      else if (t.kind === "type" || t.kind === "dictation") typed(t);
      else if (t.kind === "build") build(t);
      else if (t.kind === "speak") speakTask(t);
      else mc(t);
    }
    function finish() {
      window.onkeydown = null;
      app.innerHTML = '<div class="crumb"><a href="' + backHref + '">← Back</a></div><h1>Session complete</h1>' +
        '<div class="stats"><div><b>' + correct + "/" + Math.max(done, 1) + '</b><span class="meter">correct answers</span></div><div><b>' + state.xp + '</b><span class="meter">total XP</span></div><div><b>' + state.streak.count + '</b><span class="meter">day streak</span></div></div>' +
        '<div class="row"><a class="btn" href="' + backHref + '">Done</a><button class="btn alt" id="more">Another round</button></div>';
      document.getElementById("more").onclick = function () { route(); };
    }
    next();
  }

  /* ---------- conversations ---------- */
  function conversation(c, d) {
    var back = "#/c/" + c.id, step = 0, log = [], firstTry = 0, choices = d.turns.filter(function (t) { return t.choices; }).length, slipped = false;
    function bubble(x) {
      if (x.k === "them") return '<div class="msg them"><div><div class="line">' + esc(x.t) + '</div><div class="small muted">' + esc(x.en) + '</div></div><button class="spk" data-say="' + esc(x.t) + '" aria-label="Listen">🔊</button></div>';
      if (x.k === "me") return '<div class="msg me"><div><div class="line">' + esc(x.t) + '</div><div class="small muted">' + esc(x.en) + "</div></div></div>";
      if (x.k === "hint") return '<div class="msg hint small muted">' + esc(x.en) + "</div>";
      return '<div class="msg why small">' + esc(x.t) + "</div>";
    }
    function paint() {
      while (step < d.turns.length && !d.turns[step].choices) {
        var t = d.turns[step++];
        log.push(t.who === "them" ? { k: "them", t: t.t, en: t.en } : { k: "hint", en: t.en });
      }
      var turn = d.turns[step], html = '<div class="crumb"><a href="' + back + '">← ' + esc(c.dialect) + "</a></div><h1>" + esc(d.title) + '</h1><p class="lede">' + esc(d.setting) + "</p>" +
        '<div class="chat" aria-live="polite">' + log.map(bubble).join("") + "</div>";
      if (turn) {
        html += '<div class="opts" style="margin-top:14px">' + shuffle(turn.choices.map(function (ch, i) { return { ch: ch, i: i }; })).map(function (o, n) { return '<button class="opt" data-c="' + o.i + '"><span lang="' + esc(c.speechLang) + '">' + esc(o.ch.t) + '</span><span class="small muted"> · ' + esc(o.ch.en) + "</span></button>"; }).join("") + "</div>";
      } else {
        var score = firstTry + "/" + choices, key = c.id + ":" + d.id, best = Math.max(state.dialogs[key] || 0, firstTry);
        state.dialogs[key] = best; save();
        html += '<div class="banner"><strong>Conversation complete.</strong> You chose the best reply first try on ' + score + ' turns.</div><div class="row"><a class="btn" href="' + back + '">Done</a><button class="btn alt" id="again">Play again</button></div>';
      }
      app.innerHTML = html;
      var chat = app.querySelector(".chat"); if (chat) chat.scrollTop = chat.scrollHeight;
      app.querySelectorAll("[data-say]").forEach(function (b) { b.onclick = function () { speak(c, b.dataset.say, false); }; });
      var last = log.filter(function (x) { return x.k === "them"; }).pop();
      if (turn && last && log[log.length - 1] === last) speak(c, last.t, false);
      app.querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () {
        var ch = turn.choices[+b.dataset.c];
        if (ch.ok) { if (!slipped) { firstTry++; state.xp += 15; bumpStreak(); save(); } slipped = false; log.push({ k: "me", t: ch.t, en: ch.en }); step++; }
        else { slipped = true; log.push({ k: "why", t: "✗ " + ch.t + " — " + ch.why }); }
        paint();
      }; });
      var again = document.getElementById("again"); if (again) again.onclick = function () { route(); };
    }
    paint();
  }

  function dueEntries(c) { var now = Date.now(); return allItems(c).filter(function (x) { var r = rec(c, x.u, x.i); return r && r.due <= now; }); }

  function about() {
    app.innerHTML = '<div class="crumb"><a href="#/">← Courses</a></div><h1>About Parlé</h1>' +
      '<p class="lede">Parlé teaches English speakers four dialects: Mexican Spanish, Dominican Spanish, Québécois French and Louisiana French.</p>' +
      "<h2>How honest the content is</h2><p>Each course carries a status badge. <strong>Draft</strong> means written from general knowledge and not yet checked by a native speaker. <strong>Seed</strong> means the course is very early and has particular gaps (see its banner). Content only earns a verified status after a fluent speaker reviews it.</p>" +
      "<h2>Audio</h2><p>Audio uses your device's built-in computer voices, which are not Dominican or Louisianan speakers. Recordings by real speakers are the next priority, especially for Louisiana French, where no computer voice exists.</p>" +
      "<h2>Your data</h2><p>Progress is saved in this browser only. There are no accounts and nothing is sent anywhere.</p>" +
      '<div class="row"><button class="btn alt" id="reset">Reset my progress</button></div>' +
      "<h2>Related</h2><p><a href=\"https://wbp318.github.io/LA-Interpreter-Hub-Website-fork/\">Louisiana Interpreters Hub</a>: resources for professional interpreters, including a multilingual glossary and a French immersion research brief.</p>";
    document.getElementById("reset").onclick = function () {
      if (confirm("Erase all progress in this browser?")) { state = { items: {}, xp: 0, streak: { last: "", count: 0 }, dialogs: {}, settings: {} }; save(); route(); }
    };
  }

  /* ---------- router ---------- */
  function route() {
    window.onkeydown = null;
    if (window.speechSynthesis) speechSynthesis.cancel();
    var p = (location.hash || "#/").replace(/^#\/?/, "").split("/");
    var c = p[0] === "c" ? course(p[1]) : null;
    if (p[0] === "about") about();
    else if (c && p[2] === "u" && unitOf(c, p[3])) {
      var u = unitOf(c, p[3]);
      if (p[4] === "practice") session(c, u.items.map(function (i) { return { c: c, u: u, i: i }; }), u.title, "#/c/" + c.id + "/u/" + u.id);
      else unitPage(c, u);
    }
    else if (c && p[2] === "d" && (c.dialogues || []).filter(function (d) { return d.id === p[3]; })[0]) conversation(c, c.dialogues.filter(function (d) { return d.id === p[3]; })[0]);
    else if (c && p[2] === "review") session(c, dueEntries(c), "Review due", "#/c/" + c.id);
    else if (c && p[2] === "practice") session(c, allItems(c), "Practice everything", "#/c/" + c.id);
    else if (c) coursePage(c);
    else home();
    document.title = "Parlé: Learn the dialects";
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  document.getElementById("theme").onclick = function () {
    var cur = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var nxt = cur === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nxt;
    try { localStorage.setItem("parle-theme", nxt); } catch (e) {}
  };
  route();
})();
