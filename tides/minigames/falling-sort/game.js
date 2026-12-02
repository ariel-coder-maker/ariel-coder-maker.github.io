/* Falling sort: Old Saw's galley. Ingredients drop from the shelf; steer each into the right pot.
   Built on Phaser 4 (../../lib/phaser-4.0.0.min.js). Reads BANK.groups, or BANK.statements for true/false mode.
   Controls: ← → or A D to steer, ↓ or Space to drop fast, or tap a pot. Swipe left/right on phones.
   Calm mode (reduced motion or ?calm=1): cards wait at the top until you choose a pot. */
(function () {
  var S = Shell, game = null;
  var MAX_BINS_NARROW = 3;

  function decks() {
    var out = S.items('groups').map(function (g, i) {
      var bins = Object.keys(g.sets);
      return { label: 'Sort: ' + g.title, key: 'g' + i, bins: bins, cards: [].concat.apply([], bins.map(function (b) {
        return g.sets[b].map(function (t) { return { text: t, bin: b, why: '“' + t + '” goes in ' + b + '.', src: g.src }; });
      })) };
    });
    var st = S.items('statements');
    if (st.length) out.push({ label: 'True or false', key: 'tf', bins: ['true', 'false'], cards: st.map(function (s) {
      return { text: s.text, bin: s.true ? 'true' : 'false', why: s.why, src: s.src };
    }) });
    return out;
  }

  function start(form) {
    var all = decks();
    var pick = all.filter(function (d) { return d.key === form.querySelector('#deck').value; })[0] || all[0];
    var bins = pick.bins.slice();
    if (window.innerWidth < 400 && bins.length > MAX_BINS_NARROW) bins = bins.slice(0, MAX_BINS_NARROW);
    var cards = S.shuffle(pick.cards.filter(function (c) { return bins.indexOf(c.bin) >= 0; }));
    play(pick, bins, cards);
  }

  function play(pick, bins, deck) {
    S.app().innerHTML =
      '<div class="hud"><span>Old Saw’s galley · ' + S.esc(pick.label.replace('Sort: ', '')) + '</span>' +
      '<span>Lives <span id="lives" class="mono" aria-label="lives"></span></span>' +
      '<span>Score <span id="score" class="mono">0</span> <span id="combo" class="mono combo"></span></span>' +
      '<span>Left <span id="left" class="mono">' + deck.length + '</span></span></div>' +
      '<div id="stage" class="stage" aria-label="Game area. Use left and right arrows to steer, down to drop."></div>' +
      '<p class="muted controls">← → steer · ↓ drop · or tap a pot' + (S.calm ? ' · calm mode: cards wait for you' : '') + '</p>';
    if (game) { game.destroy(true); game = null; }

    var st = { score: 0, lives: 3, combo: 0, right: 0, tries: 0, done: 0, missed: [], seen: {} };
    var total = deck.length;
    function hud() {
      S.$('#score').textContent = st.score;
      S.$('#lives').textContent = '♥'.repeat(st.lives) + '♡'.repeat(Math.max(0, 3 - st.lives));
      S.$('#combo').textContent = st.combo >= 10 ? '×3' : st.combo >= 5 ? '×2' : '';
      S.$('#left').textContent = deck.length + (current ? 1 : 0);
    }
    var current = null;

    var Galley = {
      key: 'galley',
      create: function () {
        var sc = this;
        sc.bg = sc.add.graphics(); sc.binG = sc.add.graphics(); sc.labels = [];
        sc.msg = sc.add.text(0, 0, '', txt(16, 'text')).setOrigin(0.5, 0).setDepth(10).setVisible(false);
        layout(sc);
        sc.scale.on('resize', function () { layout(sc); });
        document.addEventListener('modechange', onMode);
        function onMode() { if (sc.sys && sc.sys.isActive()) layout(sc); }
        sc.events.once('shutdown', function () { document.removeEventListener('modechange', onMode); });

        var kb = sc.input.keyboard;
        kb.on('keydown', function (e) {
          if (!current || current.landing) return;
          if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') steer(sc, -1);
          else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') steer(sc, 1);
          else if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'Enter') { current.fast = true; if (e.preventDefault) e.preventDefault(); }
          else if (/^[1-4]$/.test(e.key) && +e.key <= bins.length) { setLane(sc, +e.key - 1); current.fast = true; }
        });
        var down = null;
        sc.input.on('pointerdown', function (p) { down = { x: p.x, y: p.y, t: Date.now() }; });
        sc.input.on('pointerup', function (p) {
          if (!down || !current || current.landing) return;
          var dx = p.x - down.x, dy = p.y - down.y;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) steer(sc, dx > 0 ? 1 : -1);
          else if (dy > 60) current.fast = true;
          else if (p.y > sc.binTop - 30) { setLane(sc, laneAt(sc, p.x)); current.fast = true; }
          down = null;
        });
        hud();
        sc.time.delayedCall(300, function () { spawn(sc); });
      },
      update: function (time, delta) {
        var sc = this;
        if (!current || current.landing || st.paused) return;
        var speed = S.calm && !current.fast ? 0 : current.fast ? sc.scale.height * 1.4 : baseSpeed(sc);
        current.box.y += speed * delta / 1000;
        if (current.box.y + current.h / 2 >= sc.binTop + 6) land(sc);
      }
    };

    function txt(size, color, extra) {
      var o = { fontFamily: 'Readable, system-ui, sans-serif', fontSize: size + 'px', color: S.color(color), align: 'center', resolution: Math.min(2, window.devicePixelRatio || 1) };
      for (var k in extra) o[k] = extra[k];
      return o;
    }
    function hex(name) { return parseInt(S.color(name).replace('#', ''), 16); }
    function baseSpeed(sc) { // takes about 7 s to fall at first, 25 % faster every 10 cards, capped
      var level = Math.floor(st.done / 10);
      return Math.min(sc.scale.height / 2.2, (sc.scale.height / 7) * Math.pow(1.25, level));
    }
    function laneX(sc, i) { var w = sc.scale.width / bins.length; return w * i + w / 2; }
    function cardX(sc, i) { var W = sc.scale.width, half = current ? current.cw / 2 + 6 : 0; return Math.max(half, Math.min(W - half, laneX(sc, i))); }
    function laneAt(sc, x) { return Math.max(0, Math.min(bins.length - 1, Math.floor(x / (sc.scale.width / bins.length)))); }

    function layout(sc) {
      var W = sc.scale.width, H = sc.scale.height;
      sc.cameras.main.setBackgroundColor(S.color('panel'));
      sc.binTop = H - Math.max(84, H * 0.2);
      var g = sc.bg; g.clear();
      // the shelf at the top, Old Saw's galley wall
      g.fillStyle(hex('panel-2'), 1); g.fillRect(0, 0, W, 26);
      g.fillStyle(0xb98a2c, 1); g.fillRect(0, 24, W, 6);
      for (var i = 0; i < W; i += 46) { g.fillStyle(hex('line'), 1); g.fillRect(i + 8, 6, 26, 14); }
      drawBins(sc);
      sc.msg.setPosition(W / 2, 40).setStyle(txt(Math.max(15, Math.min(19, W / 24)), 'text', { wordWrap: { width: W - 48 }, backgroundColor: S.color('bad-bg'), padding: { x: 12, y: 8 } }));
      if (current) { current.box.x = cardX(sc, current.lane); }
    }
    function drawBins(sc, flash) {
      var W = sc.scale.width, H = sc.scale.height, g = sc.binG, n = bins.length, bw = W / n;
      g.clear();
      sc.labels.forEach(function (l) { l.destroy(); }); sc.labels = [];
      for (var i = 0; i < n; i++) {
        var x = bw * i + 6, w = bw - 12, y = sc.binTop, h = H - y - 8;
        var col = [hex('sea'), hex('lantern'), hex('seaglass'), hex('sky')][i % 4], hot = flash && flash.i === i;
        g.fillStyle(col, hot ? 1 : 0.9);
        g.fillRoundedRect(x, y + 10, w, h - 10, 14);
        g.lineStyle(3, hex('ink'), 1); g.strokeRoundedRect(x, y + 10, w, h - 10, 14);
        g.fillStyle(hex('ink'), 0.25); g.fillRoundedRect(x - 4, y, w + 8, 16, 8);
        g.lineStyle(3, hex('ink'), 1); g.strokeRoundedRect(x - 4, y, w + 8, 16, 8);
        if (current && current.lane === i && !flash) { g.fillStyle(hex('accent'), 0.12); g.fillRect(bw * i, 30, bw, y - 30); g.lineStyle(4, hex('text'), 0.9); g.strokeRoundedRect(x - 2, y + 8, w + 4, h - 6, 16); }
        var label = (hot ? '✓ ' : n <= 4 && W >= 420 ? (i + 1) + ' · ' : '') + bins[i];
        if (hot) { g.lineStyle(7, 0xffffff, 1); g.strokeRoundedRect(x - 3, y + 7, w + 6, h - 4, 16); }
        sc.labels.push(sc.add.text(x + w / 2, y + 10 + (h - 10) / 2, label, txt(Math.max(13, Math.min(20, bw / 7)), 'ink', { fontStyle: '700', fontFamily: 'Rounded, Readable, sans-serif', color: '#1a1630', wordWrap: { width: w - 10 } })).setOrigin(0.5));
      }
    }

    function spawn(sc) {
      if (!deck.length || st.lives <= 0) return finish();
      var c = deck.shift();
      var W = sc.scale.width;
      var cw = Math.min(260, W / bins.length + 60, W - 24);
      var t = sc.add.text(0, 0, c.text, txt(Math.max(15, Math.min(20, cw / 11)), 'ink', { color: '#1a1630', fontStyle: '700', wordWrap: { width: cw - 24 } })).setOrigin(0.5);
      var h = Math.max(54, t.height + 22);
      var g = sc.add.graphics();
      g.fillStyle(0xf6eedd, 1); g.fillRoundedRect(-cw / 2, -h / 2, cw, h, 12);
      g.lineStyle(3, 0x1a1630, 1); g.strokeRoundedRect(-cw / 2, -h / 2, cw, h, 12);
      var mark = sc.add.text(cw / 2 - 16, -h / 2 + 12, '', { fontFamily: 'Rounded, sans-serif', fontSize: '20px', fontStyle: '800', color: '#1a1630' }).setOrigin(0.5);
      var lane = Math.floor(bins.length / 2) - (bins.length % 2 ? 0 : 1);
      if (bins.length % 2 === 0) lane = Math.floor(Math.random() * bins.length);
      current = { c: c, g: g, mark: mark, h: h, cw: cw, lane: lane, fast: false };
      var box = current.box = sc.add.container(cardX(sc, lane), 30 + h / 2, [g, t, mark]);
      drawBins(sc);
      hud();
      S.say('Next: ' + c.text);
    }
    function setLane(sc, i) {
      if (!current) return;
      current.lane = Math.max(0, Math.min(bins.length - 1, i));
      sc.tweens.add({ targets: current.box, x: cardX(sc, current.lane), duration: S.calm ? 60 : 110 });
      drawBins(sc);
    }
    function steer(sc, d) { setLane(sc, current.lane + d); }

    function land(sc) {
      var cur = current; cur.landing = true;
      var right = bins[cur.lane] === cur.c.bin;
      st.tries++;
      if (right) {
        st.right++; st.done++; st.combo++;
        var mult = st.combo >= 10 ? 3 : st.combo >= 5 ? 2 : 1;
        st.score += 10 * mult;
        cur.mark.setText('✓'); cur.g.clear(); drawCard(cur, hex('seaglass'));
        S.say('Right. ' + cur.c.text + ' is ' + cur.c.bin + '.');
        sc.tweens.add({ targets: cur.box, scale: S.calm ? 1 : 0.2, alpha: 0, y: sc.binTop + 40, duration: 250, onComplete: function () { cur.box.destroy(); next(sc); } });
      } else {
        st.lives--; st.combo = 0;
        var key = cur.c.text;
        if (!st.seen[key]) { st.seen[key] = 1; st.missed.push({ text: cur.c.text, answer: cur.c.bin, src: cur.c.src }); }
        // it comes back later in the round
        deck.splice(Math.min(deck.length, 3 + Math.floor(Math.random() * 3)), 0, cur.c);
        cur.mark.setText('✕'); cur.g.clear(); drawCard(cur, hex('coral'));
        var ri = bins.indexOf(cur.c.bin);
        drawBins(sc, { i: ri, c: 'seaglass' });
        sc.msg.setVisible(true).setText('✕ ' + (cur.c.why || (cur.c.text + ' goes in ' + cur.c.bin)));
        S.say('Not quite. ' + (cur.c.why || ''));
        if (!S.calm) sc.tweens.add({ targets: cur.box, x: cur.box.x + 8, duration: 50, yoyo: true, repeat: 3 });
        sc.time.delayedCall(S.calm ? 2600 : 1900, function () { sc.msg.setText('').setVisible(false); cur.box.destroy(); next(sc); });
      }
      hud();
    }
    function drawCard(cur, col) {
      var cw = cur.cw, h = cur.h;
      cur.g.fillStyle(col, 1); cur.g.fillRoundedRect(-cw / 2, -h / 2, cw, h, 12);
      cur.g.lineStyle(3, 0x1a1630, 1); cur.g.strokeRoundedRect(-cw / 2, -h / 2, cw, h, 12);
    }
    function next(sc) { current = null; drawBins(sc); hud(); if (st.lives <= 0) return finish(); sc.time.delayedCall(150, function () { spawn(sc); }); }

    function finish() {
      if (!game) return;
      var g0 = game; game = null;
      setTimeout(function () { g0.destroy(true); }, 0);
      var acc = st.tries ? st.right / st.tries : 0;
      var cleared = st.lives > 0;
      var stars = !cleared ? (acc >= 0.7 ? 1 : 0) : acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
      S.results({
        score: st.score, max: total * 30, stars: stars, missed: st.missed,
        lines: [(cleared ? 'You sorted the whole shelf.' : 'Out of lives with ' + (deck.length + 1) + ' cards left.') +
          ' <span class="mono">' + st.right + '/' + st.tries + '</span> drops were right (' + Math.round(acc * 100) + ' %).'],
        again: function () { S.title(opts); }
      });
    }

    var stage = S.$('#stage');
    var go = function () {
      game = new Phaser.Game({
        type: Phaser.AUTO, parent: stage, transparent: false,
        scale: { mode: Phaser.Scale.RESIZE, width: stage.clientWidth, height: stage.clientHeight },
        input: { keyboard: { target: window } },
        render: { antialias: true },
        banner: false,
        scene: Galley
      });
    };
    if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('700 18px Readable'), document.fonts.load('800 18px Rounded')]).then(go, go);
    else go();
  }

  var D = decks();
  var opts = {
    id: 'falling-sort', title: 'Falling sort', place: 'Old Saw’s galley', host: 'Old Saw', needs: ['groups', 'statements'],
    how: ['Ingredients drop off the shelf one at a time.', 'Steer each one into the right pot: ← → keys, swipe, or tap a pot.', 'A wrong pot costs a life, and that card comes back later. Five right in a row doubles your points.'],
    extra: D.length ? '<div class="opts"><label>Round <select id="deck">' + D.map(function (d) { return '<option value="' + d.key + '">' + S.esc(d.label) + ' (' + d.cards.length + ')</option>'; }).join('') + '</select></label></div>' : '',
    onStart: start
  };
  S.title(opts);
})();
