(function () {
  "use strict";
  var COURSES = window.COURSES || [];
  var app = document.getElementById("app");
  var KEY = "parle-progress-v1";
  var INTERVALS = [0, 1, 2, 4, 8, 16]; // days per Leitner box
  var DAY = 86400000;

  /* ---------- storage ---------- */
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) return s; } catch (e) {}
    return { items: {}, xp: 0, streak: { last: "", count: 0 } };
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
      "<h2>How this dialect differs</h2>";
    c.notes.forEach(function (n, idx) { html += "<details" + (idx === 0 ? " open" : "") + "><summary>" + esc(n.title) + "</summary><p>" + esc(n.body) + "</p></details>"; });
    html += "<h2>Units</h2><div class=\"words\">";
    c.units.forEach(function (u) {
      var m = mastered(c, u);
      html += '<a class="card unit" href="#/c/' + c.id + "/u/" + u.id + '"><div><h3>' + esc(u.title) + '</h3><span class="muted small">' + esc(u.blurb) + '</span></div><div class="meter">' + m + "/" + u.items.length + "</div></a>";
    });
    html += "</div>";
    app.innerHTML = html;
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

  /* ---------- practice engine ---------- */
  function session(c, entries, title, backHref) {
    var queue = shuffle(entries).slice(0, 12);
    var total = queue.length, done = 0, correct = 0, retried = {};
    if (!total) {
      app.innerHTML = '<div class="crumb"><a href="' + backHref + '">← Back</a></div><h1>' + esc(title) + '</h1><p class="lede">Nothing is due right now. Come back later, or practice a unit.</p>';
      return;
    }
    var pool = allItems(c);
    function distractors(entry, pickFn) {
      var seen = {}, out = [], p = shuffle(pool);
      seen[pickFn(entry)] = 1;
      for (var k = 0; k < p.length && out.length < 3; k++) { var v = pickFn(p[k]); if (!seen[v]) { seen[v] = 1; out.push(v); } }
      return out;
    }
    function next() {
      if (!queue.length) return finish();
      var e = queue.shift();
      var type = ["en2t", "t2en", "listen"][Math.floor(Math.random() * 3)];
      if (type === "listen" && !window.speechSynthesis) type = "t2en";
      var prompt, answer, pick;
      if (type === "en2t") { prompt = e.i.en; answer = e.i.t; pick = function (x) { return x.i.t; }; }
      else { prompt = type === "listen" ? "Listen, then choose the meaning" : e.i.t; answer = e.i.en; pick = function (x) { return x.i.en; }; }
      var opts = shuffle([answer].concat(distractors(e, pick)));
      var label = type === "en2t" ? "How do you say this?" : type === "t2en" ? "What does this mean?" : "Audio";
      app.innerHTML = '<div class="crumb"><a href="' + backHref + '">← Quit</a></div><div class="meter" style="margin-top:14px">' + esc(title) + " · " + done + " of " + total + ' done</div>' +
        '<div class="bar-prog" aria-hidden="true"><i style="width:' + pct(done, total) + '%"></i></div>' +
        '<div class="q"><div class="meter">' + label + '</div><div class="prompt">' + (type === "listen" ? '<button class="btn" id="play">🔊 Play</button> <button class="btn alt" id="slow">🐢 Slow</button>' : esc(prompt)) + "</div>" +
        '<div class="opts">' + opts.map(function (o, n) { return '<button class="opt" data-o="' + n + '">' + (n + 1) + ". " + esc(o) + "</button>"; }).join("") + "</div>" +
        '<div class="fb" aria-live="polite"></div></div>';
      var answered = false;
      if (type === "listen") {
        document.getElementById("play").onclick = function () { speak(c, e.i.t, false); };
        document.getElementById("slow").onclick = function () { speak(c, e.i.t, true); };
        speak(c, e.i.t, false);
      } else if (type === "t2en") {
        // let learners hear the target phrase too
      }
      function choose(btn) {
        if (answered) return; answered = true;
        var ok = opts[+btn.dataset.o] === answer;
        grade(c, e.u, e.i, ok);
        done++;
        if (ok) correct++;
        else if (!retried[e.i.id + e.u.id]) { retried[e.i.id + e.u.id] = 1; queue.push(e); total++; }
        app.querySelectorAll(".opt").forEach(function (b) { b.disabled = true; if (opts[+b.dataset.o] === answer) b.classList.add("right"); });
        if (!ok) btn.classList.add("wrong");
        var fb = app.querySelector(".fb");
        fb.innerHTML = (ok ? "<strong>Correct.</strong> " : "<strong>Not quite.</strong> ") + esc(e.i.t) + " = " + esc(e.i.en) +
          (e.i.note ? '<div class="small muted">' + esc(e.i.note) + "</div>" : "") +
          '<div class="row" style="margin-top:10px"><button class="btn" id="next">Continue</button><button class="btn alt" id="again">🔊 Hear it</button></div>';
        document.getElementById("next").focus();
        document.getElementById("next").onclick = next;
        document.getElementById("again").onclick = function () { speak(c, e.i.t, false); };
      }
      app.querySelectorAll(".opt").forEach(function (b) { b.onclick = function () { choose(b); }; });
      window.onkeydown = function (ev) {
        if (ev.target && /INPUT|TEXTAREA/.test(ev.target.tagName)) return;
        var n = parseInt(ev.key, 10);
        if (!answered && n >= 1 && n <= opts.length) choose(app.querySelector('[data-o="' + (n - 1) + '"]'));
      };
    }
    function finish() {
      window.onkeydown = null;
      app.innerHTML = '<div class="crumb"><a href="' + backHref + '">← Back</a></div><h1>Session complete</h1>' +
        '<div class="stats"><div><b>' + correct + "/" + done + '</b><span class="meter">correct answers</span></div><div><b>' + state.xp + '</b><span class="meter">total XP</span></div><div><b>' + state.streak.count + '</b><span class="meter">day streak</span></div></div>' +
        '<div class="row"><a class="btn" href="' + backHref + '">Done</a><button class="btn alt" id="more">Another round</button></div>';
      document.getElementById("more").onclick = function () { route(); };
    }
    next();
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
      if (confirm("Erase all progress in this browser?")) { state = { items: {}, xp: 0, streak: { last: "", count: 0 } }; save(); route(); }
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
