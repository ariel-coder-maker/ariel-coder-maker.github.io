/* Code-drawn art for the voyage (Tier A). Draws the tileset and every walking sprite onto canvases at load,
   so the game has no image files and no licences to track. Swap in painted art later through art/manifest.js.

   Tileset order (32 px tiles, one row):
     0 deep water  1 shallow  2 sand  3 grass  4 path  5 dock  6 wall  7 roof  8 tree  9 rock  10 flowers  11 door  12 crates  13 lantern post
     Indoors (dungeons): 14 stone floor  15 rock wall  16 lab bench  17 wall torch  18 salt crystals
   Sprite sheets: 3 columns (left foot, standing, right foot) × 4 rows (down, left, right, up). */
window.VoyageArt = (function () {
  var T = 32, INK = '#1a1630';
  var KEYS = { '~': 0, '-': 1, '.': 2, ',': 3, '=': 4, '#': 5, 'H': 6, 'R': 7, 'T': 8, 'o': 9, 'F': 10, 'D': 11, 'B': 12, 'L': 13, ':': 14, 'W': 15, 'K': 16, 'Y': 17, '*': 18 };
  var BLOCK = [0, 1, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 18];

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
    station: function (name) { var c = cv(T * 2, T), x = c.getContext('2d'); station(x, 0, name, false); station(x, T, name, true); return c; },
    /* sea glass (frame 0) and a glowing mission-piece orb (frame 1) */
    loot: function () {
      var c = cv(T * 2, T), x = c.getContext('2d');
      x.fillStyle = 'rgba(111,208,216,.35)'; x.beginPath(); x.arc(16, 18, 9, 0, 7); x.fill();
      x.fillStyle = '#6fd0d8'; x.beginPath(); x.moveTo(16, 10); x.lineTo(23, 18); x.lineTo(16, 26); x.lineTo(9, 18); x.closePath(); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke();
      x.fillStyle = '#e6fbfd'; x.fillRect(13, 15, 3, 3);
      x.fillStyle = 'rgba(255,200,69,.35)'; x.beginPath(); x.arc(48, 16, 15, 0, 7); x.fill();
      x.fillStyle = '#ffe08a'; x.beginPath(); x.arc(48, 16, 11, 0, 7); x.fill(); x.stroke();
      return c;
    },
    tileset: function () { var c = cv(T * 19, T), x = c.getContext('2d'); for (var i = 0; i < 19; i++) tile(x, i); return c; },
    sheet: function (name) {
      var look = LOOKS[name] || LOOKS.hero, c = cv(T * 3, T * 4), x = c.getContext('2d'), dirs = ['down', 'left', 'right', 'up'];
      for (var r = 0; r < 4; r++) for (var f = 0; f < 3; f++) {
        if (name === 'fog' || name === 'boss') wisp(x, f * T, r * T, f, look); else walker(x, f * T, r * T, dirs[r], f, look);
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
