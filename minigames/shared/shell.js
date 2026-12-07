/* Mini-game shell: everything the games share, so each game is only its own gameplay.
   - loads a unit's bank from ../banks/<name>.js  (?bank=MYP1_T1)
   - filters items by lesson                       (?lessons=1-6  or  ?lessons=2,5,7)
   - night / projector mode                        (?mode=projector, or press P)
   - calm mode for reduced motion                  (?calm=1, or the device setting)
   - title screen, hint box, results screen with best score and a result code students can hand in
   No network calls. No student data leaves the device. */
(function () {
  var params = new URLSearchParams(location.search);
  var root = document.documentElement;
  var BANK_RE = /^[A-Za-z0-9_-]+$/;

  var Shell = {
    params: params,
    calm: params.get('calm') === '1' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches),

    /* Called from a <script> in index.html, before game.js. Writes the bank's <script> tag. */
    loadBank: function (fallback) {
      var b = params.get('bank') || fallback || 'MYP1_T1';
      if (!BANK_RE.test(b)) b = fallback || 'MYP1_T1';
      Shell.bankName = b;
      document.write('<script src="../banks/' + b + '.js"><\/script>');
    },

    /* Lessons filter: returns a test function. */
    lessonTest: (function () {
      var raw = (params.get('lessons') || '').replace(/\s/g, '');
      if (!raw) return function () { return true; };
      var keep = {};
      raw.split(',').forEach(function (part) {
        var m = part.match(/^(\d+)(?:-(\d+))?$/);
        if (!m) return;
        var a = +m[1], z = m[2] ? +m[2] : a;
        for (var i = Math.min(a, z); i <= Math.max(a, z); i++) keep[i] = true;
      });
      return function (item) { return item.lesson == null || !!keep[item.lesson]; };
    })(),

    items: function (kind) {
      var B = window.BANK || {};
      return (B[kind] || []).filter(Shell.lessonTest);
    },

    /* ---------- small helpers ---------- */
    shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    $: function (sel, el) { return (el || document).querySelector(sel); },
    $$: function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); },
    say: function (text) { var live = document.getElementById('live'); if (live) { live.textContent = ''; setTimeout(function () { live.textContent = text; }, 30); } },

    toggleMode: function () {
      root.classList.toggle('projector');
      try { localStorage.setItem('tides:mode', root.classList.contains('projector') ? 'projector' : 'night'); } catch (e) {}
      document.dispatchEvent(new CustomEvent('modechange'));
    },
    color: function (name) { return getComputedStyle(root).getPropertyValue('--' + name).trim(); },

    /* ---------- screens ---------- */
    app: function () { return document.getElementById('app'); },

    /* opts: { id, title, place, host, how: [..], needs: ['groups'], extra: html, onStart: fn(form) } */
    title: function (opts) {
      Shell.game = opts;
      var B = window.BANK;
      var app = Shell.app();
      if (!B) {
        app.innerHTML = '<div class="panel shell-card"><h1>No question bank</h1><p>The bank <code>' + Shell.esc(Shell.bankName) +
          '</code> didn’t load. Check the name after <code>?bank=</code> matches a file in <code>minigames/banks/</code>.</p></div>';
        return;
      }
      var missing = (opts.needs || []).filter(function (k) { return !Shell.items(k).length; });
      var anyOk = (opts.needs || []).length === 0 || missing.length < (opts.needs || []).length;
      var lessons = params.get('lessons');
      app.innerHTML =
        '<div class="panel shell-card title-card">' +
          '<span class="tag">' + Shell.esc(B.course) + ' · ' + Shell.esc(B.unit) + (lessons ? ' · lessons ' + Shell.esc(lessons) : '') + '</span>' +
          '<h1>' + Shell.esc(opts.title) + '</h1>' +
          (opts.place ? '<p class="place">' + Shell.esc(opts.place) + (opts.host ? ' <span class="muted">· hosted by ' + Shell.esc(opts.host) + '</span>' : '') + '</p>' : '') +
          '<ol class="how">' + (opts.how || []).map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ol>' +
          (opts.extra || '') +
          (anyOk ? '' : '<p class="bad">This bank has no <b>' + missing.join(', ') + '</b> items' + (lessons ? ' for these lessons' : '') + ', so this game can’t run on it.</p>') +
          '<div class="row"><button class="btn" id="startBtn"' + (anyOk ? '' : ' disabled') + '>Start</button>' +
          '<a class="btn ghost" href="../index.html' + location.search + '">All games</a></div>' +
        '</div>';
      var s = Shell.$('#startBtn');
      if (s) s.onclick = function () { opts.onStart(app.querySelector('.title-card')); };
      if (opts.afterRender) opts.afterRender(app);
      if (s && !s.disabled) s.focus();
    },

    /* Hint box: a nudge first, then where to look. Never the answer. */
    hintHtml: function (hint, src) {
      if (!hint && !src) return '';
      return '<details class="hint"><summary>Hint</summary>' + (hint ? '<p>' + Shell.esc(hint) + '</p>' : '') +
        (src ? '<p class="muted">Look in: ' + Shell.esc(src) + '</p>' : '') + '</details>';
    },

    /* Results. r: { score, max, stars (0–3), lines: [html], missed: [{text, answer, src}] , again: fn } */
    results: function (r) {
      var g = Shell.game, B = window.BANK;
      var key = 'tides:best:' + g.id + ':' + B.id + ':' + (params.get('lessons') || 'all');
      var best = 0; try { best = +localStorage.getItem(key) || 0; } catch (e) {}
      var isBest = r.score > best;
      if (isBest) { try { localStorage.setItem(key, r.score); } catch (e) {} best = r.score; }
      var code = Shell.resultCode({ g: g.id, b: B.id, l: params.get('lessons') || '', s: r.score, m: r.max || 0, st: r.stars || 0 });
      var stars = '';
      for (var i = 0; i < 3; i++) stars += '<span class="star' + (i < (r.stars || 0) ? ' on' : '') + '" aria-hidden="true">★</span>';
      Shell.app().innerHTML =
        '<div class="panel shell-card results">' +
          '<span class="tag">' + Shell.esc(g.title) + ' · results</span>' +
          '<div class="stars" role="img" aria-label="' + (r.stars || 0) + ' of 3 stars">' + stars + '</div>' +
          '<h1><span class="mono">' + r.score + '</span> points' + (isBest ? ' <span class="newbest">new best</span>' : '') + '</h1>' +
          '<p class="muted">Best on this device: <span class="mono">' + best + '</span></p>' +
          (r.lines || []).map(function (l) { return '<p>' + l + '</p>'; }).join('') +
          (r.missed && r.missed.length ? '<h3>Worth another look</h3><ul class="missed">' + r.missed.map(function (m) {
            return '<li><b>' + Shell.esc(m.text) + '</b>' + (m.answer ? ' → ' + Shell.esc(m.answer) : '') + (m.src ? ' <span class="muted">(' + Shell.esc(m.src) + ')</span>' : '') + '</li>';
          }).join('') + '</ul>' : '') +
          '<div class="code-box"><label for="rcode">Result code: paste this into your homework post to show you played</label>' +
          '<div class="row"><input id="rcode" class="mono" readonly value="' + code + '"><button class="btn ghost" id="copyBtn">Copy</button></div></div>' +
          (B.soi ? '<p class="soi"><span class="tag">Why this matters</span><br>' + Shell.esc(B.soi) + '</p>' : '') +
          '<div class="row"><button class="btn" id="againBtn">Play again</button><a class="btn ghost" href="../index.html' + location.search + '">All games</a></div>' +
        '</div>';
      Shell.$('#copyBtn').onclick = function () {
        var inp = Shell.$('#rcode'); inp.select();
        var done = function () { Shell.$('#copyBtn').textContent = 'Copied'; };
        if (navigator.clipboard) navigator.clipboard.writeText(inp.value).then(done, function () { document.execCommand('copy'); done(); });
        else { document.execCommand('copy'); done(); }
      };
      Shell.$('#againBtn').onclick = r.again;
      Shell.$('#againBtn').focus();
      Shell.say('Finished. ' + r.score + ' points, ' + (r.stars || 0) + ' stars.');
    },

    /* Result code: same shape as the RPG save code. No name: students hand it in from their own account.
       The check value stops casual edits; it isn't security. */
    hash: function (str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); },
    resultCode: function (o) {
      o.t = new Date().toISOString().slice(0, 10);
      var body = btoa(encodeURIComponent(JSON.stringify(o)));
      return 'MG1-' + body + '-' + Shell.hash('mg|' + body);
    },
    readCode: function (code) {
      var m = String(code).trim().match(/^MG1-([A-Za-z0-9+/=]+)-([a-z0-9]+)$/);
      if (!m || Shell.hash('mg|' + m[1]) !== m[2]) return null;
      try { return JSON.parse(decodeURIComponent(atob(m[1]))); } catch (e) { return null; }
    }
  };

  /* mode: link beats saved choice */
  var saved = null; try { saved = localStorage.getItem('tides:mode'); } catch (e) {}
  var mode = params.get('mode') || saved;
  if (mode === 'projector') root.classList.add('projector');
  if (Shell.calm) root.classList.add('calm');

  document.addEventListener('keydown', function (e) {
    var t = e.target && e.target.tagName;
    if ((e.key === 'p' || e.key === 'P') && t !== 'INPUT' && t !== 'TEXTAREA' && t !== 'SELECT' && !e.ctrlKey && !e.metaKey) Shell.toggleMode();
  });

  /* the corner bar every game gets */
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('div');
    bar.className = 'shell-bar';
    bar.innerHTML = '<button class="btn ghost small" id="modeBtn" title="Projector mode (P)" aria-label="Switch night or projector mode">◐ <span>Projector</span></button>';
    document.body.appendChild(bar);
    var live = document.createElement('div'); live.id = 'live'; live.className = 'sr-only'; live.setAttribute('aria-live', 'polite');
    document.body.appendChild(live);
    var mb = document.getElementById('modeBtn');
    var label = function () { mb.querySelector('span').textContent = root.classList.contains('projector') ? 'Night' : 'Projector'; };
    mb.onclick = function () { Shell.toggleMode(); };
    document.addEventListener('modechange', label); label();
  });

  window.Shell = Shell;
})();
