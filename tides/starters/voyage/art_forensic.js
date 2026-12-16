/* Art for Forensic Point (MYP 2 Term 2, lesson 6: DNA as evidence), Dillon 16 Dec 2026.
   Kept in its own file so art.js stays untouched: this adds three buildings you walk into (the crime scene, the
   DNA lab, the police station), the furniture inside them, the evidence stations, the suspects and three new
   creatures, by wrapping VoyageArt's prop, station, portrait and sheet. Load it after art.js.
   ART.EXTRA_STATIONS lists the station looks so world.js makes their textures. */
(function () {
  var ART = window.VoyageArt; if (!ART) return;
  var T = ART.T, INK = '#1a1630';
  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rr(x, c, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); if (c) { x.fillStyle = c; x.fill(); } }
  function shadow(x, cx, cy, rx, ry) { x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); }
  function text(x, s, X, Y, size, col, align) { x.fillStyle = col || INK; x.font = 'bold ' + size + 'px sans-serif'; x.textAlign = align || 'center'; x.fillText(s, X, Y); x.textAlign = 'left'; }
  function door(x, X, Y, w, h, col) { rr(x, col || '#3a2a1c', X, Y, w, h, 3); x.stroke(); x.fillStyle = '#ffc845'; x.beginPath(); x.arc(X + w - 6, Y + h / 2, 2, 0, 7); x.fill(); }
  function windowPane(x, X, Y, w, h, lit) { rr(x, lit ? '#fff2b8' : '#9fd6ff', X, Y, w, h, 2); x.stroke(); x.beginPath(); x.moveTo(X + w / 2, Y); x.lineTo(X + w / 2, Y + h); x.moveTo(X, Y + h / 2); x.lineTo(X + w, Y + h / 2); x.stroke(); }
  /* a twisting DNA ladder from (cx, y0) to (cx, y1) */
  function helix(x, cx, y0, y1, amp, turns, lw) {
    var n = 40, k, pts = function (ph) { var a = []; for (k = 0; k <= n; k++) { var t = k / n; a.push([cx + Math.sin(t * turns * 6.283 + ph) * amp, y0 + (y1 - y0) * t]); } return a; };
    var A = pts(0), B = pts(Math.PI), cols = ['#ff6f61', '#ffd35c', '#5aa9ff', '#7fe0a8'];
    for (k = 1; k < n; k += 3) { x.strokeStyle = cols[(k / 3 | 0) % 4]; x.lineWidth = 2.2; x.beginPath(); x.moveTo(A[k][0], A[k][1]); x.lineTo(B[k][0], B[k][1]); x.stroke(); }
    [[A, '#2b3a6b'], [B, '#c4473c']].forEach(function (p) { x.strokeStyle = p[1]; x.lineWidth = lw || 4; x.beginPath(); p[0].forEach(function (q, i) { if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); }); x.stroke(); });
    x.strokeStyle = INK; x.lineWidth = 2;
  }

  /* ---------- props: big scenery. The door of each building sits in the middle of its bottom row (dx 3).
     behind: the top rows you can walk behind; world.js fades them while you're there (Dillon, 16 Dec 2026). ---------- */
  var PROPS = {
    crimescene: { w: 6, h: 5, behind: 1, block: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4]] },   // Pearl & Co., the jewelers that was robbed: police tape, a smashed window
    dnalab: { w: 6, h: 6, behind: 2, block: [[0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], [5, 5]] },   // the DNA lab: two double-helix towers either side of the doors
    police: { w: 7, h: 5, behind: 1, block: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4]] },   // Forensic Point police station: blue lamp, barred windows
    lineup:     { w: 5, h: 2, block: 'all' },   // inside the station: the line-up wall with height marks
    corkboard:  { w: 3, h: 2, block: 'all' },   // a case board with photos joined by red string
    labbench:   { w: 3, h: 1, block: 'all' },   // a lab bench with test tubes and a pipette
    dnamodel:   { w: 1, h: 2, block: 'all' },   // a tall model of the double helix
    showcase:   { w: 2, h: 1, block: 'all' }    // a smashed jewelry display case, empty cushion
  };
  function prop(kind) {
    var P = PROPS[kind], W = P.w * T, H = P.h * T, c = cv(W, H), x = c.getContext('2d');
    x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 2;
    switch (kind) {
      case 'crimescene': {
        shadow(x, W / 2, H - 4, W / 2 - 6, 7);
        rr(x, '#f3d9b5', 8, 50, W - 16, H - 52, 3); x.stroke();                                  // walls
        x.fillStyle = '#b84a62'; x.beginPath(); x.moveTo(2, 54); x.lineTo(W / 2, 8); x.lineTo(W - 2, 54); x.closePath(); x.fill(); x.stroke();   // roof
        for (var s = 0; s < 8; s++) { x.fillStyle = s % 2 ? '#fff' : '#3aa7a0'; x.fillRect(12 + s * 21, 56, 21, 12); } x.strokeRect(12, 56, W - 24, 12);   // awning
        text(x, 'PEARL & CO.', W / 2, 46, 13, '#fff6d0');
        windowPane(x, 20, 80, 44, 34); windowPane(x, W - 64, 80, 44, 34);
        x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(26, 84); x.lineTo(42, 98); x.lineTo(34, 112); x.moveTo(42, 98); x.lineTo(60, 92); x.moveTo(42, 98); x.lineTo(56, 112); x.stroke(); x.strokeStyle = INK; x.lineWidth = 2;   // smashed
        door(x, 96 + 2, H - 40, 28, 40, '#5a3820');
        x.save(); x.translate(W / 2, 126); x.rotate(-0.12);   // police tape
        x.fillStyle = '#ffd400'; x.fillRect(-W / 2 - 4, -8, W + 8, 15); x.strokeRect(-W / 2 - 4, -8, W + 8, 15);
        x.fillStyle = INK; x.font = 'bold 9px sans-serif'; x.textAlign = 'center'; x.fillText('CRIME SCENE · DO NOT CROSS · CRIME SCENE', 0, 3); x.restore();
        x.fillStyle = '#ff8a3d'; [[14, H - 14], [W - 18, H - 14]].forEach(function (q) { x.beginPath(); x.moveTo(q[0] - 7, q[1] + 10); x.lineTo(q[0], q[1] - 10); x.lineTo(q[0] + 7, q[1] + 10); x.closePath(); x.fill(); x.stroke(); });   // cones
        break;
      }
      case 'dnalab': {
        shadow(x, W / 2, H - 4, W / 2 - 4, 7);
        rr(x, '#e8eef8', 38, 40, W - 76, H - 42, 4); x.stroke();                                  // main block
        x.fillStyle = '#c9d6ea'; x.fillRect(40, 40, W - 80, 10);
        rr(x, '#2b3a6b', 44, 54, W - 88, 22, 4); x.stroke(); text(x, 'DNA LAB', W / 2, 70, 14, '#7fe0f0');
        x.fillStyle = '#9fd6ff'; x.beginPath(); x.arc(W / 2, 106, 18, 0, 7); x.fill(); x.stroke();   // round window with a gel inside
        x.fillStyle = '#1d2b4f'; x.fillRect(W / 2 - 11, 94, 22, 24); x.fillStyle = '#ffd35c'; [[96, 0], [101, 1], [107, 0], [111, 1]].forEach(function (b) { x.fillRect(W / 2 - 9 + b[1] * 11, b[0], 8, 2); });
        windowPane(x, 48, 130, 26, 22, true); windowPane(x, W - 74, 130, 26, 22, true);
        door(x, 96 + 1, H - 38, 30, 38, '#2b3a6b');
        [18, W - 18].forEach(function (cx) { rr(x, '#cfd6e6', cx - 15, 18, 30, H - 22, 6); x.stroke(); helix(x, cx, 4, H - 10, 11, 2.2, 3.5); });   // the two helix towers
        x.fillStyle = '#ff6f61'; x.beginPath(); x.arc(W / 2, 30, 6, 0, 7); x.fill(); x.stroke();   // roof light
        break;
      }
      case 'police': {
        shadow(x, W / 2, H - 4, W / 2 - 6, 7);
        rr(x, '#2f5aa8', 8, 40, W - 16, H - 42, 3); x.stroke();
        x.fillStyle = '#21407a'; x.fillRect(4, 32, W - 8, 12); x.strokeRect(4, 32, W - 8, 12);
        rr(x, '#eef1f8', W / 2 - 46, 50, 92, 20, 3); x.stroke(); text(x, 'POLICE', W / 2, 66, 15, '#21407a');
        rr(x, '#eef1f8', W / 2 - 8, 6, 16, 24, 3); x.stroke(); x.fillStyle = 'rgba(95,170,255,.5)'; x.beginPath(); x.arc(W / 2, 14, 14, 0, 7); x.fill();
        rr(x, '#5aa9ff', W / 2 - 6, 8, 12, 12, 3); x.stroke();                                    // the blue lamp
        [[22, 84], [62, 84], [W - 98, 84], [W - 58, 84]].forEach(function (q) { windowPane(x, q[0], q[1], 30, 30); x.strokeStyle = '#3a3550'; x.lineWidth = 2; for (var b = 1; b < 4; b++) { x.beginPath(); x.moveTo(q[0] + b * 7.5, q[1]); x.lineTo(q[0] + b * 7.5, q[1] + 30); x.stroke(); } x.strokeStyle = INK; });
        rr(x, '#b9b6c9', 88, H - 10, 48, 10, 2); x.stroke();                                       // steps
        door(x, 96 + 2, H - 44, 28, 36, '#1a2a5a');
        text(x, '24 HRS', W / 2, 128, 8, '#fff6d0');
        break;
      }
      case 'lineup': {
        rr(x, '#d9dbe6', 0, 0, W, H, 2); x.stroke();
        x.strokeStyle = '#6b6788'; x.lineWidth = 1;
        for (var h = 0; h < 6; h++) { var y = 6 + h * 9; x.beginPath(); x.moveTo(2, y); x.lineTo(W - 2, y); x.stroke(); text(x, (190 - h * 10) + '', 10, y + 3, 6, '#6b6788'); }
        x.strokeStyle = INK; x.lineWidth = 2; text(x, 'LINE-UP', W / 2, H - 4, 8, '#3a3550');
        break;
      }
      case 'corkboard': {
        rr(x, '#b4844e', 0, 2, W, H - 4, 3); x.stroke();
        var pins = [[14, 14], [48, 10], [80, 18], [28, 44], [70, 46]];
        x.strokeStyle = '#d0202e'; x.lineWidth = 1.5; x.beginPath(); pins.forEach(function (p, i) { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.lineTo(14, 14); x.stroke(); x.strokeStyle = INK; x.lineWidth = 2;
        pins.forEach(function (p, i) { rr(x, ['#fff', '#ffe08a', '#cfe8ff', '#fff', '#ffd0da'][i], p[0] - 8, p[1] - 6, 16, 13, 1); x.stroke(); x.fillStyle = '#d0202e'; x.beginPath(); x.arc(p[0], p[1] - 6, 2, 0, 7); x.fill(); });
        text(x, '?', 48, 14, 9);
        break;
      }
      case 'labbench': {
        rr(x, '#eef1f8', 0, 10, W, 20, 2); x.stroke(); x.fillStyle = '#8c8aa3'; x.fillRect(4, 28, 4, 4); x.fillRect(W - 8, 28, 4, 4);
        rr(x, '#cfd6e6', 6, 4, 26, 8, 2); x.stroke(); ['#ff6f61', '#7fe0a8', '#5aa9ff', '#ffd35c'].forEach(function (c2, i) { rr(x, c2, 9 + i * 6, -2, 4, 10, 2); x.stroke(); });
        x.save(); x.translate(60, 8); x.rotate(0.5); rr(x, '#eef1f8', -3, -12, 6, 20, 2); x.stroke(); rr(x, '#ffc845', -4, -15, 8, 4, 1); x.stroke(); x.restore();
        rr(x, '#1d2b4f', 72, 2, 20, 10, 2); x.stroke(); x.fillStyle = '#7fe0f0'; x.fillRect(75, 5, 6, 1.5); x.fillRect(83, 8, 6, 1.5);
        break;
      }
      case 'dnamodel': {
        shadow(x, 16, H - 4, 10, 3); rr(x, '#3a3550', 6, H - 8, 20, 6, 2); x.stroke(); helix(x, 16, 4, H - 10, 9, 1.6, 3);
        break;
      }
      case 'showcase': {
        rr(x, '#7a4e2d', 2, 14, W - 4, 16, 2); x.stroke();
        x.fillStyle = 'rgba(180,225,255,.55)'; x.fillRect(4, 2, W - 8, 14); x.strokeRect(4, 2, W - 8, 14);
        x.fillStyle = '#c4473c'; x.beginPath(); x.ellipse(W / 2, 12, 10, 3, 0, 0, 7); x.fill();   // empty cushion
        x.strokeStyle = '#fff'; x.lineWidth = 1; x.beginPath(); x.moveTo(10, 3); x.lineTo(18, 10); x.lineTo(14, 15); x.moveTo(18, 10); x.lineTo(26, 6); x.stroke();
        break;
      }
    }
    return c;
  }

  /* ---------- stations and things: one tile, two frames (frame 1 = done) ---------- */
  var SUS = {   // the suspects in the line-up: hair and skin match their trait cards in the course file
    sus1:  { hair: '#cfcfcf', skin: '#c98a5e', shirt: '#2f5aa8', n: '1', curly: false },
    sus2:  { hair: '#151515', skin: '#8d5a3b', shirt: '#7fe0a8', n: '2', curly: true },
    sus3:  { hair: '#c4501f', skin: '#f0c9a0', shirt: '#ffc845', n: '3', curly: true, freckles: true },
    sus3b: { hair: '#c4501f', skin: '#f0c9a0', shirt: '#b98cf0', n: '3B', curly: true, freckles: true },
    sus4:  { hair: '#3b2417', skin: '#e9b98f', shirt: '#ff6f61', n: '4', curly: false }
  };
  function person(x, L) {
    rr(x, L.shirt, 9, 16, 14, 11, 3); x.stroke();
    x.fillStyle = L.skin; x.beginPath(); x.arc(16, 11, 6, 0, 7); x.fill(); x.stroke();
    x.fillStyle = L.hair;
    if (L.curly) [[11, 7], [14, 5], [18, 5], [21, 7], [11, 10], [21, 10]].forEach(function (q) { x.beginPath(); x.arc(q[0], q[1], 2.6, 0, 7); x.fill(); });
    else { x.beginPath(); x.arc(16, 9, 6.4, Math.PI, 0); x.closePath(); x.fill(); }
    x.fillStyle = INK; x.fillRect(13, 11, 1.6, 1.6); x.fillRect(17.4, 11, 1.6, 1.6);
    if (L.freckles) { x.fillStyle = '#b5652a'; [[12.5, 14], [14, 15], [18, 15], [19.5, 14]].forEach(function (q) { x.fillRect(q[0], q[1], 1, 1); }); }
    rr(x, '#1a1630', 10, 22, 12, 8, 1); text(x, L.n, 16, 29, 7, '#fff');
  }
  var STATIONS = ['gelbox', 'swabkit', 'sheep', 'donuts', 'tape', 'wanted', 'sus1', 'sus2', 'sus3', 'sus3b', 'sus4'];
  function station(x, o, name, done) {
    x.save(); x.translate(o, 0); x.strokeStyle = INK; x.lineWidth = 1.5;
    shadow(x, 16, 29, 12, 3);
    if (SUS[name]) person(x, SUS[name]);
    else if (name === 'gelbox') {   // a gel electrophoresis tank, wires to a power pack; frame 1 = the bands have run
      rr(x, '#3a3550', 20, 18, 10, 10, 2); x.stroke(); x.fillStyle = done ? '#7fe0a8' : '#ff6f61'; x.fillRect(23, 21, 4, 3);
      rr(x, 'rgba(160,220,255,.8)', 2, 12, 18, 16, 2); x.stroke(); x.fillStyle = '#1d2b4f'; x.fillRect(4, 14, 14, 12);
      x.strokeStyle = '#ff6f61'; x.beginPath(); x.moveTo(6, 12); x.quadraticCurveTo(10, 4, 22, 18); x.stroke(); x.strokeStyle = '#2b3a6b'; x.beginPath(); x.moveTo(14, 28); x.quadraticCurveTo(22, 31, 28, 28); x.stroke(); x.strokeStyle = INK;
      x.fillStyle = done ? '#ffd35c' : '#5c6a8a'; [[5, 15], [12, 15]].forEach(function (w) { x.fillRect(w[0], w[1], 5, 1.5); });
      if (done) { x.fillStyle = '#ffd35c'; [[5, 18], [12, 19], [5, 22], [12, 22], [5, 24]].forEach(function (b) { x.fillRect(b[0], b[1], 5, 1.5); }); }
    } else if (name === 'swabkit') {   // an evidence kit: open case, swabs, a paper evidence bag
      rr(x, '#eef1f8', 3, 14, 26, 14, 2); x.stroke(); x.fillStyle = '#c4473c'; x.fillRect(13, 17, 6, 2); x.fillRect(15, 15, 2, 6);
      rr(x, '#d9b98a', 18, 4, 10, 12, 1); x.stroke(); text(x, 'EV', 23, 13, 5);
      x.strokeStyle = '#b3b1c8'; x.beginPath(); x.moveTo(6, 4); x.lineTo(9, 14); x.moveTo(10, 4); x.lineTo(12, 14); x.stroke(); x.fillStyle = '#fff'; x.fillRect(5, 2, 3, 3); x.fillRect(9, 2, 3, 3);
      if (done) { x.fillStyle = '#7fe0a8'; x.beginPath(); x.arc(26, 6, 4, 0, 7); x.fill(); x.stroke(); }
    } else if (name === 'sheep') {   // Dolly, the first mammal cloned from an adult cell
      x.fillStyle = '#f6f3ea'; [[10, 16], [16, 13], [22, 16], [12, 21], [20, 21], [16, 19]].forEach(function (q) { x.beginPath(); x.arc(q[0], q[1], 5, 0, 7); x.fill(); x.stroke(); });
      x.fillStyle = '#3a3550'; x.beginPath(); x.ellipse(26, 13, 4, 5, 0, 0, 7); x.fill(); x.fillRect(11, 25, 2, 5); x.fillRect(19, 25, 2, 5);
      x.fillStyle = '#fff'; x.fillRect(26, 11, 1.5, 1.5);
      if (done) text(x, '♥', 26, 6, 8, '#ff6f8a');
    } else if (name === 'donuts') {   // a box of donuts on a desk
      rr(x, '#7a4e2d', 2, 18, 28, 8, 1); x.stroke(); rr(x, '#ffb3c6', 4, 10, 24, 10, 2); x.stroke();
      [[9, 15, '#ff6f8a'], [16, 14, '#8d5a3b'], [23, 15, '#ffd35c']].forEach(function (d, i) { if (done && i === 1) return; x.fillStyle = d[2]; x.beginPath(); x.arc(d[0], d[1], 3.2, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#ffb3c6'; x.beginPath(); x.arc(d[0], d[1], 1, 0, 7); x.fill(); });
    } else if (name === 'tape') {   // police tape on two posts
      x.fillStyle = '#3a3550'; x.fillRect(3, 10, 3, 19); x.fillRect(26, 10, 3, 19);
      x.fillStyle = '#ffd400'; x.fillRect(4, 13, 24, 5); x.strokeRect(4, 13, 24, 5); x.fillStyle = INK; x.fillRect(8, 15, 3, 1.5); x.fillRect(14, 15, 3, 1.5); x.fillRect(20, 15, 3, 1.5);
    } else if (name === 'wanted') {   // a WANTED poster on a post
      x.fillStyle = '#7a4e2d'; x.fillRect(15, 20, 3, 11); rr(x, '#f6e7c1', 5, 2, 22, 20, 1); x.stroke(); text(x, 'WANTED', 16, 8, 5, '#a63a31');
      x.fillStyle = '#b5652a'; x.beginPath(); x.ellipse(16, 15, 6, 4, 0, 0, 7); x.fill(); x.stroke();
    }
    x.restore();
  }

  /* ---------- creatures ---------- */
  var CRIT = ['helixel', 'smudge', 'gelbug'];
  function critter(x, ox, oy, frame, dir, kind) {
    var cx = ox + 16, bob = frame === 1 ? 0 : -1;
    var eye = function (ex, ey, r) { x.fillStyle = '#fff'; x.beginPath(); x.arc(ex, ey, r, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(ex + (dir === 'left' ? -1 : dir === 'right' ? 1 : 0), ey + 0.5, r * 0.55, 0, 7); x.fill(); };
    x.lineWidth = 1.5; x.strokeStyle = INK;
    shadow(x, cx, oy + 29, 9, 3);
    if (kind === 'helixel') {   // ✊ a little double helix in a detective's deerstalker cap
      x.save(); x.translate(0, bob); helix(x, cx, oy + 9, oy + 28, 6, 1.1 + frame * 0.05, 2.5); x.restore();
      x.fillStyle = '#b5844e'; x.beginPath(); x.ellipse(cx, oy + 8 + bob, 8, 3, 0, 0, 7); x.fill(); x.stroke();
      x.beginPath(); x.arc(cx, oy + 7 + bob, 5.5, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#7a4e2d'; x.beginPath(); x.moveTo(cx - 5, oy + 5 + bob); x.lineTo(cx + 5, oy + 5 + bob); x.stroke(); x.strokeStyle = INK;
      if (dir !== 'up') { eye(cx - 3, oy + 14 + bob, 2.2); eye(cx + 3, oy + 14 + bob, 2.2); }
    } else if (kind === 'smudge') {   // contamination: a grubby blob carrying a used pipette tip
      x.fillStyle = '#8f8a6a'; x.beginPath(); x.moveTo(cx - 11, oy + 27); x.quadraticCurveTo(cx - 14, oy + 10 + bob, cx - 2, oy + 9 + bob); x.quadraticCurveTo(cx + 13, oy + 7 + bob, cx + 11, oy + 27); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#6b6650'; [[-5, 20], [4, 23], [6, 14]].forEach(function (d) { x.beginPath(); x.arc(cx + d[0], oy + d[1] + bob, 2, 0, 7); x.fill(); });
      x.save(); x.translate(cx + 12, oy + 16 + bob); x.rotate(0.6 + frame * 0.1); x.fillStyle = 'rgba(255,240,180,.9)'; x.beginPath(); x.moveTo(-2, -8); x.lineTo(2, -8); x.lineTo(0.5, 6); x.lineTo(-0.5, 6); x.closePath(); x.fill(); x.stroke(); x.restore();
      if (dir !== 'up') { eye(cx - 4, oy + 16 + bob, 2.6); eye(cx + 3, oy + 15 + bob, 2.6); }
    } else if (kind === 'gelbug') {   // gel electrophoresis: a jelly slab bug with glowing bands, a red (−) and black (+) antenna
      rr(x, 'rgba(120,200,255,.75)', cx - 10, oy + 10 + bob, 20, 17, 4); x.stroke();
      x.fillStyle = '#ffd35c'; [[13, 7], [17, 10], [21, 6]].forEach(function (b) { x.fillRect(cx - 7, oy + b[0] + bob, b[1], 2); });
      x.strokeStyle = '#d0202e'; x.beginPath(); x.moveTo(cx - 5, oy + 10 + bob); x.lineTo(cx - 8, oy + 3 + bob); x.stroke();
      x.strokeStyle = '#1a1630'; x.beginPath(); x.moveTo(cx + 5, oy + 10 + bob); x.lineTo(cx + 8, oy + 3 + bob); x.stroke();
      x.fillStyle = '#d0202e'; x.beginPath(); x.arc(cx - 8, oy + 3 + bob, 2, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(cx + 8, oy + 3 + bob, 2, 0, 7); x.fill();
      x.fillStyle = '#5a6a8a'; [[-8, 27], [-3, 28], [3, 28], [8, 27]].forEach(function (l) { x.fillRect(cx + l[0] - 1, oy + l[1] - 2 + (frame === 1 ? 0 : (l[0] > 0 ? 1 : -1)), 2, 3); });
      if (dir !== 'up') { eye(cx - 4, oy + 17 + bob, 2.4); eye(cx + 4, oy + 17 + bob, 2.4); }
    }
  }

  /* ---------- hook into VoyageArt ---------- */
  var base = { prop: ART.prop, station: ART.station, portrait: ART.portrait, sheet: ART.sheet };
  Object.keys(PROPS).forEach(function (k) { ART.PROPS[k] = PROPS[k]; });
  ART.prop = function (kind) { return PROPS[kind] ? prop(kind) : base.prop(kind); };
  ART.station = function (name) { if (STATIONS.indexOf(name) < 0) return base.station(name); var c = cv(T * 2, T), x = c.getContext('2d'); station(x, 0, name, false); station(x, T, name, true); return c; };
  ART.portrait = function (name) { if (CRIT.indexOf(name) < 0) return base.portrait(name); var c = cv(T, T); critter(c.getContext('2d'), 0, 0, 1, 'down', name); return c.toDataURL(); };
  ART.sheet = function (name) {
    if (CRIT.indexOf(name) < 0) return base.sheet(name);
    var c = cv(T * 3, T * 4), x = c.getContext('2d'), dirs = ['down', 'left', 'right', 'up'];
    for (var r = 0; r < 4; r++) for (var f = 0; f < 3; f++) critter(x, f * T, r * T, f, dirs[r], name);
    return c;
  };
  CRIT.forEach(function (k) { if (ART.CRITTERS.indexOf(k) < 0) ART.CRITTERS.push(k); });
  ART.EXTRA_STATIONS = (ART.EXTRA_STATIONS || []).concat(STATIONS);
})();
