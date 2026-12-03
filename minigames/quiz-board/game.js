/* Quiz board: the harbour festival stage. A whole-class team game for the projector.
   Columns are lesson groups, rows are 100–500 points. The teacher drives it.
   Reads BANK.terms and BANK.statements (100–200), BANK.mcq (300–400), BANK.numeric or harder mcq (500).
   Keys: 1–6 award the open question to that team, Esc goes back to the board. */
(function () {
  var S = Shell;
  var COLORS = ['#1fb5a8', '#ffc845', '#ff6f61', '#6fc3ff', '#7fe0a8', '#a8a3c7'];

  function toQuestions() {
    var out = [];
    S.items('terms').forEach(function (t) { out.push({ lesson: t.lesson, d: 1, prompt: 'Which key word means: “' + t.def + '”?', answer: t.term }); });
    S.items('statements').forEach(function (s) { out.push({ lesson: s.lesson, d: 2, prompt: 'True or false? ' + s.text, answer: (s.true ? 'True. ' : 'False. ') + (s.why || ''), hint: s.hint, src: s.src }); });
    S.items('mcq').forEach(function (m) {
      var order = S.shuffle(m.c.map(function (c, i) { return i; }));
      out.push({ lesson: m.lesson, d: 3, prompt: m.q, choices: order.map(function (i) { return m.c[i]; }), answer: m.c[m.a], hint: m.hint, src: m.src });
    });
    S.items('numeric').forEach(function (q) { out.push({ lesson: q.lesson, d: 5, prompt: q.q, answer: q.answer + (q.unit ? ' ' + q.unit : ''), hint: q.hint, src: q.src }); });
    return out;
  }

  function buildBoard() {
    var qs = S.shuffle(toQuestions()).sort(function (a, b) { return (a.lesson || 99) - (b.lesson || 99); });
    var cols = Math.max(1, Math.min(5, Math.floor(qs.length / 5)));
    var rows = Math.min(5, Math.floor(qs.length / cols));
    var per = Math.floor(qs.length / cols), board = [];
    for (var c = 0; c < cols; c++) {
      var chunk = qs.slice(c * per, c === cols - 1 ? qs.length : (c + 1) * per);
      var ls = chunk.map(function (q) { return q.lesson; }).filter(function (l) { return l != null; });
      var lo = Math.min.apply(null, ls), hi = Math.max.apply(null, ls);
      chunk.sort(function (a, b) { return a.d - b.d; });
      var picked = [];
      for (var r = 0; r < rows; r++) picked.push(chunk[Math.round(r * (chunk.length - 1) / Math.max(1, rows - 1))]);
      // avoid picking the same item twice when a column is short
      picked = picked.filter(function (q, i) { return picked.indexOf(q) === i; });
      while (picked.length < rows) { var spare = chunk.filter(function (q) { return picked.indexOf(q) < 0; })[0]; if (!spare) break; picked.push(spare); }
      picked.sort(function (a, b) { return a.d - b.d; });
      board.push({ title: ls.length ? (lo === hi ? 'Lesson ' + lo : 'Lessons ' + lo + '–' + hi) : 'Mixed', qs: picked.map(function (q, r) { return { q: q, value: (r + 1) * 100, used: false }; }) });
    }
    return { cols: board, rows: rows };
  }

  function start(form) {
    var n = +form.querySelector('#teams').value || 2;
    var teams = [];
    for (var i = 0; i < n; i++) teams.push({ name: (form.querySelector('#tn' + i) || {}).value || ('Crew ' + (i + 1)), score: 0, color: COLORS[i] });
    var B = buildBoard(), history = [], open = null;

    function scoreboard() {
      return '<div class="scores">' + teams.map(function (t, i) {
        return '<div class="team" style="--tc:' + t.color + '"><span class="flag" aria-hidden="true"></span><span class="tname">' + S.esc(t.name) + '</span><span class="mono tscore">' + t.score + '</span><span class="tkey mono" aria-hidden="true">' + (i + 1) + '</span></div>';
      }).join('') + '</div>';
    }

    function drawBoard() {
      open = null;
      var left = 0;
      B.cols.forEach(function (c) { c.qs.forEach(function (x) { if (!x.used) left++; }); });
      S.app().innerHTML = scoreboard() +
        '<div class="qb" style="--cols:' + B.cols.length + '">' +
        B.cols.map(function (c) { return '<div class="qh">' + S.esc(c.title) + '</div>'; }).join('') +
        Array.apply(null, { length: B.rows }).map(function (_, r) {
          return B.cols.map(function (c, ci) {
            var x = c.qs[r];
            if (!x) return '<div></div>';
            return '<button class="cell' + (x.used ? ' used' : '') + '" data-c="' + ci + '" data-r="' + r + '"' + (x.used ? ' disabled aria-label="used"' : ' aria-label="' + S.esc(c.title) + ' for ' + x.value + '"') + '>' + (x.used ? '' : x.value) + '</button>';
          }).join('');
        }).join('') + '</div>' +
        '<div class="row"><button class="btn ghost" id="undo"' + (history.length ? '' : ' disabled') + '>Undo last points</button>' +
        '<button class="btn ghost" id="end">' + (left ? 'End game' : 'Final scores') + '</button></div>';
      S.$$('.cell:not(.used)').forEach(function (b) { b.onclick = function () { ask(+b.dataset.c, +b.dataset.r); }; });
      S.$('#undo').onclick = function () { var h = history.pop(); if (!h) return; h.team.score -= h.pts; h.cell.used = h.wasUsed; drawBoard(); };
      S.$('#end').onclick = finish;
      if (!left) S.$('#end').focus();
    }

    function ask(ci, r) {
      var cell = B.cols[ci].qs[r], q = cell.q;
      open = { cell: cell, revealed: false, steal: false };
      S.app().innerHTML = scoreboard() +
        '<div class="panel qview"><span class="tag">' + S.esc(B.cols[ci].title) + ' · ' + cell.value + '</span>' +
        '<p class="q-text">' + S.esc(q.prompt) + '</p>' +
        (q.choices ? '<ol class="choices" type="A">' + q.choices.map(function (c) { return '<li>' + S.esc(c) + '</li>'; }).join('') + '</ol>' : '') +
        S.hintHtml(q.hint, q.src) +
        '<div id="ans" class="answer" hidden><span class="tag">Answer</span><p>' + S.esc(q.answer) + '</p></div>' +
        '<div class="row"><button class="btn gold" id="reveal">Reveal answer</button><button class="btn ghost" id="back">Back to board (Esc)</button></div>' +
        '<div id="award" hidden><p class="muted">Who got it? <label class="steal"><input type="checkbox" id="steal"> steal for half</label></p><div class="row">' +
          teams.map(function (t, i) { return '<button class="btn award" style="--tc:' + t.color + '" data-t="' + i + '">' + (i + 1) + ' · ' + S.esc(t.name) + '</button>'; }).join('') +
          '<button class="btn ghost" id="nobody">Nobody</button></div></div></div>';
      S.$('#reveal').onclick = reveal;
      S.$('#back').onclick = drawBoard;
      S.$('#reveal').focus();
    }
    function reveal() {
      if (!open) return;
      open.revealed = true;
      S.$('#ans').hidden = false; S.$('#award').hidden = false; S.$('#reveal').hidden = true;
      S.say('Answer: ' + open.cell.q.answer);
      S.$$('.award').forEach(function (b) { b.onclick = function () { award(+b.dataset.t); }; });
      S.$('#nobody').onclick = function () { open.cell.used = true; history.push({ team: teams[0], pts: 0, cell: open.cell, wasUsed: false }); drawBoard(); };
      S.$('#steal').onchange = function () { open.steal = this.checked; };
      S.$('.award').focus();
    }
    function award(i) {
      if (!open || !open.revealed || !teams[i]) return;
      var pts = open.steal ? open.cell.value / 2 : open.cell.value;
      teams[i].score += pts;
      history.push({ team: teams[i], pts: pts, cell: open.cell, wasUsed: false });
      open.cell.used = true;
      S.say(teams[i].name + ' plus ' + pts);
      drawBoard();
    }
    function finish() {
      var ranked = teams.slice().sort(function (a, b) { return b.score - a.score; });
      var top = ranked[0], tie = ranked[1] && ranked[1].score === top.score;
      S.results({
        score: top.score, max: 0, stars: tie ? 2 : 3,
        lines: [tie ? 'It’s a tie at the top.' : '<b>' + S.esc(top.name) + '</b> win the festival.']
          .concat(ranked.map(function (t, i) { return (i + 1) + '. ' + S.esc(t.name) + ' · <span class="mono">' + t.score + '</span>'; })),
        again: function () { S.title(opts); }
      });
    }

    document.onkeydown = function (e) {
      if (!open) return;
      if (e.key === 'Escape') { drawBoard(); return; }
      if (/^[1-6]$/.test(e.key) && open.revealed) award(+e.key - 1);
      else if ((e.key === ' ' || e.key === 'Enter') && !open.revealed && document.activeElement === document.body) { e.preventDefault(); reveal(); }
    };
    drawBoard();
  }

  var opts = {
    id: 'quiz-board', title: 'Quiz board', place: 'The harbour festival stage', host: 'the whole crew', needs: ['mcq', 'terms', 'statements', 'numeric'],
    how: ['Put this on the projector. Split the class into crews.', 'A crew picks a lesson and a value. Bigger values are harder.', 'Reveal the answer, then click the crew that got it right. Another crew can steal for half.'],
    extra: '<div class="opts"><label>Crews <select id="teams">' + [2, 3, 4, 5, 6].map(function (n) { return '<option' + (n === 4 ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="opts" id="names"></div>',
    onStart: start,
    afterRender: function () { var sel = S.$('#teams'); if (sel) { sel.onchange = nameBoxes; nameBoxes(); } }
  };
  // crew name boxes follow the number picked
  var names = ['Sea Otters', 'Lantern Crew', 'Coral Raiders', 'Sky Gulls', 'Tide Runners', 'Fog Busters'];
  function nameBoxes() {
    S.$('#names').innerHTML = Array.apply(null, { length: +S.$('#teams').value }).map(function (_, i) {
      return '<label><span class="sr-only">Crew ' + (i + 1) + ' name</span><input type="text" id="tn' + i + '" value="' + names[i] + '" maxlength="20" size="12"></label>';
    }).join('');
  }
  S.title(opts);
})();
