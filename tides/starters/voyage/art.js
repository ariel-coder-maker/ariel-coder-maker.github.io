/* Code-drawn art for the voyage (Tier A). Draws the tileset and every walking sprite onto canvases at load,
   so the game has no image files and no licences to track. Swap in painted art later through art/manifest.js.

   Tileset order (32 px tiles, one row):
     0 deep water  1 shallow  2 sand  3 grass  4 path  5 dock  6 wall  7 roof  8 tree  9 rock  10 flowers  11 door  12 crates  13 lantern post
     Indoors (dungeons): 14 stone floor  15 rock wall  16 lab bench  17 wall torch  18 salt crystals
     Houses: 19 _ plank floor  20 V wood wall  21 U wall with window.  Outdoors extra: 22 g tall grass  23 S cobbles
   Sprite sheets: 3 columns (left foot, standing, right foot) × 4 rows (down, left, right, up). */
window.VoyageArt = (function () {
  var T = 32, INK = '#1a1630';
  /* Kenney Tiny Town (CC0, kenney/tiny-town.png, 12 tiles across) for grass, paths, trees, roofs and house walls.
     Water, sand, docks, dungeons, props, people and monsters stay our own drawings. Numbers = tile index in the sheet. */
  // Kenney Tiny Dungeon (CC0, kenney/tiny-dungeon.png) for the mine floor, walls and benches, and the spark potion
  var DSKIN = null, DSKINMAP = { 14: [48], 15: [40], 16: [48, 72] };
  var SKIN = null, SKINMAP = { 3: [0], 10: [0, 2], 22: [1], 4: [25], 8: [0, 16], 23: [43], 7: [53], 6: [84], 11: [85], 20: [73], 21: [84] };
  var KEYS = { '~': 0, '-': 1, '.': 2, ',': 3, '=': 4, '#': 5, 'H': 6, 'R': 7, 'T': 8, 'o': 9, 'F': 10, 'D': 11, 'B': 12, 'L': 13, ':': 14, 'W': 15, 'K': 16, 'Y': 17, '*': 18, '_': 19, 'V': 20, 'U': 21, 'g': 22, 'S': 23 };
  var BLOCK = [0, 1, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 18, 20, 21];

  function cv(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function rr(x, c, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); if (c) { x.fillStyle = c; x.fill(); } }
  function dots(x, ox, color, n, seed) { x.fillStyle = color; var s = seed; for (var i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; var a = s / 233280; s = (s * 9301 + 49297) % 233280; var b = s / 233280; x.fillRect(ox + Math.floor(a * 30) + 1, Math.floor(b * 30) + 1, 2, 2); } }

  function tile(x, i) {
    var o = i * T;
    x.save(); x.beginPath(); x.rect(o, 0, T, T); x.clip();
    var grass = function () { x.fillStyle = '#4fae6a'; x.fillRect(o, 0, T, T); dots(x, o, '#62c47c', 10, i * 7 + 3); dots(x, o, '#3d8f57', 6, i * 13 + 1); };
    var sand = function () { x.fillStyle = '#e9d7a6'; x.fillRect(o, 0, T, T); dots(x, o, '#d6c08a', 9, i * 5 + 2); };
    switch (i) {
      case 0: x.fillStyle = '#1b5f8c'; x.fillRect(o, 0, T, T); x.strokeStyle = '#2f7fb0'; x.lineWidth = 2;
        x.beginPath(); x.moveTo(o + 3, 10); x.quadraticCurveTo(o + 9, 6, o + 15, 10); x.moveTo(o + 17, 24); x.quadraticCurveTo(o + 23, 20, o + 29, 24); x.stroke(); break;
      case 1: x.fillStyle = '#2a9bb0'; x.fillRect(o, 0, T, T); x.strokeStyle = '#6fd0d8'; x.lineWidth = 2;
        x.beginPath(); x.moveTo(o + 6, 14); x.quadraticCurveTo(o + 12, 10, o + 18, 14); x.stroke(); break;
      case 2: sand(); break;
      case 3: grass(); break;
      case 4: x.fillStyle = '#c9a46a'; x.fillRect(o, 0, T, T); dots(x, o, '#b48d55', 10, 41); dots(x, o, '#dcbd86', 6, 17); break;
      case 5: x.fillStyle = '#9a6a3c'; x.fillRect(o, 0, T, T); x.fillStyle = '#7a4e2d';
        for (var p = 0; p < 4; p++) x.fillRect(o, p * 8 + 7, T, 1); x.fillStyle = '#5a3820'; x.fillRect(o + 4, 3, 2, 2); x.fillRect(o + 26, 19, 2, 2); break;
      case 6: x.fillStyle = '#f2e6cc'; x.fillRect(o, 0, T, T); x.fillStyle = '#d9c8a5'; for (var b = 0; b < 4; b++) x.fillRect(o, b * 8, T, 1);
        x.fillStyle = '#6fc3ff'; rr(x, null, o + 9, 9, 14, 12, 2); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke(); break;
      case 7: x.fillStyle = '#c4473c'; x.fillRect(o, 0, T, T); x.fillStyle = '#a63a31'; for (var r = 0; r < 4; r++) x.fillRect(o, r * 8 + 6, T, 2);
        x.fillStyle = '#e06357'; x.fillRect(o, 0, T, 2); break;
      case 8: grass(); x.fillStyle = '#6b4226'; x.fillRect(o + 13, 20, 6, 10);
        x.fillStyle = '#2f7d4a'; x.beginPath(); x.arc(o + 16, 13, 12, 0, 7); x.fill(); x.fillStyle = '#3f9a5c'; x.beginPath(); x.arc(o + 12, 10, 6, 0, 7); x.fill();
        x.strokeStyle = INK; x.lineWidth = 2; x.beginPath(); x.arc(o + 16, 13, 12, 0, 7); x.stroke(); break;
      case 9: sand(); x.fillStyle = '#8c8aa3'; x.beginPath(); x.ellipse(o + 16, 20, 11, 8, 0, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#b3b1c8'; x.fillRect(o + 10, 15, 6, 3); break;
      case 10: grass(); [[8, 9, '#ff6f61'], [21, 7, '#ffc845'], [14, 21, '#f6eedd'], [25, 23, '#ff6f61']].forEach(function (f) { x.fillStyle = f[2]; x.fillRect(o + f[0], f[1], 4, 4); x.fillStyle = '#ffc845'; x.fillRect(o + f[0] + 1, f[1] + 1, 2, 2); }); break;
      case 11: x.fillStyle = '#f2e6cc'; x.fillRect(o, 0, T, T); x.fillStyle = '#7a4e2d'; rr(x, null, o + 8, 6, 16, 26, 3); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#ffc845'; x.fillRect(o + 19, 19, 3, 3); break;
      case 12: x.fillStyle = '#9a6a3c'; x.fillRect(o, 0, T, T); x.fillStyle = '#b98b2e'; rr(x, null, o + 4, 6, 24, 22, 2); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke();
        x.beginPath(); x.moveTo(o + 4, 6); x.lineTo(o + 28, 28); x.moveTo(o + 28, 6); x.lineTo(o + 4, 28); x.strokeStyle = '#7a4e2d'; x.stroke(); break;
      case 13: sand(); x.fillStyle = '#3a3550'; x.fillRect(o + 14, 10, 4, 20); x.fillStyle = '#ffc845'; rr(x, null, o + 10, 2, 12, 11, 3); x.fill(); x.strokeStyle = INK; x.lineWidth = 2; x.stroke();
        x.fillStyle = 'rgba(255,200,69,.25)'; x.beginPath(); x.arc(o + 16, 8, 14, 0, 7); x.fill(); break;
      case 14: x.fillStyle = '#4a4560'; x.fillRect(o, 0, T, T); x.fillStyle = '#3e3a52'; x.fillRect(o, 15, T, 2); x.fillRect(o + 15, 0, 2, 15); x.fillRect(o + 7, 17, 2, 15); dots(x, o, '#575170', 6, 29); break;
      case 15: x.fillStyle = '#231f35'; x.fillRect(o, 0, T, T); x.fillStyle = '#332d4a'; rr(x, null, o + 2, 3, 13, 10, 3); x.fill(); rr(x, null, o + 17, 8, 13, 10, 3); x.fill(); rr(x, null, o + 5, 19, 14, 10, 3); x.fill(); break;
      case 16: x.fillStyle = '#4a4560'; x.fillRect(o, 0, T, T); rr(x, '#7a4e2d', o + 1, 8, 30, 20, 2); x.strokeStyle = INK; x.lineWidth = 2; x.stroke(); x.fillStyle = '#d7dbe6'; x.fillRect(o + 4, 4, 6, 9); x.fillStyle = '#6fd0d8'; x.fillRect(o + 5, 8, 4, 5); x.fillStyle = '#ff6f61'; x.fillRect(o + 20, 6, 5, 7); break;
      case 17: x.fillStyle = '#231f35'; x.fillRect(o, 0, T, T); x.fillStyle = 'rgba(255,200,69,.22)'; x.beginPath(); x.arc(o + 16, 14, 14, 0, 7); x.fill();
        x.fillStyle = '#7a4e2d'; x.fillRect(o + 14, 14, 4, 12); x.fillStyle = '#ffc845'; x.beginPath(); x.moveTo(o + 16, 4); x.quadraticCurveTo(o + 22, 12, o + 16, 15); x.quadraticCurveTo(o + 10, 12, o + 16, 4); x.fill(); break;
      case 19: x.fillStyle = '#b07a48'; x.fillRect(o, 0, T, T); x.fillStyle = '#9a6a3c'; for (var pl = 0; pl < 4; pl++) x.fillRect(o, pl * 8 + 7, T, 1); x.fillStyle = '#8a5a30'; x.fillRect(o + 10, 0, 1, 7); x.fillRect(o + 24, 8, 1, 7); x.fillRect(o + 6, 16, 1, 7); x.fillRect(o + 19, 24, 1, 8); break;
      case 20: case 21: x.fillStyle = '#7a4e2d'; x.fillRect(o, 0, T, T); x.fillStyle = '#8f5f38'; for (var wb = 0; wb < 4; wb++) x.fillRect(o, wb * 8, T, 6); x.fillStyle = '#5a3820'; x.fillRect(o, 28, T, 4);
        if (i === 21) { rr(x, '#9fd8f0', o + 7, 5, 18, 15, 2); x.strokeStyle = '#3a2410'; x.lineWidth = 2; x.stroke(); x.fillStyle = '#3a2410'; x.fillRect(o + 15, 5, 2, 15); x.fillRect(o + 7, 12, 18, 2); x.fillStyle = 'rgba(255,255,255,.5)'; x.fillRect(o + 9, 7, 4, 3); } break;
      case 22: grass(); x.strokeStyle = '#2f8a4c'; x.lineWidth = 2; [[5, 26], [11, 28], [17, 25], [23, 28], [28, 26], [8, 14], [20, 12]].forEach(function (b) { x.beginPath(); x.moveTo(o + b[0], b[1]); x.lineTo(o + b[0] - 2, b[1] - 8); x.moveTo(o + b[0], b[1]); x.lineTo(o + b[0] + 3, b[1] - 9); x.stroke(); }); break;
      case 23: x.fillStyle = '#c9a46a'; x.fillRect(o, 0, T, T); [[1, 1, 13, 9], [16, 2, 14, 8], [3, 12, 11, 8], [16, 12, 14, 9], [2, 22, 14, 8], [18, 23, 12, 8]].forEach(function (c) { rr(x, '#b9b4c8', o + c[0], c[1], c[2], c[3], 3); x.strokeStyle = '#8c8aa3'; x.lineWidth = 1; x.stroke(); }); break;
      case 18: x.fillStyle = '#4a4560'; x.fillRect(o, 0, T, T); [[6, 10, 7, 18], [14, 4, 8, 24], [23, 12, 6, 16]].forEach(function (c) { x.fillStyle = '#f2f6ff'; x.beginPath(); x.moveTo(o + c[0], 30); x.lineTo(o + c[0] + c[2] / 2, 30 - c[3] - 2); x.lineTo(o + c[0] + c[2], 30); x.closePath(); x.fill(); x.strokeStyle = '#8fb8d8'; x.lineWidth = 1.5; x.stroke(); }); break;
    }
    x.restore();
  }

  /* A chibi walker. look: { skin, hair, body, legs, extra: 'scarf'|'apron'|'goggles'|'satchel'|'cap', c1 } */
  function walker(x, ox, oy, dir, step, look) {
    var cx = ox + 16, bob = step === 1 ? 0 : 1;
    x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.ellipse(cx, oy + 29, 9, 3, 0, 0, 7); x.fill();
    // legs
    x.fillStyle = look.legs || '#2b3a6b';
    var lf = step === 0 ? -2 : step === 2 ? 1 : 0, rf = step === 2 ? -2 : step === 0 ? 1 : 0;
    if (dir === 'left' || dir === 'right') { x.fillRect(cx - 3 + lf, oy + 23, 4, 6); x.fillRect(cx - 1 + rf, oy + 23, 4, 6); }
    else { x.fillRect(cx - 5, oy + 23 + lf, 4, 6 - lf); x.fillRect(cx + 1, oy + 23 + rf, 4, 6 - rf); }
    // body
    rr(x, look.body, cx - 7, oy + 14 + bob, 14, 11, 4); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke();
    if (look.extra === 'apron') { x.fillStyle = '#f6eedd'; x.fillRect(cx - 4, oy + 17 + bob, 8, 8); }
    if (look.extra === 'satchel') { x.fillStyle = '#7fe0a8'; x.fillRect(dir === 'left' ? cx + 2 : cx - 8, oy + 19 + bob, 6, 5); }
    // head
    var hy = oy + 9 + bob;
    x.fillStyle = look.skin; x.beginPath(); x.arc(cx, hy, 8.5, 0, 7); x.fill(); x.stroke();
    x.fillStyle = look.hair; x.beginPath();
    if (dir === 'up') x.arc(cx, hy, 8.5, 0, 7);
    else { x.arc(cx, hy - 1, 8.5, Math.PI * 1.02, Math.PI * 1.98); if (dir === 'left') x.rect(cx + 2, hy - 4, 7, 6); if (dir === 'right') x.rect(cx - 9, hy - 4, 7, 6); }
    x.fill();
    if (look.extra === 'goggles' && dir !== 'up') { x.fillStyle = '#b98b2e'; x.fillRect(cx - 8, hy - 7, 16, 3); x.fillStyle = '#6fc3ff'; x.fillRect(cx - 5, hy - 7, 3, 3); x.fillRect(cx + 2, hy - 7, 3, 3); }
    if (look.extra === 'cap') { x.fillStyle = look.c1; x.fillRect(cx - 8, hy - 8, 16, 4); }
    // eyes
    x.fillStyle = INK;
    if (dir === 'down') { x.fillRect(cx - 4, hy, 2, 3); x.fillRect(cx + 2, hy, 2, 3); }
    if (dir === 'left') x.fillRect(cx - 5, hy, 2, 3);
    if (dir === 'right') x.fillRect(cx + 3, hy, 2, 3);
    if (look.extra === 'scarf') { x.fillStyle = look.c1; x.fillRect(cx - 7, oy + 15 + bob, 14, 3); if (dir !== 'up') x.fillRect(cx + 2, oy + 17 + bob, 3, 5); }
  }

  function wisp(x, ox, oy, frame, look) {
    var cx = ox + 16, bob = [0, -1, 0][frame], big = look.big ? 1.25 : 1;
    x.fillStyle = 'rgba(0,0,0,.18)'; x.beginPath(); x.ellipse(cx, oy + 29, 9 * big, 3, 0, 0, 7); x.fill();
    x.fillStyle = look.body; x.globalAlpha = .95;
    x.beginPath(); x.moveTo(cx - 11 * big, oy + 24 + bob);
    x.quadraticCurveTo(cx - 13 * big, oy + 6 + bob, cx, oy + 5 - (big - 1) * 14 + bob); x.quadraticCurveTo(cx + 13 * big, oy + 6 + bob, cx + 11 * big, oy + 24 + bob);
    for (var k = 0; k < 4; k++) x.quadraticCurveTo(cx + (8 - k * 6) * big, oy + 29 + bob - (k % 2) * 4, cx + (5 - k * 6) * big, oy + 24 + bob);
    x.closePath(); x.fill(); x.globalAlpha = 1; x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke();
    x.fillStyle = '#fff'; x.fillRect(cx - 5, oy + 13 + bob, 4, 5); x.fillRect(cx + 1, oy + 13 + bob, 4, 5);
    x.fillStyle = INK; x.fillRect(cx - 4 + frame, oy + 15 + bob, 2, 3); x.fillRect(cx + 2 + frame, oy + 15 + bob, 2, 3);
    if (look.crown) { x.fillStyle = '#ffc845'; x.beginPath(); x.moveTo(cx - 7, oy + 2 + bob); x.lineTo(cx - 4, oy - 3 + bob); x.lineTo(cx, oy + 1 + bob); x.lineTo(cx + 4, oy - 3 + bob); x.lineTo(cx + 7, oy + 2 + bob); x.closePath(); x.fill(); x.stroke(); }
  }

  /* Monsters and the companion. kind: mite (rust mite), crab (zinc-shell crab), bat (mine bat), fizz (the friendly one that follows you). */
  /* ---------- wild monsters (RPG v3, Dillon 16 Dec 2026) ----------
     Wild creatures that jump out of tall grass, sand, water and caves. One shared, code-drawn body with
     per-species colours and features, so a new wild monster is one line here. Names are our own. */
  var WILDLINGS = {
    sproutle:     { col: '#7fcf6a', shape: 'round', feat: ['sprout'] },
    buzzwing:     { col: '#ffd24a', shape: 'round', feat: ['stripes', 'wings', 'antenna'] },
    zaptoad:      { col: '#ffe066', shape: 'wide', feat: ['bolt', 'cheeks'] },
    mindmoth:     { col: '#c9a8ff', shape: 'round', feat: ['wings', 'antenna'], acc: '#8a5cf0' },
    sporecap:     { col: '#f4e2c8', shape: 'tall', feat: ['cap'], acc: '#e2514a' },
    dunemole:     { col: '#c99b62', shape: 'wide', feat: ['claws', 'nose'] },
    scorchid:     { col: '#ff8a4c', shape: 'round', feat: ['tail', 'flame'] },
    cactoon:      { col: '#5fae5a', shape: 'tall', feat: ['spikes', 'flower'] },
    sandwhirl:    { col: '#efd9a0', shape: 'round', feat: ['swirl'] },
    quartzback:   { col: '#b8bfd0', shape: 'wide', feat: ['crystal'], acc: '#ffb6d9' },
    bubblefin:    { col: '#6cc6ff', shape: 'round', feat: ['fins', 'bubbles'] },
    glimmerjelly: { col: '#fff0a0', shape: 'round', feat: ['tentacles', 'glow'], acc: '#e0a020' },
    frostkelp:    { col: '#a8e6ff', shape: 'tall', feat: ['frond', 'crystal'], acc: '#e8fbff' },
    murkquid:     { col: '#6b5a9a', shape: 'tall', feat: ['tentacles'], acc: '#4a3a78' },
    shellbrute:   { col: '#8a9bb0', shape: 'wide', feat: ['claws', 'shell'], acc: '#d98c5f' },
    crystite:     { col: '#bfefff', shape: 'round', feat: ['crystal'], acc: '#8fd8ff' },
    magnetick:    { col: '#c0c6cf', shape: 'round', feat: ['mag'] },
    lavaling:     { col: '#6a4040', shape: 'round', feat: ['cracks', 'flame'] },
    shadeling:    { col: '#3a3456', shape: 'tall', feat: ['glow'], glowEyes: true },
    fossilisk:    { col: '#d9c9a3', shape: 'wide', feat: ['tail', 'spikes'] },
    oakwarden:    { col: '#8a6a3f', shape: 'tall', feat: ['horns', 'leaf'], big: true },
    sunscorch:    { col: '#ffb347', shape: 'round', feat: ['halo', 'flame'], big: true },
    deepmaw:      { col: '#1f4f7a', shape: 'wide', feat: ['fins', 'lure', 'teeth'], big: true },
    gravitar:     { col: '#6b5bd6', shape: 'round', feat: ['rings'], big: true }
  };
  function shade(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; var m = function (v) { return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }; return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')'; }
  function wildling(x, cx, oy, frame, dir, kind, eye) {
    var W0 = WILDLINGS[kind], bob = frame === 1 ? 0 : -1, s = W0.big ? 1.15 : 1, f = W0.feat, has = function (k) { return f.indexOf(k) >= 0; };
    var rx = (W0.shape === 'wide' ? 12 : W0.shape === 'tall' ? 8 : 10) * s, ry = (W0.shape === 'wide' ? 7.5 : W0.shape === 'tall' ? 11 : 9) * s;
    var cy = oy + (W0.shape === 'tall' ? 17 : W0.shape === 'wide' ? 21 : 19) + bob, top = cy - ry, flap = frame === 1 ? 0 : 3, sway = frame === 1 ? 0 : (frame - 1) * 2;
    var col = W0.col, dk = shade(col, -0.35), lt = shade(col, 0.45), acc = W0.acc || dk;
    x.lineWidth = 1.5; x.strokeStyle = INK;
    // behind the body
    if (has('halo')) { x.fillStyle = 'rgba(255,214,90,.45)'; x.beginPath(); x.arc(cx, cy - 2, rx + 5, 0, 7); x.fill(); }
    if (has('glow')) { x.fillStyle = W0.glowEyes ? 'rgba(160,120,255,.3)' : 'rgba(255,240,140,.4)'; x.beginPath(); x.arc(cx, cy, rx + 4, 0, 7); x.fill(); }
    if (has('wings')) { x.fillStyle = W0.acc ? shade(W0.acc, 0.3) : 'rgba(220,240,255,.85)'; [-1, 1].forEach(function (d) { x.beginPath(); x.ellipse(cx + d * (rx + 2), cy - 5 - flap, 6, 8 - flap / 2, d * 0.5, 0, 7); x.fill(); x.stroke(); }); }
    if (has('fins')) { x.fillStyle = dk; [-1, 1].forEach(function (d) { x.beginPath(); x.moveTo(cx + d * rx * 0.8, cy); x.lineTo(cx + d * (rx + 6), cy - 4 + sway); x.lineTo(cx + d * (rx + 5), cy + 5); x.closePath(); x.fill(); x.stroke(); }); x.beginPath(); x.moveTo(cx - 3, top + 1); x.lineTo(cx, top - 6); x.lineTo(cx + 4, top + 1); x.closePath(); x.fill(); x.stroke(); }
    if (has('tail')) { x.strokeStyle = dk; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx + rx * 0.6, cy + 3); x.quadraticCurveTo(cx + rx + 7, cy + 4 + sway, cx + rx + 5, cy - 6); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5; }
    if (has('bolt')) { x.fillStyle = '#ffc845'; x.beginPath(); x.moveTo(cx + rx - 1, cy); x.lineTo(cx + rx + 7, cy - 6 + sway); x.lineTo(cx + rx + 4, cy - 6 + sway); x.lineTo(cx + rx + 9, cy - 13); x.lineTo(cx + rx + 1, cy - 5); x.lineTo(cx + rx + 4, cy - 5); x.closePath(); x.fill(); x.stroke(); }
    if (has('rings')) { x.strokeStyle = '#ffc845'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy + 1, rx + 6, 4, -0.25, Math.PI, 2 * Math.PI); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5; }
    // feet
    if (!has('tentacles')) { x.fillStyle = dk; x.fillRect(cx - rx * 0.6 - 1, cy + ry - 2 + (frame === 0 ? -1 : 0), 5, 3); x.fillRect(cx + rx * 0.6 - 4, cy + ry - 2 + (frame === 2 ? -1 : 0), 5, 3); }
    // body
    x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); x.stroke();
    x.fillStyle = lt; x.beginPath(); x.ellipse(cx, cy + ry * 0.35, rx * 0.6, ry * 0.45, 0, 0, 7); x.fill();
    if (has('tentacles')) { x.strokeStyle = W0.acc || dk; x.lineWidth = 2.6; [-6, -2, 2, 6].forEach(function (d, n) { x.beginPath(); x.moveTo(cx + d, cy + ry - 1); x.quadraticCurveTo(cx + d + (n % 2 ? sway : -sway), cy + ry + 3, cx + d, oy + 31); x.stroke(); }); x.strokeStyle = INK; x.lineWidth = 1.5; }
    if (has('stripes')) { x.fillStyle = '#2a2440'; [-0.35, 0.15].forEach(function (k) { x.fillRect(cx - rx + 2, cy + ry * k, rx * 2 - 4, 2.5); }); }
    if (has('cracks')) { x.strokeStyle = '#ff8a3c'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx - 6, cy + 2); x.lineTo(cx - 2, cy + 5); x.lineTo(cx - 3, cy + 8); x.moveTo(cx + 5, cy - 1); x.lineTo(cx + 2, cy + 3); x.lineTo(cx + 6, cy + 6); x.stroke(); x.strokeStyle = INK; }
    if (has('shell')) { x.fillStyle = acc; x.beginPath(); x.ellipse(cx, cy - 2, rx * 0.95, ry * 0.75, 0, Math.PI, 2 * Math.PI); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(cx, cy - 2 - ry * 0.75); x.lineTo(cx, cy - 2); x.moveTo(cx - rx * 0.5, cy - 2 - ry * 0.6); x.lineTo(cx - rx * 0.3, cy - 2); x.moveTo(cx + rx * 0.5, cy - 2 - ry * 0.6); x.lineTo(cx + rx * 0.3, cy - 2); x.stroke(); }
    if (has('swirl')) { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 1.8; x.beginPath(); x.arc(cx, cy + 2, rx + 3, 0.3 + sway * 0.2, 2.2 + sway * 0.2); x.stroke(); x.beginPath(); x.arc(cx, cy + 1, rx + 5, 3.4 + sway * 0.2, 5 + sway * 0.2); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5; }
    if (has('claws')) { x.fillStyle = dk; [-1, 1].forEach(function (d) { x.beginPath(); x.arc(cx + d * (rx + 2), cy + 2 - flap / 2, 3.5, 0, 7); x.fill(); x.stroke(); }); }
    // on top of the head
    if (has('sprout')) { x.strokeStyle = '#3d8f3a'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx, top + 1); x.lineTo(cx, top - 5); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5; x.fillStyle = '#5fc24f'; [-1, 1].forEach(function (d) { x.beginPath(); x.ellipse(cx + d * 4, top - 6 + (d > 0 ? sway / 2 : -sway / 2), 4.5, 2.5, d * 0.5, 0, 7); x.fill(); x.stroke(); }); }
    if (has('leaf')) { x.fillStyle = '#4fae4a'; [-6, 0, 6].forEach(function (d) { x.beginPath(); x.ellipse(cx + d, top - 1, 3.5, 5.5, d * 0.08, 0, 7); x.fill(); x.stroke(); }); }
    if (has('antenna')) { [-1, 1].forEach(function (d) { x.beginPath(); x.moveTo(cx + d * 3, top + 1); x.lineTo(cx + d * 6, top - 6); x.stroke(); x.fillStyle = acc; x.beginPath(); x.arc(cx + d * 6, top - 6, 1.8, 0, 7); x.fill(); }); }
    if (has('flame')) { var fl = frame === 1 ? 0 : 1.5; x.fillStyle = '#ff6b3c'; x.beginPath(); x.moveTo(cx - 6, top + 3); x.quadraticCurveTo(cx - 7, top - 6, cx - 1, top - 10 - fl); x.quadraticCurveTo(cx + 1, top - 5, cx + 4, top - 8 + fl); x.quadraticCurveTo(cx + 8, top - 2, cx + 6, top + 3); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#ffd34d'; x.beginPath(); x.ellipse(cx, top - 1, 2.5, 4, 0, 0, 7); x.fill(); }
    if (has('spikes')) { x.fillStyle = has('flower') ? '#e8f3c8' : dk; for (var sp = -2; sp <= 2; sp++) { var sx = cx + sp * rx * 0.38, sy = cy - Math.sqrt(Math.max(0, 1 - Math.pow(sp * 0.38, 2))) * ry; x.beginPath(); x.moveTo(sx - 2, sy + 1); x.lineTo(sx, sy - 4); x.lineTo(sx + 2, sy + 1); x.closePath(); x.fill(); x.stroke(); } }
    if (has('flower')) { x.fillStyle = '#ff8fc8'; [0, 1.26, 2.51, 3.77, 5.03].forEach(function (a) { x.beginPath(); x.arc(cx + 5 + Math.cos(a) * 2.6, top + 1 + Math.sin(a) * 2.6, 1.9, 0, 7); x.fill(); }); x.fillStyle = '#ffe066'; x.beginPath(); x.arc(cx + 5, top + 1, 1.5, 0, 7); x.fill(); }
    if (has('crystal')) { x.fillStyle = acc; [[-5, 7], [0, 10], [5, 6]].forEach(function (c) { x.beginPath(); x.moveTo(cx + c[0] - 2.5, top + 3); x.lineTo(cx + c[0], top + 3 - c[1]); x.lineTo(cx + c[0] + 2.5, top + 3); x.closePath(); x.fill(); x.stroke(); }); }
    if (has('frond')) { x.strokeStyle = '#3fa08a'; x.lineWidth = 2.5; [-1, 1].forEach(function (d) { x.beginPath(); x.moveTo(cx + d * 2, top + 2); x.quadraticCurveTo(cx + d * 9 + sway, top - 2, cx + d * 7, top - 9); x.stroke(); }); x.strokeStyle = INK; x.lineWidth = 1.5; }
    if (has('cap')) { x.fillStyle = acc; x.beginPath(); x.ellipse(cx, top + 3, rx + 5, 7, 0, Math.PI, 2 * Math.PI); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#fff'; [[-6, -1], [0, -5], [6, -1]].forEach(function (d) { x.beginPath(); x.arc(cx + d[0], top + 3 + d[1], 1.8, 0, 7); x.fill(); }); }
    if (has('horns')) { x.fillStyle = '#efe2c0'; [-1, 1].forEach(function (d) { x.beginPath(); x.moveTo(cx + d * 3, top + 2); x.lineTo(cx + d * 9, top - 6); x.lineTo(cx + d * 6, top + 3); x.closePath(); x.fill(); x.stroke(); }); }
    if (has('mag')) { x.strokeStyle = '#e2514a'; x.lineWidth = 3.5; x.beginPath(); x.arc(cx, top - 2, 5, Math.PI, 2 * Math.PI); x.stroke(); x.strokeStyle = '#e8ecf2'; x.beginPath(); x.moveTo(cx - 5, top - 2); x.lineTo(cx - 5, top + 2); x.moveTo(cx + 5, top - 2); x.lineTo(cx + 5, top + 2); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5; }
    if (has('lure')) { x.beginPath(); x.moveTo(cx, top + 1); x.quadraticCurveTo(cx + 4, top - 8, cx + 9, top - 5); x.stroke(); x.fillStyle = '#fff36b'; x.beginPath(); x.arc(cx + 9, top - 5, 2.5 + (frame === 1 ? 0 : 0.6), 0, 7); x.fill(); }
    if (has('rings')) { x.strokeStyle = '#ffc845'; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy + 1, rx + 6, 4, -0.25, 0, Math.PI); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5; }
    if (has('bubbles')) { x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 1.2; [[rx + 3, -8, 2], [rx + 6, -13, 1.4]].forEach(function (b) { x.beginPath(); x.arc(cx + b[0], cy + b[1] - flap, b[2], 0, 7); x.stroke(); }); x.strokeStyle = INK; x.lineWidth = 1.5; }
    // the face
    if (dir === 'up') return;
    var ex = dir === 'left' ? -3 : dir === 'right' ? 3 : 0, ey = cy - ry * 0.25;
    if (W0.glowEyes) { x.fillStyle = '#c9b8ff'; x.fillRect(cx - 5 + ex, ey - 1, 3, 3); x.fillRect(cx + 2 + ex, ey - 1, 3, 3); }
    else { eye(cx - 4 * s + ex, ey, 2.6 * s); eye(cx + 4 * s + ex, ey, 2.6 * s); }
    if (has('cheeks')) { x.fillStyle = '#ff6b5e'; x.beginPath(); x.arc(cx - rx + 3 + ex, ey + 4, 2.3, 0, 7); x.arc(cx + rx - 3 + ex, ey + 4, 2.3, 0, 7); x.fill(); }
    if (has('nose')) { x.fillStyle = '#ff8fa3'; x.beginPath(); x.arc(cx + ex, ey + 4, 2.2, 0, 7); x.fill(); x.stroke(); }
    if (has('teeth')) { x.fillStyle = '#fff'; for (var t9 = -2; t9 <= 2; t9++) { x.beginPath(); x.moveTo(cx + t9 * 3 - 1.5 + ex, ey + 4); x.lineTo(cx + t9 * 3 + ex, ey + 7); x.lineTo(cx + t9 * 3 + 1.5 + ex, ey + 4); x.fill(); } }
  }
  function critter(x, ox, oy, frame, dir, kind) {
    var cx = ox + 16, bob = frame === 1 ? 0 : -1, eye = function (ex, ey, r) { x.fillStyle = '#fff'; x.beginPath(); x.arc(ex, ey, r, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(ex + (dir === 'left' ? -1 : dir === 'right' ? 1 : 0), ey + 0.5, r * 0.55, 0, 7); x.fill(); };
    x.lineWidth = 1.5; x.strokeStyle = INK;
    x.fillStyle = 'rgba(0,0,0,.2)'; x.beginPath(); x.ellipse(cx, oy + 29, 9, 3, 0, 0, 7); x.fill();
    if (kind === 'mite') {
      x.strokeStyle = '#5a2a10'; x.lineWidth = 2;
      for (var l = 0; l < 3; l++) { var sw = (frame === 1 ? 0 : (l % 2 ? 2 : -2) * (frame - 1)); x.beginPath(); x.moveTo(cx - 6, oy + 18 + l * 3); x.lineTo(cx - 12, oy + 20 + l * 3 + sw); x.moveTo(cx + 6, oy + 18 + l * 3); x.lineTo(cx + 12, oy + 20 + l * 3 - sw); x.stroke(); }
      x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#b5652a'; x.beginPath(); x.ellipse(cx, oy + 19 + bob, 10, 8, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#7a3410'; [[-4, 16], [4, 21], [1, 14], [-5, 22]].forEach(function (d) { x.beginPath(); x.arc(cx + d[0], oy + d[1] + bob, 2, 0, 7); x.fill(); });
      if (dir !== 'up') { eye(cx - 4, oy + 13 + bob, 3); eye(cx + 4, oy + 13 + bob, 3); }
      x.beginPath(); x.moveTo(cx - 3, oy + 10 + bob); x.lineTo(cx - 7, oy + 4 + bob); x.moveTo(cx + 3, oy + 10 + bob); x.lineTo(cx + 7, oy + 4 + bob); x.stroke();
    } else if (kind === 'crab') {
      x.fillStyle = '#8fa3b8';
      var claw = frame === 1 ? 0 : 2;
      [[-1, 1], [1, 1]].forEach(function (d) { x.beginPath(); x.arc(cx + d[0] * 12, oy + 13 - claw + bob, 4.5, 0, 7); x.fill(); x.stroke(); });
      x.strokeStyle = '#4d5d70'; x.lineWidth = 2; for (var k = 0; k < 3; k++) { x.beginPath(); x.moveTo(cx - 7, oy + 21 + k * 2); x.lineTo(cx - 13, oy + 25 + k * 2); x.moveTo(cx + 7, oy + 21 + k * 2); x.lineTo(cx + 13, oy + 25 + k * 2); x.stroke(); }
      x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#b9c8d8'; x.beginPath(); x.ellipse(cx, oy + 20 + bob, 10, 7, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#e8f0f8'; x.fillRect(cx - 5, oy + 17 + bob, 3, 2); x.fillRect(cx + 2, oy + 19 + bob, 4, 2);
      if (dir !== 'up') { eye(cx - 4, oy + 11 + bob, 2.6); eye(cx + 4, oy + 11 + bob, 2.6); }
    } else if (kind === 'bat') {
      var flap = frame === 1 ? 0 : 5;
      x.fillStyle = '#5a4a7a';
      [[-1], [1]].forEach(function (d) { var s2 = d[0]; x.beginPath(); x.moveTo(cx + s2 * 5, oy + 14); x.lineTo(cx + s2 * 15, oy + 6 + flap); x.lineTo(cx + s2 * 12, oy + 16 + flap / 2); x.lineTo(cx + s2 * 15, oy + 20); x.lineTo(cx + s2 * 5, oy + 19); x.closePath(); x.fill(); x.stroke(); });
      x.fillStyle = '#6e5c94'; x.beginPath(); x.arc(cx, oy + 16 + bob, 7, 0, 7); x.fill(); x.stroke();
      x.beginPath(); x.moveTo(cx - 5, oy + 11 + bob); x.lineTo(cx - 4, oy + 5 + bob); x.lineTo(cx - 1, oy + 10 + bob); x.moveTo(cx + 5, oy + 11 + bob); x.lineTo(cx + 4, oy + 5 + bob); x.lineTo(cx + 1, oy + 10 + bob); x.fill(); x.stroke();
      if (dir !== 'up') { x.fillStyle = '#ffc845'; x.fillRect(cx - 4, oy + 14 + bob, 3, 3); x.fillRect(cx + 1, oy + 14 + bob, 3, 3); }
    } else if (kind === 'jelly') {   // reef: a grumpy jellyfish
      var sway = frame === 1 ? 0 : (frame - 1) * 2;
      x.strokeStyle = '#d77fb0'; x.lineWidth = 2;
      [-6, -2, 2, 6].forEach(function (d, n) { x.beginPath(); x.moveTo(cx + d, oy + 18 + bob); x.quadraticCurveTo(cx + d + (n % 2 ? sway : -sway), oy + 23, cx + d, oy + 29); x.stroke(); });
      x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = 'rgba(255,150,200,.9)'; x.beginPath(); x.moveTo(cx - 11, oy + 18 + bob); x.quadraticCurveTo(cx - 11, oy + 4 + bob, cx, oy + 4 + bob); x.quadraticCurveTo(cx + 11, oy + 4 + bob, cx + 11, oy + 18 + bob); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(cx - 4, oy + 9 + bob, 3, 2, -0.5, 0, 7); x.fill();
      if (dir !== 'up') { eye(cx - 4, oy + 13 + bob, 2.4); eye(cx + 4, oy + 13 + bob, 2.4); }
    } else if (kind === 'cloudling') {   // sky: a storm cloud with a temper
      x.fillStyle = '#e8ecf6'; [[0, 18, 9], [-8, 20, 6], [8, 20, 6], [-3, 12, 6], [5, 13, 5]].forEach(function (b) { x.beginPath(); x.arc(cx + b[0], oy + b[1] + bob, b[2], 0, 7); x.fill(); x.stroke(); });
      x.fillStyle = '#e8ecf6'; x.fillRect(cx - 12, oy + 17 + bob, 24, 6);
      x.fillStyle = '#ffc845'; x.beginPath(); x.moveTo(cx + 2, oy + 24); x.lineTo(cx - 2, oy + 29); x.lineTo(cx + 1, oy + 29); x.lineTo(cx - 1, oy + 33); x.lineTo(cx + 4, oy + 27); x.lineTo(cx + 1, oy + 27); x.closePath(); if (frame !== 1) x.fill();
      if (dir !== 'up') { eye(cx - 4, oy + 17 + bob, 2.4); eye(cx + 4, oy + 17 + bob, 2.4); x.strokeStyle = INK; x.beginPath(); x.moveTo(cx - 7, oy + 13 + bob); x.lineTo(cx - 2, oy + 15 + bob); x.moveTo(cx + 7, oy + 13 + bob); x.lineTo(cx + 2, oy + 15 + bob); x.stroke(); }
    } else if (kind === 'chromo') {   // cell: an X-shaped chromosome (two sister chromatids joined at the centromere)
      var wig = frame === 1 ? 0 : (frame - 1) * 1.5;
      x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 9;
      x.beginPath(); x.moveTo(cx - 9 - wig, oy + 6 + bob); x.lineTo(cx + 9 - wig, oy + 28); x.moveTo(cx + 9 + wig, oy + 6 + bob); x.lineTo(cx - 9 + wig, oy + 28); x.stroke();
      x.lineWidth = 6; x.strokeStyle = '#9b6cff'; x.beginPath(); x.moveTo(cx - 9 - wig, oy + 6 + bob); x.lineTo(cx + 9 - wig, oy + 28); x.stroke();
      x.strokeStyle = '#ff7ab8'; x.beginPath(); x.moveTo(cx + 9 + wig, oy + 6 + bob); x.lineTo(cx - 9 + wig, oy + 28); x.stroke();
      x.lineCap = 'butt'; x.lineWidth = 1.5; x.fillStyle = '#ffc845'; x.beginPath(); x.arc(cx, oy + 17 + bob / 2, 3, 0, 7); x.fill(); x.stroke();
      if (dir !== 'up') { eye(cx - 6, oy + 11 + bob, 2.4); eye(cx + 6, oy + 11 + bob, 2.4); }
    } else if (kind === 'cellblob') {   // cell: a whole cell, pinching in two
      var pinch = frame === 1 ? 0 : 1.5;
      x.fillStyle = '#9fe0b0'; x.beginPath(); x.ellipse(cx - 6, oy + 18 + bob, 9, 10 - pinch, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(cx + 6, oy + 18 + bob, 9, 10 - pinch, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#9fe0b0'; x.fillRect(cx - 6, oy + 11 + bob, 12, 14);
      x.fillStyle = '#5a3f9a'; x.beginPath(); x.arc(cx - 7, oy + 20 + bob, 3, 0, 7); x.fill(); x.beginPath(); x.arc(cx + 7, oy + 20 + bob, 3, 0, 7); x.fill();
      if (dir !== 'up') { eye(cx - 4, oy + 13 + bob, 2.4); eye(cx + 4, oy + 13 + bob, 2.4); }
    } else if (kind === 'food') {   // body: a lump of half-chewed food
      x.fillStyle = '#c99a5b'; x.beginPath(); x.moveTo(cx - 11, oy + 26); x.quadraticCurveTo(cx - 13, oy + 10 + bob, cx - 3, oy + 8 + bob); x.quadraticCurveTo(cx + 4, oy + 4 + bob, cx + 10, oy + 11 + bob); x.quadraticCurveTo(cx + 14, oy + 20, cx + 10, oy + 26); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#a8763a'; [[-5, 20], [4, 22], [6, 14], [-7, 13]].forEach(function (d) { x.beginPath(); x.arc(cx + d[0], oy + d[1] + bob, 1.8, 0, 7); x.fill(); });
      x.fillStyle = '#f6eedd'; x.fillRect(cx - 2, oy + 22 + bob, 3, 2);
      if (dir !== 'up') { eye(cx - 4, oy + 14 + bob, 2.4); eye(cx + 4, oy + 14 + bob, 2.4); }
    } else if (kind === 'organ') {   // body: a grumpy organ (liver red-brown)
      x.fillStyle = '#9a3b3b'; x.beginPath(); x.moveTo(cx - 12, oy + 14 + bob); x.quadraticCurveTo(cx - 6, oy + 5 + bob, cx + 8, oy + 7 + bob); x.quadraticCurveTo(cx + 14, oy + 10 + bob, cx + 11, oy + 18 + bob); x.quadraticCurveTo(cx + 2, oy + 28, cx - 10, oy + 24); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = 'rgba(255,255,255,.3)'; x.beginPath(); x.ellipse(cx - 3, oy + 11 + bob, 4, 2, -0.3, 0, 7); x.fill();
      if (dir !== 'up') { eye(cx - 4, oy + 16 + bob, 2.4); eye(cx + 4, oy + 15 + bob, 2.4); x.beginPath(); x.moveTo(cx - 7, oy + 11 + bob); x.lineTo(cx - 2, oy + 13 + bob); x.moveTo(cx + 7, oy + 10 + bob); x.lineTo(cx + 2, oy + 12 + bob); x.stroke(); }
    } else if (kind === 'peapod') {   // garden: a pea pod crewmate, peas peeking out, a curly tendril on top
      var open_ = frame === 1 ? 0 : 1.5;
      x.strokeStyle = '#2f7d4a'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx + 2, oy + 8 + bob); x.quadraticCurveTo(cx + 8, oy + 2 + bob, cx + 4, oy + 1 + bob); x.quadraticCurveTo(cx + 1, oy + 2 + bob, cx + 4, oy + 5 + bob); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#5fb84a'; x.beginPath(); x.moveTo(cx - 13, oy + 20 + bob); x.quadraticCurveTo(cx - 6, oy + 7 + bob, cx + 13, oy + 11 + bob); x.quadraticCurveTo(cx + 10, oy + 27, cx - 13, oy + 20 + bob); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#3f9a5c'; x.beginPath(); x.moveTo(cx - 10, oy + 19 + bob); x.quadraticCurveTo(cx, oy + 13 - open_ + bob, cx + 10, oy + 13 + bob); x.quadraticCurveTo(cx + 2, oy + 20 + open_ + bob, cx - 10, oy + 19 + bob); x.fill();
      [[-6, 17.5, '#b6f07a'], [0, 16, '#b6f07a'], [6, 14.5, '#b6f07a']].forEach(function (pea) { x.fillStyle = pea[2]; x.beginPath(); x.arc(cx + pea[0], oy + pea[1] + bob, 3.4, 0, 7); x.fill(); x.stroke(); });
      if (dir !== 'up') { x.fillStyle = INK; x.beginPath(); x.arc(cx - 1, oy + 15.5 + bob, 1.1, 0, 7); x.arc(cx + 1.6, oy + 15.5 + bob, 1.1, 0, 7); x.fill(); eye(cx - 6, oy + 10 + bob, 2.4); eye(cx + 6, oy + 9 + bob, 2.4); }
    } else if (kind === 'tidepup') {   // a seal pup made of seawater, with a wave-crest tuft and a tail fin: it can carry you across water
      var face2 = dir === 'left' ? -1 : 1;
      x.fillStyle = '#2f8fd0'; x.beginPath(); x.moveTo(cx - face2 * 9, oy + 22 + bob); x.lineTo(cx - face2 * 16, oy + 17 + bob); x.lineTo(cx - face2 * 15, oy + 26 + bob); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#4fb3f0'; x.beginPath(); x.ellipse(cx, oy + 20 + bob, 11, 8, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#bfe9ff'; x.beginPath(); x.ellipse(cx + face2 * 2, oy + 23 + bob, 6, 4, 0, 0, 7); x.fill();
      x.fillStyle = '#4fb3f0'; x.beginPath(); x.arc(cx + face2 * 4, oy + 12 + bob, 7, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#e8f8ff'; x.beginPath(); x.moveTo(cx + face2 * 1, oy + 6 + bob); x.quadraticCurveTo(cx + face2 * 5, oy + 0 + bob, cx + face2 * 9, oy + 5 + bob); x.quadraticCurveTo(cx + face2 * 5, oy + 4 + bob, cx + face2 * 4, oy + 7 + bob); x.closePath(); x.fill(); x.stroke();
      if (dir !== 'up') { eye(cx + face2 * 1, oy + 11 + bob, 2.3); eye(cx + face2 * 7, oy + 11 + bob, 2.3); x.fillStyle = INK; x.beginPath(); x.arc(cx + face2 * 4, oy + 15 + bob, 1.2, 0, 7); x.fill(); }
    } else if (kind === 'mermaid') {   // Ariel the mermaid: an original sea-folk design, navy hair with a pea-flower clip, a gold-flecked teal tail
      var flick = frame === 1 ? 0 : (frame - 1) * 2;
      [-1, 1].forEach(function (sd) { rr(x, '#26305e', cx + sd * 5 - 2.5, oy + 6 + bob, 5, 12, 2.5); x.stroke(); });   // long hair behind the shoulders
      x.fillStyle = '#2bb3a3'; x.beginPath(); x.moveTo(cx - 6, oy + 18 + bob); x.quadraticCurveTo(cx - 8, oy + 25, cx + 2, oy + 27); x.quadraticCurveTo(cx + 8, oy + 25, cx + 6, oy + 18 + bob); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#1f8f84'; x.beginPath(); x.moveTo(cx + 2, oy + 26); x.lineTo(cx + 11, oy + 21 - flick); x.lineTo(cx + 9, oy + 29); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#ffc845'; [[-2, 21], [2, 23], [-1, 25]].forEach(function (d) { x.fillRect(cx + d[0], oy + d[1] + (d[1] < 24 ? bob : 0), 2, 1.5); });
      x.fillStyle = '#e0a880'; x.beginPath(); x.ellipse(cx, oy + 16 + bob, 5, 3.5, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#ff9b71'; x.fillRect(cx - 5, oy + 15 + bob, 10, 3); x.strokeRect(cx - 5, oy + 15 + bob, 10, 3);
      x.fillStyle = '#e0a880'; x.beginPath(); x.arc(cx, oy + 9 + bob, 5, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#26305e'; x.beginPath(); x.arc(cx, oy + 8 + bob, 5.6, Math.PI, 0); x.closePath(); x.fill(); x.stroke();   // fringe
      x.fillStyle = '#b98cf0'; x.beginPath(); x.arc(cx + 5, oy + 4 + bob, 2, 0, 7); x.fill(); x.stroke();
      if (dir !== 'up') { x.fillStyle = INK; x.fillRect(cx - 3, oy + 9 + bob, 1.6, 1.6); x.fillRect(cx + 1.4, oy + 9 + bob, 1.6, 1.6); x.fillStyle = '#ff8fa3'; x.fillRect(cx - 1, oy + 12 + bob, 2, 1); }
    } else if (kind === 'nucling') {   // radioactive decay: a glowing nucleus (protons red, neutrons grey), an alpha, beta and gamma orbiting it
      var spin = frame * 2.1;
      x.fillStyle = 'rgba(120,255,140,.28)'; x.beginPath(); x.arc(cx, oy + 17 + bob, 14, 0, 7); x.fill();
      [[-4, 14, '#ff6f61'], [4, 13, '#b3b1c8'], [-2, 21, '#b3b1c8'], [5, 21, '#ff6f61'], [0, 17, '#ff6f61']].forEach(function (n) { x.fillStyle = n[2]; x.beginPath(); x.arc(cx + n[0], oy + n[1] + bob, 4.5, 0, 7); x.fill(); x.stroke(); });
      [['#ff6f61', 0], ['#5aa9ff', 2.1], ['#ffd35c', 4.2]].forEach(function (o) { x.fillStyle = o[0]; x.beginPath(); x.arc(cx + Math.cos(spin + o[1]) * 13, oy + 17 + bob + Math.sin(spin + o[1]) * 6, 2, 0, 7); x.fill(); });
      if (dir !== 'up') { eye(cx - 3, oy + 15 + bob, 2.1); eye(cx + 3, oy + 15 + bob, 2.1); }
    } else if (kind === 'gogglet') {   // safety: a round lab buddy in oversized goggles
      x.fillStyle = '#ffd35c'; x.beginPath(); x.arc(cx, oy + 19 + bob, 10, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#ff8a3d'; x.fillRect(cx - 11, oy + 12 + bob, 22, 3);
      if (dir !== 'up') { [[-5, 0], [5, 0]].forEach(function (g) { x.fillStyle = 'rgba(160,230,255,.85)'; x.beginPath(); x.arc(cx + g[0], oy + 16 + bob, 4.5, 0, 7); x.fill(); x.stroke(); }); x.fillStyle = INK; x.beginPath(); x.arc(cx - 5, oy + 16 + bob, 1.5, 0, 7); x.arc(cx + 5, oy + 16 + bob, 1.5, 0, 7); x.fill(); x.beginPath(); x.arc(cx, oy + 22 + bob, 2.5, 0.2, Math.PI - 0.2); x.stroke(); }
    } else if (kind === 'enzymite') {   // digestion: a lumpy enzyme with a square active-site notch, a food molecule waiting to fit
      x.fillStyle = '#ff7aa8'; x.beginPath(); x.moveTo(cx - 11, oy + 12 + bob); x.quadraticCurveTo(cx - 13, oy + 28, cx, oy + 28); x.quadraticCurveTo(cx + 13, oy + 28, cx + 11, oy + 12 + bob);
      x.lineTo(cx + 4, oy + 12 + bob); x.lineTo(cx + 4, oy + 17 + bob); x.lineTo(cx - 4, oy + 17 + bob); x.lineTo(cx - 4, oy + 12 + bob); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#ffd35c'; rr(x, null, cx - 3, oy + (frame === 1 ? 7 : 9) + bob, 6, 5, 1); x.fill(); x.stroke();
      if (dir !== 'up') { eye(cx - 6, oy + 20 + bob, 2.3); eye(cx + 6, oy + 20 + bob, 2.3); x.beginPath(); x.arc(cx, oy + 24 + bob, 2, 0.2, Math.PI - 0.2); x.stroke(); }
    } else if (kind === 'glowmote') {   // periodic table: a noble-gas glow bubble with an electron ring
      x.fillStyle = 'rgba(255,110,200,.3)'; x.beginPath(); x.arc(cx, oy + 17 + bob, 13, 0, 7); x.fill();
      x.fillStyle = '#ff6ec8'; x.beginPath(); x.arc(cx, oy + 17 + bob, 8, 0, 7); x.fill(); x.stroke();
      x.strokeStyle = '#ffe6f6'; x.lineWidth = 1.2; x.beginPath(); x.ellipse(cx, oy + 17 + bob, 13, 5, -0.4, 0, 7); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#ffe6f6'; x.beginPath(); x.arc(cx + (frame === 1 ? 11 : -11), oy + 13 + bob, 1.8, 0, 7); x.fill();
      if (dir !== 'up') { eye(cx - 3, oy + 16 + bob, 2.1); eye(cx + 3, oy + 16 + bob, 2.1); }
    } else if (kind === 'rustling') {   // reactivity: a little iron bot, rust patches on its shell
      x.fillStyle = '#8d97a6'; rr(x, null, cx - 10, oy + 9 + bob, 20, 18, 4); x.fill(); x.stroke();
      x.fillStyle = '#b5612a'; [[-6, 13, 4], [4, 22, 3], [6, 12, 2]].forEach(function (r) { x.beginPath(); x.arc(cx + r[0], oy + r[1] + bob, r[2], 0, 7); x.fill(); });
      x.strokeStyle = '#5f6875'; x.beginPath(); x.moveTo(cx, oy + 9 + bob); x.lineTo(cx, oy + 4 + bob); x.stroke(); x.strokeStyle = INK; x.fillStyle = '#ffc845'; x.beginPath(); x.arc(cx, oy + 4 + bob, 2, 0, 7); x.fill(); x.stroke();
      if (dir !== 'up') { eye(cx - 4, oy + 16 + bob, 2.4); eye(cx + 4, oy + 16 + bob, 2.4); }
    } else if (kind === 'taxbug') {   // taxonomy: a beetle with a key-shaped horn
      var leg = frame === 1 ? 0 : (frame - 1) * 2;
      x.strokeStyle = '#2c2440'; x.lineWidth = 1.8; [-1, 1].forEach(function (sd) { for (var l2 = 0; l2 < 3; l2++) { x.beginPath(); x.moveTo(cx + sd * 6, oy + 16 + l2 * 4); x.lineTo(cx + sd * 11, oy + 18 + l2 * 4 + (l2 % 2 ? leg : -leg)); x.stroke(); } });
      x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#3aa86b'; x.beginPath(); x.ellipse(cx, oy + 20 + bob, 8, 9, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.moveTo(cx, oy + 12 + bob); x.lineTo(cx, oy + 29); x.stroke();
      x.fillStyle = '#ffc845'; x.beginPath(); x.arc(cx, oy + 6 + bob, 3, 0, 7); x.fill(); x.stroke(); x.fillRect(cx - 1, oy + 8 + bob, 2, 4);
      if (dir !== 'up') { eye(cx - 3, oy + 14 + bob, 2); eye(cx + 3, oy + 14 + bob, 2); }
    } else if (kind === 'bondling') {   // bonding: a cation and an anion stuck together
      x.fillStyle = '#ff6b5e'; x.beginPath(); x.arc(cx - 5, oy + 19 + bob, 7, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#5aa9ff'; x.beginPath(); x.arc(cx + 6, oy + 18 + bob, 8, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#fff'; x.font = 'bold 9px sans-serif'; x.fillText('+', cx - 8, oy + 27 + bob); x.fillText('−', cx + 4, oy + 28 + bob);
      if (dir !== 'up') { eye(cx - 6, oy + 16 + bob, 2.2); eye(cx + 6, oy + 15 + bob, 2.2); }
    } else if (kind === 'boing') {   // forces: a coil spring with a face on top
      var sq = frame === 1 ? 0 : (frame === 0 ? 2 : -2), top = oy + 15 + sq;
      x.strokeStyle = '#8a93a3'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 5, oy + 28);
      for (var cz = 1; cz <= 6; cz++) x.lineTo(cx + (cz % 2 ? 5 : -5), oy + 28 - cz * (28 - (top - oy)) / 6);
      x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#7fd36b'; x.beginPath(); x.arc(cx, top - 4, 7, 0, 7); x.fill(); x.stroke();
      if (dir !== 'up') { eye(cx - 3, top - 5, 2.1); eye(cx + 3, top - 5, 2.1); }
    } else if (kind === 'electron') {   // sky: a spare electron, fizzing with negative charge
      x.fillStyle = 'rgba(111,195,255,.35)'; x.beginPath(); x.arc(cx, oy + 17 + bob, 13, 0, 7); x.fill();
      x.fillStyle = '#6fc3ff'; x.beginPath(); x.arc(cx, oy + 17 + bob, 9, 0, 7); x.fill(); x.stroke();
      x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.beginPath(); x.moveTo(cx - 3, oy + 22 + bob); x.lineTo(cx + 3, oy + 22 + bob); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5;
      if (dir !== 'up') { eye(cx - 3, oy + 15 + bob, 2.2); eye(cx + 3, oy + 15 + bob, 2.2); }
    } else if (kind === 'raptor') {   // jungle: a small, snappy dinosaur
      var step = frame === 1 ? 0 : (frame - 1) * 2, face = dir === 'left' ? -1 : 1;
      x.fillStyle = '#4f9a3c'; x.beginPath(); x.moveTo(cx - face * 6, oy + 18 + bob); x.lineTo(cx - face * 15, oy + 13 + bob); x.lineTo(cx - face * 6, oy + 22 + bob); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#2f5a22'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx - 3, oy + 23); x.lineTo(cx - 4 + step, oy + 29); x.moveTo(cx + 3, oy + 23); x.lineTo(cx + 4 - step, oy + 29); x.stroke();
      x.strokeStyle = INK; x.lineWidth = 1.5;
      x.fillStyle = '#5fb84a'; x.beginPath(); x.ellipse(cx, oy + 19 + bob, 8, 6, 0, 0, 7); x.fill(); x.stroke();
      x.beginPath(); x.ellipse(cx + face * 7, oy + 11 + bob, 6, 5, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#f6eedd'; x.fillRect(cx + face * 9 - 1, oy + 14 + bob, 2, 2); x.fillRect(cx + face * 11 - 1, oy + 13 + bob, 2, 2);
      x.fillStyle = '#ffc845'; [[-2, 14], [1, 13], [4, 15]].forEach(function (s) { x.beginPath(); x.moveTo(cx + s[0] - 2, oy + s[1] + bob); x.lineTo(cx + s[0], oy + s[1] - 4 + bob); x.lineTo(cx + s[0] + 2, oy + s[1] + bob); x.fill(); });
      if (dir !== 'up') eye(cx + face * 8, oy + 9 + bob, 2.4);
    } else if (WILDLINGS[kind]) { wildling(x, cx, oy, frame, dir, kind, eye);
    } else {   // fizz: round, fluffy, a little spark on top
      var hop = frame === 1 ? 0 : -2;
      x.fillStyle = '#f2c14e'; x.beginPath(); x.moveTo(cx, oy + 4 + hop); x.lineTo(cx + 4, oy + 9 + hop); x.lineTo(cx + 1, oy + 9 + hop); x.lineTo(cx + 3, oy + 13 + hop); x.lineTo(cx - 3, oy + 8 + hop); x.lineTo(cx, oy + 8 + hop); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#8fe3ff'; x.beginPath(); x.ellipse(cx, oy + 19 + hop, 10, 9, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#c9f3ff'; x.beginPath(); x.ellipse(cx, oy + 22 + hop, 6, 5, 0, 0, 7); x.fill();
      x.fillStyle = '#6fc3e0'; x.fillRect(cx - 7, oy + 27 + hop, 4, 2); x.fillRect(cx + 3, oy + 27 + hop, 4, 2);
      if (dir === 'up') { x.fillStyle = '#6fc3e0'; x.beginPath(); x.arc(cx, oy + 25 + hop, 3, 0, 7); x.fill(); }
      else {
        var ex = dir === 'left' ? -3 : dir === 'right' ? 3 : 0;
        [-4, 4].forEach(function (d) { x.fillStyle = INK; x.beginPath(); x.arc(cx + d + ex, oy + 17 + hop, 2.4, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(cx + d + ex - 1, oy + 15 + hop, 1.5, 1.5); });
        x.fillStyle = '#ff8fa3'; x.beginPath(); x.arc(cx - 7 + ex, oy + 21 + hop, 2, 0, 7); x.arc(cx + 7 + ex, oy + 21 + hop, 2, 0, 7); x.fill();
        x.strokeStyle = INK; x.lineWidth = 1.2; x.beginPath(); x.arc(cx + ex, oy + 20 + hop, 2, 0.2, Math.PI - 0.2); x.stroke();
      }
    }
  }

  var CRITTERS = ['mite', 'crab', 'bat', 'fizz', 'jelly', 'cloudling', 'raptor', 'chromo', 'cellblob', 'food', 'organ', 'electron', 'peapod', 'tidepup', 'gogglet', 'enzymite', 'glowmote', 'rustling', 'taxbug', 'bondling', 'boing', 'mermaid', 'nucling'].concat(Object.keys(WILDLINGS));
  /* ---------- island themes ----------
     island.theme picks a look for the same maps: sea (default harbour), reef (underwater), sky (floating islands),
     jungle (dinosaur island). Only the ground changes here; each theme also has its own monsters (critters below)
     and a colour wash (THEMES[name].wash) that world.js lays over the map. */
  var THEMES = {
    sea: { bg: '#1b5f8c' },
    reef: { bg: '#0d3b66', wash: [0x1a6fa0, 0.16], fog: 0x58b8c8, monsters: ['jelly', 'crab'] },
    sky: { bg: '#8fd3ff', wash: [0xfff2d8, 0.08], fog: 0xf4e6ff, monsters: ['cloudling', 'bat'] },
    jungle: { bg: '#2f6b5a', wash: [0x1f5a2a, 0.12], fog: 0x9ac79a, monsters: ['raptor', 'mite'] },
    body: { bg: '#1b5f8c', fog: 0xffc2d1, monsters: ['food', 'organ'] },   // inside a body: pink walls and floors indoors, the normal island outside
    cell: { bg: '#1b5f8c', fog: 0xbfe9ff, monsters: ['chromo', 'cellblob'] }   // shrunk inside a cell: cytoplasm floor, membrane walls, mitochondria
  };
  function themeTile(x, i, theme) {
    var o = i * T, fill = function (c) { x.fillStyle = c; x.fillRect(o, 0, T, T); };
    var blob = function (cx, cy, r, c) { x.fillStyle = c; x.beginPath(); x.arc(o + cx, cy, r, 0, 7); x.fill(); };
    var seabed = function () { fill('#3f8f8a'); dots(x, o, '#57a9a1', 9, i * 7 + 5); dots(x, o, '#2f7570', 5, i * 3 + 1); };
    if (theme === 'reef') {
      switch (i) {
        case 0: fill('#0d3b66'); [[7, 9, 2], [22, 20, 3], [14, 26, 1.5]].forEach(function (b) { x.strokeStyle = '#4f9fd0'; x.lineWidth = 1.2; x.beginPath(); x.arc(o + b[0], b[1], b[2], 0, 7); x.stroke(); }); return true;
        case 1: fill('#167a8b'); x.strokeStyle = '#4fc0c8'; x.lineWidth = 2; x.beginPath(); x.moveTo(o + 5, 14); x.quadraticCurveTo(o + 11, 10, o + 17, 14); x.stroke(); return true;
        case 2: fill('#d8c9a0'); dots(x, o, '#c2b183', 8, 11); blob(24, 24, 2, '#f2a3b3'); return true;
        case 3: seabed(); return true;
        case 4: fill('#e3d6ac'); dots(x, o, '#cfc08f', 8, 23); return true;
        case 8: seabed(); x.strokeStyle = '#2fbf71'; x.lineWidth = 3; [8, 16, 24].forEach(function (k, n) { x.beginPath(); x.moveTo(o + k, 31); x.quadraticCurveTo(o + k + (n % 2 ? 5 : -5), 18, o + k, 4 + n * 3); x.stroke(); }); x.strokeStyle = INK; x.lineWidth = 1; return true;
        case 10: seabed(); [[9, 20, 5, '#ff7a8a'], [21, 12, 4, '#ffb347'], [22, 24, 3, '#c77dff']].forEach(function (c) { blob(c[0], c[1], c[2], c[3]); blob(c[0] - 2, c[1] - 3, c[2] * 0.6, c[3]); }); return true;
        case 22: seabed(); x.strokeStyle = '#3ad08a'; x.lineWidth = 2; [[5, 28], [12, 30], [19, 27], [26, 29]].forEach(function (b) { x.beginPath(); x.moveTo(o + b[0], b[1]); x.quadraticCurveTo(o + b[0] + 3, b[1] - 8, o + b[0] - 1, b[1] - 15); x.stroke(); }); return true;
        case 23: seabed(); [[4, 4, 9, 7], [17, 6, 10, 8], [7, 18, 11, 8], [20, 20, 8, 7]].forEach(function (c) { rr(x, '#c8c2d8', o + c[0], c[1], c[2], c[3], 3); }); return true;
      }
    } else if (theme === 'sky') {
      var cloud = function (cx, cy, s) { [[0, 0, 7], [-7, 3, 5], [7, 3, 5], [3, -4, 5]].forEach(function (b) { blob(cx + b[0] * s, cy + b[1] * s, b[2] * s, '#ffffff'); }); };
      switch (i) {
        case 0: fill('#8fd3ff'); cloud(10, 10, 0.8); cloud(24, 24, 0.6); return true;
        case 1: fill('#bfe8ff'); cloud(16, 18, 1); return true;
        case 2: fill('#f4f8ff'); dots(x, o, '#d6e6f8', 10, 31); return true;
      }
    } else if (theme === 'body') {   // indoor tiles only: : floor, W wall, K organ lump, Y glowing wall, * villi
      switch (i) {
        case 14: fill('#e8939f'); dots(x, o, '#d77786', 8, 17); dots(x, o, '#f4b3bd', 6, 5); return true;
        case 15: fill('#7a2433'); x.fillStyle = '#93303f'; rr(x, null, o + 2, 3, 13, 10, 5); x.fill(); rr(x, null, o + 17, 9, 13, 10, 5); x.fill(); rr(x, null, o + 5, 20, 14, 9, 5); x.fill(); return true;
        case 16: fill('#e8939f'); rr(x, '#a8324a', o + 3, 5, 26, 22, 10); x.strokeStyle = INK; x.lineWidth = 2; x.stroke(); blob(12, 12, 3, '#c95a6c'); return true;
        case 17: fill('#7a2433'); x.fillStyle = 'rgba(255,200,120,.35)'; x.beginPath(); x.arc(o + 16, 14, 13, 0, 7); x.fill(); blob(16, 14, 5, '#ffd27a'); return true;
        case 18: fill('#e8939f'); [[6, 0], [16, 1], [26, 0]].forEach(function (v) { rr(x, '#f7c0c8', o + v[0] - 4, 6 + v[1], 8, 26, 4); x.strokeStyle = '#c95a6c'; x.lineWidth = 1.5; x.stroke(); x.strokeStyle = '#d33a4a'; x.beginPath(); x.moveTo(o + v[0], 30); x.lineTo(o + v[0], 12 + v[1]); x.stroke(); }); return true;
      }
    } else if (theme === 'cell') {   // indoor tiles only: : cytoplasm, W membrane, K ribosome cluster, Y membrane pore, * mitochondrion
      switch (i) {
        case 14: fill('#bfe3f2'); dots(x, o, '#9fd0e6', 7, 13); dots(x, o, '#e4f6ff', 5, 3); return true;
        case 15: fill('#2f8a8a'); x.fillStyle = '#4fb3a8'; for (var m = 0; m < 4; m++) { x.beginPath(); x.arc(o + 4 + m * 8, 6, 3.5, 0, 7); x.fill(); x.beginPath(); x.arc(o + 4 + m * 8, 26, 3.5, 0, 7); x.fill(); } x.strokeStyle = '#1f5f60'; x.lineWidth = 1.5; for (var m2 = 0; m2 < 4; m2++) { x.beginPath(); x.moveTo(o + 4 + m2 * 8, 10); x.lineTo(o + 4 + m2 * 8, 22); x.stroke(); } return true;
        case 16: fill('#bfe3f2'); x.strokeStyle = '#7a6fc0'; x.lineWidth = 3; x.beginPath(); x.moveTo(o + 3, 10); x.quadraticCurveTo(o + 16, 2, o + 29, 10); x.moveTo(o + 3, 18); x.quadraticCurveTo(o + 16, 10, o + 29, 18); x.moveTo(o + 3, 26); x.quadraticCurveTo(o + 16, 18, o + 29, 26); x.stroke(); [[8, 7], [20, 6], [12, 15], [24, 14], [7, 23], [19, 22]].forEach(function (d) { blob(d[0], d[1], 2, '#3a2f80'); }); return true;
        case 17: fill('#2f8a8a'); blob(16, 16, 7, '#bfe3f2'); x.strokeStyle = '#ffd27a'; x.lineWidth = 2; x.beginPath(); x.arc(o + 16, 16, 9, 0, 7); x.stroke(); return true;
        case 18: fill('#bfe3f2'); rr(x, '#ff9a52', o + 3, 8, 26, 16, 8); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke(); x.strokeStyle = '#c45a1a'; x.beginPath(); x.moveTo(o + 7, 16); for (var f = 0; f < 5; f++) x.lineTo(o + 9 + f * 4, f % 2 ? 11 : 21); x.lineTo(o + 26, 16); x.stroke(); return true;
      }
    } else if (theme === 'jungle') {
      var fern = function (cx, cy, c) { x.strokeStyle = c; x.lineWidth = 2; for (var k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(o + cx, cy); x.quadraticCurveTo(o + cx + k * 5, cy - 10, o + cx + k * 8, cy - 4 - Math.abs(k) * 2); x.stroke(); } };
      switch (i) {
        case 0: fill('#2f6b5a'); x.strokeStyle = '#3f8a6e'; x.lineWidth = 2; x.beginPath(); x.moveTo(o + 4, 12); x.quadraticCurveTo(o + 10, 8, o + 16, 12); x.stroke(); blob(24, 24, 4, '#4f9a5c'); return true;
        case 1: fill('#4a8f6a'); return true;
        case 2: fill('#cdb07a'); dots(x, o, '#b89a60', 9, 13); return true;
        case 4: fill('#8a6a45'); dots(x, o, '#735638', 10, 3); dots(x, o, '#a07e55', 5, 29); return true;
        case 22: x.fillStyle = 'rgba(20,70,25,.25)'; x.fillRect(o, 0, T, T); fern(16, 28, '#2f8a3c'); return true;
        case 8: x.fillStyle = 'rgba(20,70,25,.25)'; x.fillRect(o, 0, T, T); x.fillStyle = '#6b4226'; x.fillRect(o + 14, 14, 5, 17); fern(16, 16, '#2f7d3a'); fern(16, 12, '#3f9a4c'); return true;
        case 3: case 10: case 23: x.fillStyle = 'rgba(20,70,25,.2)'; x.fillRect(o, 0, T, T); return true;   // darker, wetter grass over the pack's tile
      }
    }
    return false;
  }

  var LOOKS = {
    hero:   { skin: '#d9a273', hair: '#2a1d1a', body: '#1fb5a8', legs: '#18294a', extra: 'cap', c1: '#ffc845' },
    pip:    { skin: '#8d5a3b', hair: '#3b2417', body: '#a8a3c7', legs: '#2b3a6b', extra: 'scarf', c1: '#1fb5a8' },
    oldsaw: { skin: '#a8714a', hair: '#cfcfcf', body: '#7a4e2d', legs: '#3a2a1c', extra: 'apron' },
    mira:   { skin: '#e9b98f', hair: '#2a1d3a', body: '#2b3a6b', legs: '#1a1630', extra: 'scarf', c1: '#6fc3ff' },
    tavi:   { skin: '#c98a5e', hair: '#6b2f1f', body: '#ff6f61', legs: '#5a4a2a', extra: 'goggles' },
    kenji:  { skin: '#f0c9a0', hair: '#151515', body: '#eef1f8', legs: '#2b3a6b', extra: 'satchel' },
    fog:    { body: '#a8a3c7' },
    boss:   { body: '#8c86b8', big: true, crown: true }
  };


  /* Props: big pieces of scenery bigger than a tile. Each is drawn once onto a canvas.
     w, h = size in tiles; block = which tiles under it can't be walked on ('all', or a list of [dx, dy]);
     under = drawn below the characters (rugs, puddles). */
  var PROPS = {
    bigtree:  { w: 3, h: 3, block: 'all' },
    mountain: { w: 8, h: 5, block: 'all' },
    palm:     { w: 1, h: 2, block: 'all' },
    boat:     { w: 2, h: 1, block: [] },
    well:     { w: 1, h: 1, block: 'all' },
    barrel:   { w: 1, h: 1, block: 'all' },
    sign:     { w: 1, h: 1, block: 'all' },
    furnace:  { w: 2, h: 2, block: 'all' },
    anvil:    { w: 1, h: 1, block: 'all' },
    table:    { w: 2, h: 1, block: 'all' },
    shelf:    { w: 2, h: 1, block: 'all' },
    bed:      { w: 1, h: 2, block: 'all' },
    rug:      { w: 3, h: 2, block: [], under: true },
    plant:    { w: 1, h: 1, block: 'all' },
    chest:    { w: 1, h: 1, block: 'all' },
    puddle:   { w: 1, h: 1, block: [], under: true },
    rustroof: { w: 2, h: 1, block: 'all' },
    fence:    { w: 1, h: 1, block: 'all' },
    stupa:    { w: 2, h: 3, block: 'all' },
    hill:     { w: 4, h: 2, block: 'all' },
    awning:   { w: 3, h: 1, block: [] },
    bush:     { w: 1, h: 1, block: 'all' },
    peas:     { w: 1, h: 1, block: 'all' },     // a pea plant: purple (B) and white (b) flowers, for the pea gardens
    lantern:  { w: 1, h: 1, block: [] },
    head:     { w: 7, h: 6, block: 'all' },   // the Gut Tower: a giant head, mouth door at [3, 5] of the prop
    microscope: { w: 2, h: 3, block: 'all' },
    nucleus:  { w: 10, h: 8, block: 'all' },   // inside the cell: the nucleus, over the Y/W block in maps/cell.js
    observatory: { w: 5, h: 5, block: 'all' },   // Glowstone Isle: a domed observatory, telescope out of the slit; its door sits at [2, 4] of the prop
    bigscope: { w: 3, h: 3, block: 'all' }       // inside the observatory: the big telescope on its mount
  };
  function prop(kind) {
    var P = PROPS[kind], c = cv(P.w * T, P.h * T), x = c.getContext('2d'), W = P.w * T, H = P.h * T;
    x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = 2;
    var shadow = function (cx, cy, rx, ry) { x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); };
    var blob = function (cx, cy, r, col) { x.fillStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
    switch (kind) {
      case 'bigtree':
        shadow(48, 88, 40, 8);
        x.fillStyle = '#6b4226'; x.beginPath(); x.moveTo(38, 90); x.quadraticCurveTo(44, 60, 40, 46); x.lineTo(56, 46); x.quadraticCurveTo(52, 60, 60, 90); x.closePath(); x.fill(); x.stroke();
        x.strokeStyle = '#4d2f1a'; x.beginPath(); x.moveTo(30, 92); x.quadraticCurveTo(40, 84, 42, 76); x.moveTo(68, 92); x.quadraticCurveTo(56, 84, 55, 76); x.stroke(); x.strokeStyle = INK;
        [[48, 30, 30, '#2a7045'], [26, 42, 20, '#2f7d4a'], [70, 42, 20, '#2f7d4a'], [36, 22, 18, '#3f9a5c'], [62, 22, 18, '#3f9a5c'], [48, 14, 16, '#4fae6a']].forEach(function (b) { blob(b[0], b[1], b[2], b[3]); });
        x.beginPath(); x.arc(48, 30, 31, Math.PI * 0.9, Math.PI * 2.1); x.stroke();
        [[34, 18], [58, 26], [44, 40], [70, 38], [24, 36]].forEach(function (d) { blob(d[0], d[1], 3, '#ff6f61'); });
        break;
      case 'mountain':
        shadow(W / 2, H - 6, W / 2 - 4, 8);
        x.fillStyle = '#7d7590'; x.beginPath(); x.moveTo(4, H - 4); x.lineTo(60, 40); x.lineTo(84, 58); x.lineTo(128, 6); x.lineTo(176, 50); x.lineTo(200, 34); x.lineTo(W - 4, H - 4); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#958ca8'; x.beginPath(); x.moveTo(128, 6); x.lineTo(150, 90); x.lineTo(120, H - 4); x.lineTo(60, H - 4); x.lineTo(84, 58); x.closePath(); x.fill();
        x.fillStyle = '#f6f4ff'; x.beginPath(); x.moveTo(128, 6); x.lineTo(146, 28); x.lineTo(136, 24); x.lineTo(128, 32); x.lineTo(118, 22); x.lineTo(112, 26); x.closePath(); x.fill(); x.stroke();
        x.beginPath(); x.moveTo(60, 40); x.lineTo(70, 50); x.lineTo(62, 48); x.lineTo(54, 52); x.closePath(); x.fill();
        x.fillStyle = '#3f9a5c'; [[20, H - 14, 14], [230, H - 12, 16], [44, H - 10, 10], [210, H - 20, 10]].forEach(function (b) { blob(b[0], b[1], b[2], '#3f9a5c'); });
        x.strokeStyle = '#5d5670'; x.lineWidth = 2; [[40, 120, 70, 100], [180, 110, 210, 130], [150, 70, 170, 96]].forEach(function (l) { x.beginPath(); x.moveTo(l[0], l[1]); x.lineTo(l[2], l[3]); x.stroke(); });
        // cave mouth over tile (3, 4) with a timber frame
        x.fillStyle = '#1a1630'; x.beginPath(); x.moveTo(98, H); x.lineTo(98, H - 18); x.quadraticCurveTo(112, H - 34, 126, H - 18); x.lineTo(126, H); x.closePath(); x.fill();
        x.fillStyle = '#9a6a3c'; x.fillRect(94, H - 26, 4, 26); x.fillRect(126, H - 26, 4, 26); x.fillRect(92, H - 30, 40, 5);
        break;
      case 'palm':
        shadow(16, 60, 10, 3);
        x.strokeStyle = '#8a5a30'; x.lineWidth = 6; x.beginPath(); x.moveTo(16, 60); x.quadraticCurveTo(10, 36, 18, 16); x.stroke(); x.strokeStyle = INK; x.lineWidth = 2;
        x.fillStyle = '#3f9a5c'; [[-1, 0], [1, 0], [-0.6, 1], [0.6, 1], [0, -1]].forEach(function (d) { x.beginPath(); x.moveTo(18, 16); x.quadraticCurveTo(18 + d[0] * 10, 6 + d[1] * 4, 18 + d[0] * 16, 14 + d[1] * 8); x.quadraticCurveTo(18 + d[0] * 8, 14, 18, 18); x.fill(); x.stroke(); });
        blob(15, 19, 3, '#7a4e2d'); blob(20, 20, 3, '#7a4e2d');
        break;
      case 'boat':
        x.fillStyle = '#9a6a3c'; x.beginPath(); x.moveTo(4, 12); x.lineTo(60, 12); x.lineTo(52, 26); x.lineTo(12, 26); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#c4473c'; x.fillRect(6, 13, 52, 3); x.fillStyle = '#f6eedd'; x.beginPath(); x.moveTo(32, 12); x.lineTo(32, -2); x.stroke(); break;
      case 'well':
        shadow(16, 29, 12, 3); rr(x, '#8c8aa3', 5, 14, 22, 15, 3); x.stroke(); x.fillStyle = '#1b5f8c'; x.fillRect(8, 16, 16, 4);
        x.fillStyle = '#7a4e2d'; x.fillRect(6, 2, 3, 14); x.fillRect(23, 2, 3, 14); x.fillStyle = '#c4473c'; x.beginPath(); x.moveTo(2, 5); x.lineTo(16, -2); x.lineTo(30, 5); x.closePath(); x.fill(); x.stroke(); break;
      case 'barrel':
        shadow(16, 29, 10, 3); rr(x, '#9a6a3c', 7, 6, 18, 23, 6); x.stroke(); x.fillStyle = '#5a3820'; x.fillRect(7, 11, 18, 2); x.fillRect(7, 22, 18, 2); break;
      case 'sign':
        shadow(16, 29, 8, 2); x.fillStyle = '#7a4e2d'; x.fillRect(14, 14, 4, 16); rr(x, '#c9a46a', 3, 4, 26, 13, 2); x.stroke();
        x.fillStyle = INK; x.fillRect(7, 8, 18, 2); x.fillRect(7, 12, 12, 2); break;
      case 'furnace':
        shadow(32, 60, 28, 4); rr(x, '#a63a31', 4, 8, 56, 52, 4); x.stroke(); x.fillStyle = '#c4473c'; for (var r = 0; r < 6; r++) x.fillRect(6, 14 + r * 8, 52, 2);
        x.fillStyle = '#3a2410'; x.fillRect(22, 0, 20, 10); x.fillStyle = '#1a1630'; x.beginPath(); x.moveTo(16, 56); x.lineTo(16, 38); x.quadraticCurveTo(32, 24, 48, 38); x.lineTo(48, 56); x.closePath(); x.fill();
        blob(32, 48, 9, '#ff6f61'); blob(32, 50, 5, '#ffc845'); break;
      case 'anvil':
        shadow(16, 29, 11, 3); x.fillStyle = '#3a3550'; x.fillRect(11, 18, 10, 10); x.beginPath(); x.moveTo(2, 10); x.lineTo(30, 10); x.lineTo(26, 18); x.lineTo(6, 18); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#6a6580'; x.fillRect(4, 10, 24, 2); break;
      case 'table':
        shadow(32, 29, 28, 3); rr(x, '#9a6a3c', 2, 8, 60, 16, 2); x.stroke(); x.fillStyle = '#7a4e2d'; x.fillRect(5, 24, 4, 7); x.fillRect(55, 24, 4, 7);
        x.fillStyle = '#d7dbe6'; x.fillRect(10, 0, 6, 11); x.fillStyle = '#6fd0d8'; x.fillRect(11, 5, 4, 6); x.fillStyle = '#ffc845'; rr(x, '#ffc845', 24, 2, 10, 9, 4); x.fillStyle = '#ff6f61'; x.fillRect(44, 3, 8, 8); x.fillStyle = '#f6eedd'; x.fillRect(36, 12, 14, 8); break;
      case 'shelf':
        rr(x, '#7a4e2d', 2, 0, 60, 30, 2); x.stroke(); x.fillStyle = '#5a3820'; x.fillRect(4, 14, 56, 2);
        ['#c4473c', '#6fc3ff', '#ffc845', '#7fe0a8', '#a8a3c7', '#ff6f61'].forEach(function (col, k) { x.fillStyle = col; x.fillRect(6 + k * 9, 4, 6, 10); x.fillRect(8 + k * 9, 18, 5, 10); }); break;
      case 'bed':
        rr(x, '#7a4e2d', 2, 2, 28, 60, 3); x.stroke(); rr(x, '#f6eedd', 5, 5, 22, 12, 3); rr(x, '#6fc3ff', 4, 20, 24, 40, 3); break;
      case 'rug':
        rr(x, '#c4473c', 4, 6, W - 8, H - 12, 8); x.strokeStyle = '#ffc845'; x.lineWidth = 3; x.strokeRect(12, 14, W - 24, H - 28); break;
      case 'plant':
        rr(x, '#c4473c', 9, 20, 14, 10, 2); x.stroke(); [[16, 12, 8], [10, 16, 6], [22, 16, 6]].forEach(function (b) { blob(b[0], b[1], b[2], '#3f9a5c'); }); break;
      case 'chest':
        shadow(16, 29, 11, 3); rr(x, '#9a6a3c', 4, 10, 24, 18, 3); x.stroke(); x.fillStyle = '#ffc845'; x.fillRect(4, 16, 24, 3); x.fillRect(14, 15, 4, 6); break;
      case 'puddle':
        x.fillStyle = 'rgba(111,195,255,.55)'; x.beginPath(); x.ellipse(16, 22, 12, 6, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(160,90,40,.6)'; x.beginPath(); x.ellipse(13, 21, 4, 2, 0, 0, 7); x.fill(); break;
      case 'rustroof':
        shadow(32, 29, 28, 3); x.fillStyle = '#b5652a'; x.beginPath(); x.moveTo(2, 22); x.lineTo(8, 6); x.lineTo(62, 6); x.lineTo(58, 22); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#8a3f18'; [[14, 10, 8], [34, 13, 10], [50, 9, 6]].forEach(function (b) { blob(b[0], b[1], b[2] / 2, '#7a3410'); }); x.strokeStyle = '#d98a4a'; for (var k = 0; k < 6; k++) { x.beginPath(); x.moveTo(10 + k * 9, 7); x.lineTo(7 + k * 9, 21); x.stroke(); } break;
      case 'fence':
        x.fillStyle = '#9a6a3c'; x.fillRect(4, 10, 4, 18); x.fillRect(24, 10, 4, 18); x.fillRect(0, 13, 32, 4); x.fillRect(0, 21, 32, 4); x.strokeRect(4, 10, 4, 18); x.strokeRect(24, 10, 4, 18); break;
      case 'stupa':   // a small golden stupa, like the ones on every hill around Yangon
        shadow(32, 92, 26, 5);
        rr(x, '#f2e6cc', 6, 78, 52, 14, 2); x.stroke(); rr(x, '#f2e6cc', 12, 68, 40, 12, 2); x.stroke();
        x.fillStyle = '#e0b23c'; x.beginPath(); x.moveTo(14, 70); x.quadraticCurveTo(14, 40, 32, 34); x.quadraticCurveTo(50, 40, 50, 70); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#ffc845'; x.beginPath(); x.moveTo(24, 36); x.lineTo(32, 6); x.lineTo(40, 36); x.closePath(); x.fill(); x.stroke();
        for (var ri = 0; ri < 4; ri++) { x.fillStyle = '#c99a2e'; x.fillRect(26 + ri, 28 - ri * 6, 12 - ri * 2, 2); }
        x.fillStyle = '#fff6d0'; x.fillRect(20, 46, 3, 16); blob(32, 4, 3, '#fff6d0'); break;
      case 'hill':
        x.fillStyle = '#3d8f57'; x.beginPath(); x.moveTo(2, H - 2); x.quadraticCurveTo(10, 6, W / 2, 6); x.quadraticCurveTo(W - 10, 6, W - 2, H - 2); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#4fae6a'; x.beginPath(); x.moveTo(16, H - 10); x.quadraticCurveTo(24, 14, W / 2, 14); x.quadraticCurveTo(W - 24, 14, W - 16, H - 10); x.closePath(); x.fill();
        [[30, 30, '#ff6f61'], [70, 24, '#ffc845'], [96, 36, '#f6eedd'], [50, 44, '#ffc845']].forEach(function (f) { blob(f[0], f[1], 3, f[2]); }); break;
      case 'awning':
        for (var aw = 0; aw < 6; aw++) { x.fillStyle = aw % 2 ? '#f6eedd' : '#1fb5a8'; x.fillRect(aw * 16, 2, 16, 14); }
        x.strokeRect(0, 2, W, 14); for (var sc = 0; sc < 6; sc++) { x.fillStyle = sc % 2 ? '#f6eedd' : '#1fb5a8'; x.beginPath(); x.arc(sc * 16 + 8, 16, 8, 0, Math.PI); x.fill(); x.stroke(); } break;
      case 'peas':
        x.fillStyle = '#8a5a35'; x.fillRect(4, 24, 24, 6); x.strokeRect(4, 24, 24, 6);   // soil row
        x.strokeStyle = '#2f7d4a'; x.lineWidth = 3; x.beginPath(); x.moveTo(10, 25); x.quadraticCurveTo(8, 14, 12, 6); x.moveTo(22, 25); x.quadraticCurveTo(24, 14, 20, 6); x.stroke(); x.strokeStyle = INK; x.lineWidth = 2;
        blob(8, 16, 4, '#4fae6a'); blob(24, 18, 4, '#4fae6a'); blob(16, 20, 4, '#3f9a5c');
        [[12, 7, '#9b5de5'], [20, 6, '#ffffff'], [9, 12, '#9b5de5'], [23, 12, '#9b5de5']].forEach(function (f) { blob(f[0], f[1], 4, f[2]); x.beginPath(); x.arc(f[0], f[1], 4, 0, 7); x.stroke(); blob(f[0], f[1], 1.2, '#ffd166'); });
        break;
      case 'bush':
        shadow(16, 28, 12, 3); blob(10, 20, 8, '#2f7d4a'); blob(22, 20, 8, '#2f7d4a'); blob(16, 14, 9, '#3f9a5c'); blob(12, 12, 2, '#ff6f61'); blob(21, 17, 2, '#ff6f61'); break;
      case 'head': {
        shadow(W / 2, H - 4, W / 2 - 10, 7);
        x.fillStyle = '#d9a273'; x.beginPath(); x.ellipse(W / 2, 100, 104, 92, 0, 0, 7); x.fill(); x.stroke();   // face
        blob(14, 104, 14, '#d9a273'); blob(W - 14, 104, 14, '#d9a273');   // ears
        x.fillStyle = '#2a1d1a'; x.beginPath(); x.moveTo(14, 90); x.quadraticCurveTo(10, 4, W / 2, 6); x.quadraticCurveTo(W - 10, 4, W - 14, 90); x.quadraticCurveTo(W - 40, 40, W / 2, 46); x.quadraticCurveTo(40, 40, 14, 90); x.fill(); x.stroke();   // hair
        [[78, 92], [146, 92]].forEach(function (e) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(e[0], e[1], 18, 13, 0, 0, 7); x.fill(); x.stroke(); blob(e[0] + 3, e[1] + 2, 7, '#3b2417'); blob(e[0] + 5, e[1] - 1, 2, '#fff'); });
        x.strokeStyle = '#a8714a'; x.lineWidth = 3; x.beginPath(); x.moveTo(112, 98); x.quadraticCurveTo(104, 120, 116, 124); x.stroke(); x.strokeStyle = INK; x.lineWidth = 2;
        x.fillStyle = '#e88a8a'; blob(60, 128, 9, 'rgba(232,120,120,.45)'); blob(164, 128, 9, 'rgba(232,120,120,.45)');
        x.fillStyle = '#5a1020'; x.beginPath(); x.moveTo(84, H); x.lineTo(84, 160); x.quadraticCurveTo(112, 138, 140, 160); x.lineTo(140, H); x.closePath(); x.fill(); x.stroke();   // open mouth = the door
        x.fillStyle = '#fff'; [90, 102, 114, 126].forEach(function (t) { x.fillRect(t, 153 - (t === 102 || t === 114 ? 3 : 0), 9, 7); });
        x.fillStyle = '#e8939f'; x.beginPath(); x.ellipse(112, H - 6, 18, 8, 0, Math.PI, 0); x.fill();   // tongue
        break;
      }
      case 'nucleus': {
        x.fillStyle = '#bfe3f2'; x.fillRect(0, 0, W, H);
        x.fillStyle = '#c9b6ff'; x.beginPath(); x.ellipse(W / 2, H / 2, W / 2 - 6, H / 2 - 6, 0, 0, 7); x.fill();
        x.setLineDash([10, 6]); x.lineWidth = 4; x.strokeStyle = '#6a52c0'; x.stroke(); x.setLineDash([]); x.lineWidth = 2; x.strokeStyle = INK;
        [[60, 70], [250, 60], [90, 180], [230, 190]].forEach(function (d) { blob(d[0], d[1], 7, '#8f7ad8'); });   // nuclear pores
        x.strokeStyle = '#7a5fd0'; x.lineWidth = 3;
        for (var q = 0; q < 7; q++) { var sx = 70 + q * 28, sy = 90 + (q % 3) * 26; x.beginPath(); x.moveTo(sx, sy); x.bezierCurveTo(sx + 20, sy - 24, sx - 10, sy + 30, sx + 24, sy + 40); x.stroke(); }
        blob(W / 2 + 20, H / 2 + 6, 22, '#8f6fe0'); x.lineWidth = 2; x.strokeStyle = INK; x.beginPath(); x.arc(W / 2 + 20, H / 2 + 6, 22, 0, 7); x.stroke();   // nucleolus
        x.fillStyle = '#2b2547'; x.font = 'bold 20px sans-serif'; x.textAlign = 'center'; x.fillText('NUCLEUS', W / 2, 44);
        break;
      }
      case 'microscope':
        shadow(32, H - 6, 26, 5);
        rr(x, '#3a3550', 6, H - 18, 52, 12, 4); x.stroke();
        x.fillStyle = '#eef1f8'; x.fillRect(36, 28, 10, H - 46); x.strokeRect(36, 28, 10, H - 46);
        rr(x, '#cfd6e6', 10, 52, 34, 8, 2); x.stroke();
        x.save(); x.translate(26, 30); x.rotate(-0.35); rr(x, '#eef1f8', -6, -26, 14, 44, 4); x.stroke(); rr(x, '#3a3550', -4, -32, 10, 8, 2); x.stroke(); rr(x, '#ffc845', -3, 16, 8, 8, 2); x.stroke(); x.restore();
        blob(20, 48, 6, 'rgba(111,208,216,.6)');
        break;
      case 'observatory': {   // stone drum, white dome with an open slit, the telescope poking out; dark arch for the door at the bottom middle
        shadow(W / 2, H - 4, W / 2 - 6, 7);
        rr(x, '#b9b6c9', 10, 74, W - 20, H - 78, 3); x.stroke();
        x.strokeStyle = '#8c8aa3'; x.lineWidth = 1.5; for (var sr = 0; sr < 5; sr++) { x.beginPath(); x.moveTo(11, 86 + sr * 14); x.lineTo(W - 11, 86 + sr * 14); x.stroke(); }
        for (var sc2 = 0; sc2 < 5; sc2++) for (var sr2 = 0; sr2 < 5; sr2++) { var bx = 22 + sc2 * 26 + (sr2 % 2) * 13; x.beginPath(); x.moveTo(bx, 74 + sr2 * 14 + 12); x.lineTo(bx, 74 + sr2 * 14 + 26); x.stroke(); }
        x.strokeStyle = INK; x.lineWidth = 2;
        x.fillStyle = '#eef1f8'; x.beginPath(); x.moveTo(4, 78); x.arc(W / 2, 78, W / 2 - 4, Math.PI, 0); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#d7dbe6'; x.beginPath(); x.moveTo(W / 2 + 10, 78); x.arc(W / 2, 78, W / 2 - 4, -0.05, -Math.PI / 2 + 0.2, true); x.lineTo(W / 2 + 10, 78); x.fill();
        x.fillStyle = '#1a1630'; x.beginPath(); x.moveTo(W / 2 - 9, 78); x.lineTo(W / 2 - 7, 8); x.lineTo(W / 2 + 7, 8); x.lineTo(W / 2 + 9, 78); x.closePath(); x.fill(); x.stroke();   // the slit
        x.fillStyle = '#ffe9a8'; [[W / 2 - 3, 24], [W / 2 + 2, 46], [W / 2 - 2, 64]].forEach(function (d) { x.fillRect(d[0], d[1], 2, 2); });
        x.save(); x.translate(W / 2, 46); x.rotate(-0.7); rr(x, '#3a3550', -6, -46, 12, 50, 3); x.stroke(); rr(x, '#ffc845', -7, -50, 14, 7, 2); x.stroke(); x.restore();
        x.fillStyle = '#c4473c'; x.fillRect(6, 74, W - 12, 6); x.strokeRect(6, 74, W - 12, 6);
        x.fillStyle = '#1a1630'; x.beginPath(); x.moveTo(64, H); x.lineTo(64, H - 26); x.quadraticCurveTo(80, H - 42, 96, H - 26); x.lineTo(96, H); x.closePath(); x.fill(); x.stroke();
        x.fillStyle = '#f6eedd'; x.font = 'bold 9px sans-serif'; x.textAlign = 'center'; x.fillText('SKYGLASS OBSERVATORY', W / 2, 96); x.textAlign = 'left';
        break;
      }
      case 'bigscope': {   // a big refracting telescope on a tripod mount, pointing up at the slit
        shadow(W / 2, H - 6, 34, 6);
        x.strokeStyle = '#3a3550'; x.lineWidth = 5; x.beginPath(); x.moveTo(W / 2, 58); x.lineTo(22, H - 6); x.moveTo(W / 2, 58); x.lineTo(W - 22, H - 6); x.moveTo(W / 2, 58); x.lineTo(W / 2, H - 4); x.stroke(); x.lineWidth = 2; x.strokeStyle = INK;
        blob(W / 2, 58, 7, '#8c8aa3'); x.stroke();
        x.save(); x.translate(W / 2, 54); x.rotate(-0.75); rr(x, '#eef1f8', -9, -52, 18, 70, 4); x.stroke(); rr(x, '#ffc845', -10, -56, 20, 8, 2); x.stroke(); rr(x, '#3a3550', -4, 16, 8, 10, 2); x.stroke(); x.fillStyle = '#c4473c'; x.fillRect(-9, -20, 18, 5); x.restore();
        x.fillStyle = 'rgba(160,200,255,.6)'; x.beginPath(); x.arc(W - 14, 10, 4, 0, 7); x.fill();
        break;
      }
      case 'lantern':
        x.fillStyle = '#5a3820'; x.fillRect(15, 0, 2, 8); rr(x, '#ff6f61', 9, 8, 14, 14, 6); x.stroke(); x.fillStyle = 'rgba(255,200,69,.4)'; x.beginPath(); x.arc(16, 15, 13, 0, 7); x.fill(); break;
    }
    return c;
  }

  /* Mission stations and logbook stones. Two frames side by side: 0 = waiting, 1 = done. */
  function station(x, o, name, done) {
    x.save(); x.translate(o, 0); x.strokeStyle = INK; x.lineWidth = 1.5;
    x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.ellipse(16, 29, 12, 3, 0, 0, 7); x.fill();
    if (name === 'beacon') {
      rr(x, '#8c8aa3', 10, 10, 12, 20, 2); x.stroke(); x.fillStyle = '#b3b1c8'; x.fillRect(12, 14, 3, 12);
      if (done) { x.fillStyle = 'rgba(255,200,69,.35)'; x.beginPath(); x.arc(16, 7, 13, 0, 7); x.fill(); }
      rr(x, done ? '#ffc845' : '#3a3550', 8, 2, 16, 9, 3); x.stroke();
    } else if (name === 'forge') {
      rr(x, '#a63a31', 3, 8, 15, 21, 2); x.stroke(); x.fillStyle = '#c4473c'; x.fillRect(5, 12, 11, 2); x.fillRect(5, 20, 11, 2);
      rr(x, done ? '#ffc845' : '#ff6f61', 6, 14, 9, 7, 3);
      x.fillStyle = '#3a3550'; x.fillRect(19, 18, 11, 5); x.fillRect(22, 23, 5, 6); x.strokeRect(19, 18, 11, 5);
      if (done) { rr(x, '#e0b23c', 18, 12, 13, 5, 1); x.stroke(); }
    } else if (name === 'spring') {
      x.fillStyle = '#7a4e2d'; x.fillRect(4, 2, 3, 27); x.fillRect(25, 2, 3, 27); x.fillRect(4, 2, 24, 3);
      x.strokeStyle = '#d7dbe6'; x.lineWidth = 2; x.beginPath(); x.moveTo(16, 5);
      for (var k = 0; k < 5; k++) x.lineTo(k % 2 ? 12 : 20, 8 + k * 2.6); x.lineTo(16, 20); x.stroke();
      x.strokeStyle = INK; x.lineWidth = 1.5; rr(x, '#9a6a3c', 8, 20, 16, 4, 1); x.stroke();
      if (done) { rr(x, '#b98b2e', 11, 13, 10, 7, 1); x.stroke(); }
    } else if (name === 'gate' || name === 'mine') {   // mine entrance with a padlocked gate; frame 1 = gate open
      x.fillStyle = '#231f35'; x.beginPath(); x.moveTo(3, 31); x.lineTo(3, 12); x.quadraticCurveTo(16, -2, 29, 12); x.lineTo(29, 31); x.closePath(); x.fill(); x.strokeStyle = '#8c8aa3'; x.lineWidth = 3; x.stroke();
      if (!done) { x.strokeStyle = '#b98b2e'; x.lineWidth = 2; for (var b = 0; b < 4; b++) { x.beginPath(); x.moveTo(8 + b * 5.5, 8 + (b % 3 === 0 ? 4 : 0)); x.lineTo(8 + b * 5.5, 31); x.stroke(); }
        rr(x, '#ffc845', 12, 16, 8, 7, 2); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke(); }
      else { x.fillStyle = 'rgba(255,200,69,.3)'; x.beginPath(); x.arc(16, 22, 8, 0, 7); x.fill(); }
    } else if (name === 'lock') {   // crystal lock door
      rr(x, '#5a4a7a', 2, 1, 28, 30, 3); x.stroke(); x.fillStyle = '#3e3a52'; x.fillRect(15, 2, 2, 28);
      x.fillStyle = done ? '#3ecf8e' : '#f2f6ff'; x.beginPath(); x.moveTo(16, 8); x.lineTo(22, 15); x.lineTo(16, 22); x.lineTo(10, 15); x.closePath(); x.fill(); x.stroke();
    } else if (name === 'closet') {   // the alkali metal closet; frame 1 = blown open
      if (!done) { rr(x, '#8c8aa3', 4, 1, 24, 29, 2); x.stroke(); x.fillStyle = '#ffc845'; x.beginPath(); x.moveTo(16, 6); x.lineTo(23, 18); x.lineTo(9, 18); x.closePath(); x.fill(); x.stroke(); x.fillStyle = INK; x.fillRect(15, 10, 2, 5); x.fillRect(15, 16, 2, 1);
        x.fillStyle = '#ff6f61'; x.fillRect(6, 21, 20, 6); x.fillStyle = '#fff'; x.font = 'bold 6px sans-serif'; x.fillText('Na  K', 8, 26); }
      else { x.fillStyle = '#2a2638'; rr(x, '#2a2638', 4, 1, 24, 29, 2); x.fillStyle = '#5d5670'; x.fillRect(2, 8, 6, 20); x.fillRect(25, 10, 6, 18); x.fillStyle = 'rgba(255,111,97,.5)'; x.beginPath(); x.arc(16, 18, 8, 0, 7); x.fill(); }
    } else if (name === 'goldchest') {
      x.fillStyle = 'rgba(255,200,69,.35)'; x.beginPath(); x.arc(16, 18, 15, 0, 7); x.fill();
      rr(x, '#ffc845', 4, done ? 14 : 10, 24, done ? 14 : 18, 3); x.stroke(); x.fillStyle = '#e0a020'; x.fillRect(4, done ? 18 : 16, 24, 3);
      if (done) { rr(x, '#c9a020', 4, 4, 24, 8, 2); x.stroke(); [[8, 13], [14, 11], [20, 13]].forEach(function (c2) { x.fillStyle = '#c9b458'; x.fillRect(c2[0], c2[1], 5, 5); x.strokeRect(c2[0], c2[1], 5, 5); }); }
      else { x.fillStyle = '#fff6d0'; x.fillRect(8, 12, 3, 3); x.fillRect(22, 22, 2, 2); x.fillStyle = INK; x.fillRect(14, 15, 4, 6); }
    } else if (name === 'note') {
      x.fillStyle = '#8c8aa3'; x.beginPath(); x.ellipse(16, 24, 11, 6, 0, 0, 7); x.fill(); x.stroke();
      if (!done) { x.save(); x.translate(17, 18); x.rotate(-0.3); rr(x, '#f6eedd', -6, -5, 12, 9, 1); x.stroke(); x.fillStyle = '#8c8aa3'; x.fillRect(-4, -2, 8, 1); x.fillRect(-4, 1, 6, 1); x.restore(); }
    } else if (name === 'grave') {
      x.fillStyle = '#b3b1c8'; x.beginPath(); x.moveTo(8, 30); x.lineTo(8, 12); x.quadraticCurveTo(16, 2, 24, 12); x.lineTo(24, 30); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#8c8aa3'; x.fillRect(12, 14, 8, 2); x.fillRect(13, 18, 6, 2); x.fillStyle = '#3f9a5c'; x.fillRect(6, 28, 20, 3);
    } else if (name === 'statue') {   // Cu-pid: a suspiciously shiny copper statue with green wing tips
      rr(x, '#8c8aa3', 6, 24, 20, 7, 1); x.stroke();
      x.fillStyle = '#7fc8a9'; x.beginPath(); x.moveTo(9, 12); x.lineTo(2, 6); x.lineTo(5, 16); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(23, 12); x.lineTo(30, 6); x.lineTo(27, 16); x.closePath(); x.fill(); x.stroke();
      rr(x, '#d9804a', 10, 12, 12, 12, 4); x.stroke(); x.fillStyle = '#d9804a'; x.beginPath(); x.arc(16, 8, 6, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#ffd2a8'; x.fillRect(12, 5, 2, 2); x.fillRect(18, 14, 2, 4); x.fillStyle = INK; x.fillRect(13, 8, 2, 2); x.fillRect(17, 8, 2, 2);
      x.strokeStyle = '#a65a2a'; x.beginPath(); x.arc(24, 18, 6, -1.2, 1.2); x.stroke();
    } else if (name === 'mendel') {   // Gregor Mendel: a stone statue of the friar in his robe and round glasses, holding a pea pod
      rr(x, '#8c8aa3', 5, 25, 22, 6, 1); x.stroke(); x.fillStyle = '#f6eedd'; x.fillRect(9, 27, 14, 2);
      x.fillStyle = '#b9b6c9'; x.beginPath(); x.moveTo(9, 25); x.lineTo(11, 13); x.lineTo(21, 13); x.lineTo(23, 25); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#a19eb5'; x.fillRect(15, 15, 2, 10);
      x.fillStyle = '#cfccdc'; x.beginPath(); x.arc(16, 8, 5.5, 0, 7); x.fill(); x.stroke();
      x.strokeStyle = INK; x.lineWidth = 1; x.beginPath(); x.arc(14, 8, 1.8, 0, 7); x.moveTo(19.8, 8); x.arc(18, 8, 1.8, 0, 7); x.moveTo(15.8, 8); x.lineTo(16.2, 8); x.stroke(); x.lineWidth = 1.5;
      x.fillStyle = '#5aa64a'; x.beginPath(); x.ellipse(22, 17, 4, 2, -0.6, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#9ad36a'; [[21, 17.5], [23, 16.3]].forEach(function (c) { x.beginPath(); x.arc(c[0], c[1], 0.9, 0, 7); x.fill(); });
      if (done) { x.fillStyle = '#ffc845'; x.fillRect(4, 4, 2, 2); x.fillRect(26, 6, 2, 2); }
    } else if (name === 'hive') {   // a straw beehive (a skep) on a post, one bee buzzing round it
      x.fillStyle = '#7a4e2d'; x.fillRect(14, 24, 4, 7);
      x.fillStyle = '#e0b85a'; x.beginPath(); x.moveTo(6, 24); x.quadraticCurveTo(6, 6, 16, 5); x.quadraticCurveTo(26, 6, 26, 24); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#b8892e'; [10, 14, 18, 22].forEach(function (y) { x.beginPath(); x.moveTo(7, y); x.lineTo(25, y); x.stroke(); }); x.strokeStyle = INK;
      x.fillStyle = '#3a2a1a'; x.beginPath(); x.arc(16, 22, 2.5, Math.PI, 0); x.fill();
      x.fillStyle = '#ffd35c'; x.beginPath(); x.ellipse(done ? 26 : 25, done ? 5 : 8, 2.5, 1.8, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = INK; x.fillRect(done ? 26 : 25, done ? 4 : 7, 1, 3);
    } else if (name === 'sodium') {   // Nate the natrium: silvery, dramatic eyebrows. frame 1 = singed
      x.fillStyle = done ? '#9a9aa8' : '#dfe4ee'; x.beginPath(); x.ellipse(16, 19, 10, 11, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = INK; x.fillRect(11, 15, 3, 3); x.fillRect(18, 15, 3, 3); x.lineWidth = 2; x.beginPath(); x.moveTo(9, 12); x.lineTo(14, 14); x.moveTo(23, 12); x.lineTo(18, 14); x.stroke(); x.lineWidth = 1.5;
      x.beginPath(); x.arc(16, 25, 3, Math.PI, 0); x.stroke(); x.fillStyle = '#ff6f61'; x.font = 'bold 7px sans-serif'; x.fillText('Na', 11, 31);
      if (done) { x.fillStyle = '#3a3550'; x.fillRect(8, 6, 4, 4); x.fillRect(20, 5, 3, 3); }
    } else if (name === 'board') {   // a chalkboard on an easel
      x.fillStyle = '#7a4e2d'; x.fillRect(7, 18, 3, 13); x.fillRect(22, 18, 3, 13); rr(x, '#2f4a3a', 4, 3, 24, 18, 2); x.stroke();
      x.fillStyle = '#f6eedd'; x.fillRect(8, 7, 12, 2); x.fillRect(8, 11, 16, 1); x.fillRect(8, 14, 10, 1); x.fillStyle = '#ffc845'; x.fillRect(21, 6, 4, 4);
    } else if (name === 'heal') {   // Tide Station clinic: a shell-roofed hut with a glowing heart; frame 1 = heart lit brighter
      rr(x, '#f6eedd', 5, 12, 22, 17, 2); x.stroke();
      x.fillStyle = '#ff8fa3'; x.beginPath(); x.moveTo(2, 13); x.quadraticCurveTo(16, -4, 30, 13); x.closePath(); x.fill(); x.stroke();
      x.strokeStyle = '#ffd0da'; x.lineWidth = 1; for (var sh = 0; sh < 4; sh++) { x.beginPath(); x.moveTo(16, 3); x.lineTo(6 + sh * 7, 12); x.stroke(); }
      x.strokeStyle = INK; x.lineWidth = 1.5;
      if (done) { x.fillStyle = 'rgba(95,242,224,.35)'; x.beginPath(); x.arc(16, 20, 10, 0, 7); x.fill(); }
      x.fillStyle = done ? '#ff4f6d' : '#e0566f'; x.beginPath(); x.moveTo(16, 26); x.bezierCurveTo(8, 20, 10, 14, 16, 18); x.bezierCurveTo(22, 14, 24, 20, 16, 26); x.fill(); x.stroke();
    } else if (name === 'research') {   // research board (16 Dec 2026): a cork notice board with pinned papers and a magnifying glass; frame 1 = a gold star pinned on
      x.fillStyle = '#7a4e2d'; x.fillRect(8, 20, 3, 11); x.fillRect(21, 20, 3, 11);
      rr(x, '#c99a5b', 3, 4, 26, 18, 2); x.stroke();
      x.fillStyle = '#f6eedd'; x.fillRect(6, 7, 8, 10); x.fillRect(16, 9, 9, 7);
      x.fillStyle = '#9a9aa8'; x.fillRect(7, 9, 6, 1); x.fillRect(7, 11, 5, 1); x.fillRect(7, 13, 6, 1); x.fillRect(17, 11, 7, 1); x.fillRect(17, 13, 5, 1);
      x.fillStyle = '#ff6f61'; x.fillRect(9, 6, 2, 2); x.fillStyle = '#3aa5c4'; x.fillRect(20, 8, 2, 2);
      x.lineWidth = 2; x.strokeStyle = '#3a3550'; x.beginPath(); x.arc(22, 22, 4, 0, 7); x.stroke(); x.beginPath(); x.moveTo(19, 25); x.lineTo(15, 29); x.stroke();
      x.fillStyle = 'rgba(159,245,255,.6)'; x.beginPath(); x.arc(22, 22, 3, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.5;
      if (done) { x.fillStyle = '#ffc845'; x.beginPath(); for (var si = 0; si < 10; si++) { var ra = si % 2 ? 2 : 5, an = -Math.PI / 2 + si * Math.PI / 5; x.lineTo(26 + ra * Math.cos(an), 6 + ra * Math.sin(an)); } x.closePath(); x.fill(); x.stroke(); }
    } else if (name === 'shop') {   // crew shop: a market stall with a striped awning and a sea glass sign
      x.fillStyle = '#7a4e2d'; x.fillRect(5, 10, 3, 19); x.fillRect(24, 10, 3, 19);
      rr(x, '#9a6a3c', 3, 19, 26, 9, 1); x.stroke();
      for (var aw = 0; aw < 6; aw++) { x.fillStyle = aw % 2 ? '#f6eedd' : '#3aa5c4'; x.fillRect(2 + aw * 4.7, 5, 4.7, 7); }
      x.strokeRect(2, 5, 28, 7);
      x.fillStyle = done ? '#9ff5ff' : '#5ff2e0'; x.beginPath(); x.moveTo(16, 14); x.lineTo(20, 17); x.lineTo(16, 20); x.lineTo(12, 17); x.closePath(); x.fill(); x.stroke();
    } else if (name === 'standa' || name === 'standb' || name === 'standg') {   // Glowstone Isle ray stands: a stone pedestal, a radioactive core on top; frame 1 = the core charged and glowing
      var rc = { standa: ['#ff6f61', 'α'], standb: ['#5aa9ff', 'β'], standg: ['#ffd35c', 'γ'] }[name];
      x.fillStyle = '#8c8aa3'; x.beginPath(); x.moveTo(9, 31); x.lineTo(11, 17); x.lineTo(21, 17); x.lineTo(23, 31); x.closePath(); x.fill(); x.stroke();
      rr(x, '#b3b1c8', 7, 14, 18, 4, 1); x.stroke();
      if (done) { x.fillStyle = rc[0]; x.globalAlpha = 0.35; x.beginPath(); x.arc(16, 9, 10, 0, 7); x.fill(); x.globalAlpha = 1; }
      x.fillStyle = done ? rc[0] : '#5d5670'; x.beginPath(); x.moveTo(16, 1); x.lineTo(22, 8); x.lineTo(16, 14); x.lineTo(10, 8); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = done ? '#fff' : '#b3b1c8'; x.font = 'bold 8px sans-serif'; x.textAlign = 'center'; x.fillText(rc[1], 16, 27); x.textAlign = 'left';
    } else if (name === 'raygun') {   // the ray cannon: three barrels on a swivel stand, one per ray; frame 1 = all three lit
      x.fillStyle = '#5a3820'; x.fillRect(14, 20, 4, 10); rr(x, '#3a3550', 8, 27, 16, 4, 1); x.stroke();
      rr(x, '#8c8aa3', 6, 9, 20, 13, 3); x.stroke();
      [['#ff6f61', 4], ['#5aa9ff', 10], ['#ffd35c', 16]].forEach(function (b2, k2) { rr(x, done ? b2[0] : '#5d5670', 10 + k2 * 5, 1, 4, 10, 1); x.stroke(); });
      x.fillStyle = '#ffc845'; x.beginPath(); x.arc(16, 15, 3, 0, 7); x.fill(); x.stroke();
    } else if (name === 'telescope') {   // a small brass telescope on a stand
      x.strokeStyle = '#5a3820'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(16, 17); x.lineTo(9, 31); x.moveTo(16, 17); x.lineTo(23, 31); x.moveTo(16, 17); x.lineTo(16, 31); x.stroke(); x.lineWidth = 1.5; x.strokeStyle = INK;
      x.save(); x.translate(16, 15); x.rotate(-0.6); rr(x, done ? '#ffc845' : '#d9a441', -4, -13, 8, 20, 2); x.stroke(); rr(x, '#3a3550', -5, -15, 10, 4, 1); x.stroke(); x.restore();
      if (done) { x.fillStyle = '#fff6d0'; x.fillRect(25, 3, 2, 2); x.fillRect(4, 6, 2, 2); }
    } else if (name === 'starchart') {   // a star chart on an easel
      x.fillStyle = '#7a4e2d'; x.fillRect(7, 18, 3, 13); x.fillRect(22, 18, 3, 13); rr(x, '#1a2a5a', 4, 3, 24, 18, 2); x.stroke();
      x.fillStyle = '#fff6d0'; [[8, 7], [13, 12], [19, 8], [23, 15], [10, 16]].forEach(function (d) { x.fillRect(d[0], d[1], 2, 2); });
      x.strokeStyle = 'rgba(255,246,208,.6)'; x.lineWidth = 1; x.beginPath(); x.moveTo(9, 8); x.lineTo(14, 13); x.lineTo(20, 9); x.lineTo(24, 16); x.stroke(); x.strokeStyle = INK; x.lineWidth = 1.5;
      if (done) { x.fillStyle = '#ffc845'; x.fillRect(21, 4, 6, 4); }
    } else if (name === 'sealdoor') {   // the observatory door, sealed by three crystal locks; frame 1 = blasted open, rubble at the sides
      if (!done) {
        rr(x, '#6e6a84', 3, 2, 26, 30, 3); x.stroke(); x.fillStyle = '#5d5670'; x.fillRect(5, 10, 22, 2); x.fillRect(5, 20, 22, 2);
        [['#ff6f61', 9, 7], ['#5aa9ff', 16, 15], ['#ffd35c', 23, 24]].forEach(function (k3) { x.fillStyle = k3[0]; x.beginPath(); x.moveTo(k3[1], k3[2] - 4); x.lineTo(k3[1] + 3.5, k3[2]); x.lineTo(k3[1], k3[2] + 4); x.lineTo(k3[1] - 3.5, k3[2]); x.closePath(); x.fill(); x.stroke(); });
      } else {
        x.clearRect(0, 0, T, T); x.fillStyle = '#1a1630'; x.beginPath(); x.moveTo(5, 32); x.lineTo(5, 12); x.quadraticCurveTo(16, 0, 27, 12); x.lineTo(27, 32); x.closePath(); x.fill();
        x.fillStyle = 'rgba(255,240,190,.55)'; x.fillRect(10, 14, 12, 18);
        x.fillStyle = '#6e6a84'; [[0, 26, 7, 6], [25, 24, 7, 8], [3, 18, 4, 5], [27, 16, 4, 5]].forEach(function (r4) { x.fillRect(r4[0], r4[1], r4[2], r4[3]); x.strokeRect(r4[0], r4[1], r4[2], r4[3]); });
      }
    } else if (name === 'whirlpool') {   // a whirlpool you can dive into on a water crewmate; frame 1 = swirling faster (brighter)
      x.clearRect(0, 0, T, T);
      x.fillStyle = done ? '#1a6fa0' : '#0d3b66'; x.beginPath(); x.ellipse(16, 17, 14, 12, 0, 0, 7); x.fill();
      x.strokeStyle = done ? '#bfe9ff' : '#7fd0f0'; x.lineWidth = 2; x.beginPath();
      for (var w2 = 0; w2 < 46; w2++) { var a2 = w2 * 0.42, r2 = 13 - w2 * 0.27; x.lineTo(16 + Math.cos(a2) * r2, 17 + Math.sin(a2) * r2 * 0.85); } x.stroke();
      x.fillStyle = '#061a33'; x.beginPath(); x.arc(16, 17, 2.5, 0, 7); x.fill();
    } else if (name === 'none') {
      x.clearRect(0, 0, T, T);
    } else if (name === 'doorway') {
      x.clearRect(0, 0, T, T); rr(x, '#5a3820', 4, 0, 24, 32, 2); x.fillStyle = 'rgba(255,240,190,.85)'; x.fillRect(8, 3, 16, 29); x.fillStyle = '#c4473c'; x.fillRect(6, 27, 20, 5);
    } else if (name === 'ladder') {
      x.fillStyle = '#1a1630'; x.fillRect(4, 2, 24, 28); x.fillStyle = '#9a6a3c'; x.fillRect(8, 0, 3, 32); x.fillRect(21, 0, 3, 32); for (var r2 = 0; r2 < 5; r2++) x.fillRect(8, 3 + r2 * 6, 16, 2);
      x.fillStyle = 'rgba(255,240,200,.25)'; x.fillRect(4, 0, 24, 6);
    } else {   // stone: a standing stone with an open book carved on it
      x.fillStyle = '#8c8aa3'; x.beginPath(); x.moveTo(8, 30); x.lineTo(9, 8); x.quadraticCurveTo(16, 0, 23, 8); x.lineTo(24, 30); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = '#f6eedd'; x.fillRect(11, 13, 10, 8); x.fillStyle = INK; x.fillRect(15.5, 13, 1, 8);
      if (done) { x.strokeStyle = '#3ecf8e'; x.lineWidth = 3; x.beginPath(); x.moveTo(10, 25); x.lineTo(14, 28); x.lineTo(22, 22); x.stroke(); }
    }
    x.restore();
  }

  return {
    T: T, KEYS: KEYS, BLOCK: BLOCK, LOOKS: LOOKS,
    stationPic: function (name) { var c = cv(T, T), x = c.getContext('2d'); station(x, 0, name, false); return c.toDataURL(); },
    station: function (name) { var c = cv(T * 2, T), x = c.getContext('2d'); station(x, 0, name, false); station(x, T, name, true); return c; },
    /* sea glass (frame 0) and a glowing mission-piece orb (frame 1) */
    loot: function () {
      var c = cv(T * 3, T), x = c.getContext('2d');
      // frame 2: the spark potion (Tiny Dungeon's red potion), or a drawn heart flask if the pack didn't load
      x.fillStyle = 'rgba(255,111,97,.3)'; x.beginPath(); x.arc(80, 17, 13, 0, 7); x.fill();
      if (DSKIN) { x.imageSmoothingEnabled = false; x.drawImage(DSKIN, (115 % 12) * 16, Math.floor(115 / 12) * 16, 16, 16, 64, 0, T, T); }
      else { x.fillStyle = '#ff6f61'; x.beginPath(); x.arc(80, 20, 8, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke(); x.fillStyle = '#c9b458'; x.fillRect(77, 7, 6, 6); }
      x.fillStyle = 'rgba(111,208,216,.35)'; x.beginPath(); x.arc(16, 18, 9, 0, 7); x.fill();
      x.fillStyle = '#6fd0d8'; x.beginPath(); x.moveTo(16, 10); x.lineTo(23, 18); x.lineTo(16, 26); x.lineTo(9, 18); x.closePath(); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke();
      x.fillStyle = '#e6fbfd'; x.fillRect(13, 15, 3, 3);
      x.fillStyle = 'rgba(255,200,69,.35)'; x.beginPath(); x.arc(48, 16, 15, 0, 7); x.fill();
      x.fillStyle = '#ffe08a'; x.beginPath(); x.arc(48, 16, 11, 0, 7); x.fill(); x.stroke();
      return c;
    },
    THEMES: THEMES,
    tileset: function (theme) {
      var c = cv(T * 24, T), x = c.getContext('2d');
      for (var i = 0; i < 24; i++) {
        tile(x, i);
        var k = SKIN && SKINMAP[i];   // a pixel-art pack tile replaces the drawn one (16 px tiles, drawn at 2x)
        if (k) { x.clearRect(i * T, 0, T, T); x.imageSmoothingEnabled = false; k.forEach(function (n) { x.drawImage(SKIN, (n % 12) * 16, Math.floor(n / 12) * 16, 16, 16, i * T, 0, T, T); }); }
        var dk = DSKIN && DSKINMAP[i];
        if (dk) { x.clearRect(i * T, 0, T, T); x.imageSmoothingEnabled = false; dk.forEach(function (n) { x.drawImage(DSKIN, (n % 12) * 16, Math.floor(n / 12) * 16, 16, 16, i * T, 0, T, T); }); }
        if (theme && theme !== 'sea') { x.save(); x.beginPath(); x.rect(i * T, 0, T, T); x.clip(); themeTile(x, i, theme); x.restore(); }
      }
      return c;
    },
    useSkin: function (img) { SKIN = img; },
    useDungeon: function (img) { DSKIN = img; },
    prop: prop, PROPS: PROPS, CRITTERS: CRITTERS, WILDLINGS: WILDLINGS,
    /* one standing frame, big, as an image for the battle panel */
    portrait: function (name) { var c = cv(T, T), x = c.getContext('2d'); if (CRITTERS.indexOf(name) >= 0) critter(x, 0, 0, 1, 'down', name); else wisp(x, 0, 0, 1, LOOKS[name] || LOOKS.fog); return c.toDataURL(); },
    sheet: function (name) {
      var look = LOOKS[name] || LOOKS.hero, c = cv(T * 3, T * 4), x = c.getContext('2d'), dirs = ['down', 'left', 'right', 'up'];
      for (var r = 0; r < 4; r++) for (var f = 0; f < 3; f++) {
        if (name === 'fog' || name === 'boss') wisp(x, f * T, r * T, f, look);
        else if (CRITTERS.indexOf(name) >= 0) critter(x, f * T, r * T, f, dirs[r], name);
        else walker(x, f * T, r * T, dirs[r], f, look);
      }
      return c;
    },
    mapping: { down: { leftFoot: 0, standing: 1, rightFoot: 2 }, left: { leftFoot: 3, standing: 4, rightFoot: 5 }, right: { leftFoot: 6, standing: 7, rightFoot: 8 }, up: { leftFoot: 9, standing: 10, rightFoot: 11 } },
    /* small SVG of a fog creature for the battle panel */
    fogSvg: function (boss) {
      return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 78 Q10 22 50 16 Q90 22 82 78 Q74 90 66 80 Q58 92 50 80 Q42 92 34 80 Q26 90 18 78z" fill="' + (boss ? '#8c86b8' : '#a8a3c7') + '" stroke="#1a1630" stroke-width="3"/>' +
        '<rect x="34" y="40" width="10" height="13" rx="3" fill="#fff"/><rect x="56" y="40" width="10" height="13" rx="3" fill="#fff"/><rect x="37" y="45" width="5" height="7" fill="#1a1630"/><rect x="59" y="45" width="5" height="7" fill="#1a1630"/>' +
        (boss ? '<path d="M32 18 l8 -12 l10 9 l10 -9 l8 12z" fill="#ffc845" stroke="#1a1630" stroke-width="3"/>' : '') + '</svg>';
    }
  };
})();
