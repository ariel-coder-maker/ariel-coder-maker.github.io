/* Sequence it: Tavi's engine room. Tap the steps of a process in order, then check.
   Steps in the right place lock (gears turn); wrong ones go back to the pile for another go.
   Reads BANK.sequences. 100 points a sequence, minus 20 for each extra check. */
(function () {
  var S = Shell;

  function play() {
    var seqs = S.shuffle(S.items('sequences'));
    var idx = 0, total = 0, missed = [], perfect = 0;
    next();

    function next() {
      if (idx >= seqs.length) return finish();
      var sq = seqs[idx], n = sq.steps.length;
      var slots = new Array(n).fill(null), locked = new Array(n).fill(false), checks = 0;
      var pile = S.shuffle(sq.steps.map(function (s, i) { return i; }));
      // make sure the pile doesn't start already in order
      if (pile.every(function (v, i) { return v === i; })) pile.reverse();

      S.app().innerHTML =
        '<div class="hud"><span>Tavi’s engine room · ' + (idx + 1) + ' of ' + seqs.length + '</span><span>Score <span class="mono" id="sc">' + total + '</span></span></div>' +
        '<div class="panel"><h2 class="q-text">' + S.esc(sq.title) + '</h2>' +
        '<p class="muted small">Tap the steps in the order they happen. Tap a placed step to send it back.</p>' +
        '<ol class="slots" aria-label="Your order"></ol>' +
        '<div class="pile" aria-label="Steps to place"></div>' +
        '<div class="row"><button class="btn" id="check" disabled>Check</button><span id="fb" class="fb"></span></div>' +
        '<div id="hintBox"></div></div>';
      var slotEl = S.$('.slots'), pileEl = S.$('.pile');
      draw();

      function draw() {
        slotEl.innerHTML = slots.map(function (v, i) {
          var cls = 'slot' + (locked[i] ? ' locked' : '') + (v == null ? ' empty' : '');
          return '<li class="' + cls + '"><span class="gear" aria-hidden="true">⚙</span><button data-slot="' + i + '"' + (v == null || locked[i] ? ' disabled' : '') + '>' +
            (v == null ? '<span class="muted">step ' + (i + 1) + '</span>' : S.esc(sq.steps[v])) + (locked[i] ? ' <span class="ok" aria-label="locked in">✓</span>' : '') + '</button></li>';
        }).join('');
        pileEl.innerHTML = pile.map(function (v) { return '<button class="step" data-v="' + v + '">' + S.esc(sq.steps[v]) + '</button>'; }).join('');
        S.$$('.step', pileEl).forEach(function (b) { b.onclick = function () { place(+b.dataset.v); }; });
        S.$$('[data-slot]', slotEl).forEach(function (b) { b.onclick = function () { unplace(+b.dataset.slot); }; });
        S.$('#check').disabled = slots.some(function (v) { return v == null; });
      }
      function place(v) {
        var i = slots.indexOf(null);
        if (i < 0) return;
        slots[i] = v; pile.splice(pile.indexOf(v), 1);
        draw();
        var nb = S.$('.step', pileEl); if (nb) nb.focus(); else S.$('#check').focus();
      }
      function unplace(i) {
        if (locked[i] || slots[i] == null) return;
        pile.push(slots[i]); slots[i] = null; draw();
      }
      S.$('#check').onclick = function () {
        checks++;
        var wrong = 0;
        slots.forEach(function (v, i) { if (v === i) locked[i] = true; else { wrong++; pile.push(v); slots[i] = null; } });
        // pull locked ones forward is not needed: slots are positional
        var fb = S.$('#fb');
        if (!wrong) {
          var pts = Math.max(20, 100 - 20 * (checks - 1));
          total += pts; if (checks === 1) perfect++;
          fb.innerHTML = '<span class="ok">✓ All gears turning. +' + pts + '</span>';
          S.say('Correct. Plus ' + pts + ' points.');
          slotEl.classList.add('spin');
          draw();
          S.$('#sc').textContent = total;
          S.$('#check').textContent = idx + 1 < seqs.length ? 'Next process' : 'See results';
          S.$('#check').disabled = false;
          S.$('#check').onclick = function () { idx++; next(); };
          S.$('#check').focus();
          if (checks > 1) missed.push({ text: sq.title, answer: sq.steps.join(' → '), src: sq.src });
        } else {
          pile = S.shuffle(pile);
          draw();
          fb.innerHTML = '<span class="bad">✕ ' + (n - wrong) + ' of ' + n + ' locked in. The loose ones went back.</span>';
          fb.classList.remove('is-wrong'); void fb.offsetWidth; fb.classList.add('is-wrong');
          S.say((n - wrong) + ' of ' + n + ' steps are in the right place.');
          if (checks === 1) S.$('#hintBox').innerHTML = S.hintHtml(sq.hint || 'Which step can’t happen until another one is done?', sq.src);
        }
      };
    }

    function finish() {
      var max = seqs.length * 100;
      var stars = total >= max * 0.9 ? 3 : total >= max * 0.6 ? 2 : 1;
      S.results({ score: total, max: max, stars: stars, missed: missed,
        lines: [perfect + ' of ' + seqs.length + ' processes right on the first check.'], again: play });
    }
  }

  S.title({
    id: 'sequence-it', title: 'Sequence it', place: 'Tavi’s engine room', host: 'Tavi', needs: ['sequences'],
    how: ['Each process is a set of gears in the wrong order.', 'Tap the steps in the order they happen, then press Check.', 'Right steps lock in. Every extra check costs 20 points, so think first.'],
    onStart: play
  });
})();
