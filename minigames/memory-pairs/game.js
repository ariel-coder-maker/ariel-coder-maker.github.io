/* Memory pairs: Pip's tide pools. Flip a word shell and a meaning shell; matching pairs stay open.
   Reads BANK.terms. Word cards and meaning cards look different, so every turn is one of each. */
(function () {
  var S = Shell, cfg = { pairs: 8, two: false };

  function start(form) {
    var sz = form.querySelector('input[name=size]:checked');
    cfg.pairs = sz ? +sz.value : 8;
    cfg.two = !!form.querySelector('#twoP:checked');
    play();
  }

  function play() {
    var terms = S.shuffle(S.items('terms')).slice(0, cfg.pairs);
    var n = terms.length;
    var cards = [];
    terms.forEach(function (t, i) {
      cards.push({ id: i, kind: 'term', text: t.term });
      cards.push({ id: i, kind: 'def', text: t.def });
    });
    cards = S.shuffle(cards);
    var cols = n <= 6 ? 4 : n <= 8 ? 4 : 5;
    var open = [], matched = 0, moves = 0, t0 = Date.now(), busy = false;
    var players = [0, 0], turn = 0;

    S.app().innerHTML =
      '<div class="hud"><span>Pip’s tide pools</span>' +
      (cfg.two ? '<span id="who"></span>' : '<span>Moves <span class="mono" id="moves">0</span></span>') +
      '<span>Pairs <span class="mono" id="pairs">0</span>/' + n + '</span></div>' +
      '<p class="legend"><span class="key term">Aa</span> word &nbsp; <span class="key def">≡</span> meaning: flip one of each</p>' +
      '<div class="board" role="grid" aria-label="Memory cards" style="--cols:' + cols + '"></div>';
    var board = S.$('.board');
    cards.forEach(function (c, i) {
      var b = document.createElement('button');
      b.className = 'card ' + c.kind;
      b.dataset.i = i;
      b.setAttribute('aria-label', (c.kind === 'term' ? 'Word card' : 'Meaning card') + ', face down');
      b.innerHTML = '<span class="back"><span class="icon">' + (c.kind === 'term' ? 'Aa' : '≡') + '</span></span><span class="face">' + S.esc(c.text) + '</span>';
      b.onclick = function () { flip(i, b); };
      board.appendChild(b);
    });
    whoUpdate();

    // arrow keys move between cards
    board.addEventListener('keydown', function (e) {
      var i = +(document.activeElement.dataset.i || 0), k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (k == null) return;
      e.preventDefault();
      var next = board.querySelector('[data-i="' + Math.max(0, Math.min(cards.length - 1, i + k)) + '"]');
      if (next) next.focus();
    });

    function whoUpdate() {
      if (!cfg.two) return;
      S.$('#who').innerHTML = '<span class="p' + turn + '">Player ' + (turn + 1) + '’s turn</span> · <span class="mono">' + players[0] + ' – ' + players[1] + '</span>';
    }

    function flip(i, el) {
      var c = cards[i];
      if (busy || c.done || open.some(function (o) { return o.i === i; })) return;
      if (open.length === 1 && cards[open[0].i].kind === c.kind) {
        el.classList.remove('is-wrong'); void el.offsetWidth; el.classList.add('is-wrong');
        S.say('Pick a ' + (c.kind === 'term' ? 'meaning' : 'word') + ' card this time.');
        return;
      }
      el.classList.add('up');
      el.setAttribute('aria-label', (c.kind === 'term' ? 'Word: ' : 'Meaning: ') + c.text);
      open.push({ i: i, el: el });
      if (open.length < 2) { S.say(c.text); return; }
      moves++;
      if (!cfg.two) S.$('#moves').textContent = moves;
      var a = open[0], b = open[1];
      if (cards[a.i].id === cards[b.i].id) {
        cards[a.i].done = cards[b.i].done = true;
        [a, b].forEach(function (o) { o.el.classList.add('done', 'is-right'); o.el.setAttribute('aria-label', o.el.getAttribute('aria-label') + ', matched'); });
        open = []; matched++;
        if (cfg.two) players[turn]++;
        S.$('#pairs').textContent = matched;
        S.say('Match. ' + c.text);
        whoUpdate();
        if (matched === n) setTimeout(finish, S.calm ? 200 : 600);
      } else {
        busy = true;
        S.say('No match. ' + c.text);
        [a, b].forEach(function (o) { o.el.classList.add('miss'); });
        setTimeout(function () {
          [a, b].forEach(function (o) { o.el.classList.remove('up', 'miss'); o.el.setAttribute('aria-label', (cards[o.i].kind === 'term' ? 'Word card' : 'Meaning card') + ', face down'); });
          open = []; busy = false;
          if (cfg.two) { turn = 1 - turn; whoUpdate(); }
        }, S.calm ? 1400 : 1100);
      }
    }

    function finish() {
      var secs = Math.round((Date.now() - t0) / 1000);
      var stars = moves <= Math.ceil(n * 1.5) ? 3 : moves <= n * 2 ? 2 : 1;
      var score = Math.max(10, n * 100 - Math.max(0, moves - n) * 20 + Math.max(0, 120 - secs));
      var lines = ['Cleared ' + n + ' pairs in <span class="mono">' + moves + '</span> moves and <span class="mono">' + secs + '</span> s. Three stars needs ' + Math.ceil(n * 1.5) + ' moves or fewer.'];
      if (cfg.two) lines.unshift(players[0] === players[1] ? 'A draw, ' + players[0] + ' pairs each.' : 'Player ' + (players[0] > players[1] ? 1 : 2) + ' wins, ' + Math.max.apply(null, players) + ' pairs to ' + Math.min.apply(null, players) + '.');
      S.results({ score: score, max: n * 100 + 120, stars: stars, lines: lines, again: play });
    }
  }

  var total = S.items('terms').length;
  var sizes = [6, 8, 10].filter(function (p) { return p <= total; });
  if (!sizes.length) sizes = [total];
  var def = sizes.indexOf(8) >= 0 ? 8 : sizes[sizes.length - 1];
  S.title({
    id: 'memory-pairs', title: 'Memory pairs', place: 'Pip’s tide pools', host: 'Pip', needs: ['terms'],
    how: ['Every shell hides a key word or its meaning.', 'Flip a word shell and a meaning shell. If they match, they stay open.', 'Clear the pool in as few moves as you can.'],
    extra: '<div class="opts" role="radiogroup" aria-label="Board size">' + sizes.map(function (p) {
      return '<label><input type="radio" name="size" value="' + p + '"' + (p === def ? ' checked' : '') + '> ' + p + ' pairs</label>';
    }).join('') + '<label><input type="checkbox" id="twoP"> Two players</label></div>',
    onStart: start
  });
})();
