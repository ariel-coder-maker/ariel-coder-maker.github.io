/* Tides of Inquiry voyage engine, stage E1 (ENGINE_PLAN.md §8, GAME_OPTIONS.md §6).
   Phaser 4 draws the island; Grid Engine handles tile walking, NPCs, collisions and tap-to-walk pathfinding.
   Everything with words in it (talk, reading, quest log, missions, battles, results) is HTML on top of the canvas,
   so it keeps our fonts, projector mode and screen-reader support.

   One island = one learning experience (a lesson, or a homework). On each island:
   talk to the crew → do the reading (it can't be closed for 30 seconds) → collect sea glass and elements →
   forge and missions → logbook stops (process journal, typed answers) → the teacher-code gate into the dungeon →
   lock doors that open with things you made → clear the fog → the boss → stars, renown, result code.
   The course file (courses/NAME.js, chosen with ?course=NAME) holds all the content. */
(function () {
  var V = window.VOYAGE, ART = window.VoyageArt, T = ART.T;
  if (V && !V.form && window.VOYAGE_FORM) V.form = window.VOYAGE_FORM;   // one Google Form for every course (courses/_shared.js)
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  if (!V) { document.body.innerHTML = '<main style="padding:24px"><h1>Course not found</h1><p>Check the ?course= part of the link.</p></main>'; return; }

  var params = new URLSearchParams(location.search);
  var calm = params.get('calm') === '1';   // only when asked for: Windows "animation effects off" used to switch every battle effect off
  var quick = params.get('quick') === '1';            // teacher testing: timers wait 3 seconds instead of 30–60
  var unlockAll = params.get('unlock') === 'all';     // teacher testing: every island open on the sea chart
  var noCode = params.get('code') === 'off';          // homework links: skip the teacher-code gates
  var root = document.documentElement;
  if (calm) root.classList.add('calm');
  var SAVE_KEY = 'tides-voyage:' + V.id;
  /* Fresh start (Dillon, 11 Dec 2026): when window.VOYAGE_FRESH (courses/_shared.js) changes, every browser drops its old
     game progress once (course saves, the shared character, the sign-in) so everyone restarts under the new rules.
     Unsent answers (tides-answers) are kept. Set a new date there to do it again. */
  (function () { try { var f = window.VOYAGE_FRESH; if (!f || localStorage.getItem('tides-fresh') === f) return; var ks = [];
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && (k.indexOf('tides-voyage:') === 0 || k === 'tides-profile' || k === 'tides-login')) ks.push(k); }
    ks.forEach(function (k) { localStorage.removeItem(k); }); localStorage.setItem('tides-fresh', f); } catch (e) {} })();
  function norm(a) { ['people', 'glass', 'pieces', 'missions', 'stops', 'fog', 'doors', 'props', 'things', 'potions'].forEach(function (k) { a[k] = a[k] || []; }); a.challenges = [].concat(a.challenge || [], a.challenges || []); }
  V.islands.forEach(function (i) { norm(i); if (i.inside) norm(i.inside); if (i.rooms) for (var r in i.rooms) norm(i.rooms[r]); i.lessons = i.lessons || String(i.lesson || ''); });

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var say = function (t) { var l = $('#live'); l.textContent = ''; setTimeout(function () { l.textContent = t; }, 30); };
  var face = function (who, mood) { return '<div class="portrait">' + CREW.portrait(who, mood || 'neutral', '../../art/') + '</div>'; };
  var crewName = function (who) { return (CREW.list[who] || CREW.list.pip).n; };
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '+': '⁺', '-': '⁻' };
  var SUB = { '2': '₂', '3': '₃', '4': '₄', '5': '₅' };
  function ion(p) { if (!p.charge) return p.label; var n = Math.abs(p.charge); return p.label + (n > 1 ? SUP[n] : '') + (p.charge > 0 ? SUP['+'] : SUP['-']); }
  /* a small data table: { caption, head: [...], rows: [[...], ...] } */
  function tableHtml(t) {
    return '<div class="tbl"><table>' + (t.caption ? '<caption>' + esc(t.caption) + '</caption>' : '') +
      '<thead><tr>' + t.head.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      t.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return i ? '<td>' + esc(c) + '</td>' : '<th scope="row">' + esc(c) + '</th>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  /* little sounds made on the spot (no audio files): win jingle, boom, pop. The sound button mutes them. */
  var AC = null, muted = (function () { try { return localStorage.getItem('tides:mute') === '1'; } catch (e) { return false; } })();
  var musicOff = (function () { try { return localStorage.getItem('tides:music') === '0'; } catch (e) { return false; } })();
  function tone(f, at, d, type, g) { var o = AC.createOscillator(), v = AC.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(g, at); v.gain.exponentialRampToValueAtTime(0.001, at + d); o.connect(v); v.connect(AC.destination); o.start(at); o.stop(at + d + 0.05); }
  function sfx(kind) {
    if (muted) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)(); var t = AC.currentTime + 0.02;
      if (kind === 'win') [523, 659, 784, 1047].forEach(function (f, i) { tone(f, t + i * 0.11, i === 3 ? 0.45 : 0.18, 'triangle', 0.12); });
      else if (kind === 'pop') tone(988, t, 0.09, 'sine', 0.06);
      else if (kind === 'hit') { tone(220, t, 0.12, 'square', 0.08); tone(147, t + 0.06, 0.16, 'square', 0.07); }
      else if (kind === 'ouch') { tone(330, t, 0.1, 'sawtooth', 0.06); tone(196, t + 0.09, 0.22, 'sawtooth', 0.06); }
      else if (kind === 'zap') { [1400, 1800, 1200, 2000].forEach(function (f, i) { tone(f, t + i * 0.04, 0.06, 'square', 0.04); }); }
      else if (kind === 'dash') { tone(600, t, 0.07, 'triangle', 0.08); tone(900, t + 0.05, 0.07, 'triangle', 0.08); }
      else if (kind === 'charge') [262, 330, 392, 523, 659].forEach(function (f, i) { tone(f, t + i * 0.06, 0.1, 'sine', 0.06); });
      else if (kind === 'heal') [660, 880, 1175].forEach(function (f, i) { tone(f, t + i * 0.08, 0.2, 'sine', 0.07); });
      else if (kind === 'boom') {
        var n = AC.sampleRate * 0.8, buf = AC.createBuffer(1, n, AC.sampleRate), d = buf.getChannelData(0);
        for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
        var src = AC.createBufferSource(), lp = AC.createBiquadFilter(), v = AC.createGain(); lp.type = 'lowpass'; lp.frequency.value = 700; v.gain.value = 0.5;
        src.buffer = buf; src.connect(lp); lp.connect(v); v.connect(AC.destination); src.start(t); tone(70, t, 0.6, 'sine', 0.3);
      }
    } catch (e) {}
  }
  var TUNES = {
    sea: { bpm: 112, mel: [72,0,76,79,77,76,74,72, 74,0,76,0,72,0,0,0, 69,0,72,76,74,72,71,69, 71,0,72,0,76,0,0,0, 77,0,76,74,72,0,74,76, 77,0,81,0,79,77,76,74, 74,0,76,77,79,0,77,76, 74,0,71,0,67,0,0,0],
           bass: [48,55,48,55, 48,55,48,55, 45,52,45,52, 45,52,45,52, 41,48,41,48, 41,48,41,48, 43,50,43,50, 43,50,47,50] },
    deep: { bpm: 92, mel: [69,0,72,0,71,0,69,0, 64,0,0,0,0,0,0,0, 74,0,72,0,71,0,69,0, 65,0,0,0,0,0,0,0, 68,0,71,0,74,0,72,71, 68,0,0,0,64,0,0,0, 69,0,72,76,75,76,72,69, 69,0,0,0,0,0,0,0],
           bass: [45,52,45,52, 45,52,45,52, 38,45,38,45, 38,45,38,45, 40,47,40,47, 40,47,40,47, 45,52,45,52, 45,52,45,52] }
  };
  /* Battle music (Dillon, 8 Dec 2026: intense). Driving eighth-note bass that jumps octaves, a drum kit (kick, snare,
     hi-hat, all synthesised), and a faster tempo. Bosses get their own darker, faster track with a harsher lead.
     roots = one bass note per bar of 8 eighths; drums = 8-step patterns, x = hit. */
  TUNES.battle = { bpm: 172, lead: 'square', pump: true,
    mel: [69,69,72,69,76,69,74,72, 69,69,72,69,77,76,74,72, 65,65,69,65,72,65,71,69, 67,67,71,67,74,72,71,67,
          69,69,72,69,76,69,79,77, 76,74,72,74,76,77,79,81, 77,76,74,72,71,72,74,76, 75,0,71,0,68,0,64,0],
    roots: [45, 45, 41, 43, 45, 45, 41, 40],
    drums: { k: 'x...x.x.', s: '..x...x.', h: 'xxxxxxxx' } };
  TUNES.boss = { bpm: 184, lead: 'sawtooth', pump: true,
    mel: [62,62,74,62,73,62,72,71, 62,62,74,62,77,76,73,74, 65,65,77,65,76,65,74,73, 70,69,67,65,64,65,67,69,
          62,62,74,62,73,62,72,71, 62,62,74,77,81,80,77,74, 82,81,77,74,81,80,76,73, 74,0,74,0,74,74,74,0],
    roots: [38, 38, 41, 46, 38, 38, 46, 45],
    drums: { k: 'x.xxx.xx', s: '..x...x.', h: 'xxxxxxxx' } };
  var mus = { on: false, step: 0, next: 0, timer: null, tune: null, gain: null };
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function music(on) {
    var want = on && !muted && !musicOff && !!island && !document.hidden;
    if (!want) { if (mus.timer) { clearInterval(mus.timer); mus.timer = null; } if (mus.gain) { try { mus.gain.gain.setTargetAtTime(0, AC.currentTime, 0.1); } catch (e) {} } return; }
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { return; }
    var tune = TUNES[st.battle ? (st.battle.boss ? 'boss' : 'battle') : st.where && st.where !== 'o' && !(island.rooms && island.rooms[st.where]) ? 'deep' : 'sea'];
    if (!mus.gain) { mus.gain = AC.createGain(); mus.gain.connect(AC.destination); }
    mus.gain.gain.setTargetAtTime(0.5, AC.currentTime, 0.2);
    if (mus.tune !== tune) { mus.tune = tune; mus.step = 0; mus.next = AC.currentTime + 0.1; }
    if (mus.timer) return;
    mus.next = Math.max(mus.next, AC.currentTime + 0.05);
    mus.timer = setInterval(function () {
      var t8 = 30 / mus.tune.bpm;   // one eighth note
      while (mus.next < AC.currentTime + 0.25) {
        var i = mus.step % mus.tune.mel.length, n = mus.tune.mel[i];
        var T = mus.tune;
        if (n) note(hz(n), mus.next, t8 * 0.9, T.lead || 'square', T.lead === 'sawtooth' ? 0.028 : 0.035);
        if (T.pump) {
          var r = T.roots[Math.floor(i / 8) % T.roots.length];
          note(hz(r + (i % 2 ? 12 : 0)), mus.next, t8 * 0.85, 'triangle', 0.13);
          var j = i % 8;
          if (T.drums.k[j] === 'x') drum('k', mus.next);
          if (T.drums.s[j] === 'x') drum('s', mus.next);
          if (T.drums.h[j] === 'x') drum('h', mus.next, j % 2 ? 0.025 : 0.045);
        } else if (i % 2 === 0) note(hz(T.bass[(i / 2) % T.bass.length]), mus.next, t8 * 1.8, 'triangle', 0.09);
        mus.next += t8; mus.step++;
      }
    }, 80);
  }
  var NOISE = null;
  function drum(kind, at, g) {
    if (kind === 'k') {
      var o = AC.createOscillator(), v = AC.createGain(); o.frequency.setValueAtTime(150, at); o.frequency.exponentialRampToValueAtTime(42, at + 0.12);
      v.gain.setValueAtTime(0.55, at); v.gain.exponentialRampToValueAtTime(0.001, at + 0.18); o.connect(v); v.connect(mus.gain); o.start(at); o.stop(at + 0.2); return;
    }
    if (!NOISE) { var n = AC.sampleRate * 0.25; NOISE = AC.createBuffer(1, n, AC.sampleRate); var d = NOISE.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
    var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g2 = AC.createGain(), len = kind === 's' ? 0.13 : 0.03;
    s.buffer = NOISE; f.type = 'highpass'; f.frequency.value = kind === 's' ? 1200 : 7000;
    g2.gain.setValueAtTime(kind === 's' ? 0.22 : (g || 0.04), at); g2.gain.exponentialRampToValueAtTime(0.001, at + len);
    s.connect(f); f.connect(g2); g2.connect(mus.gain); s.start(at); s.stop(at + len + 0.02);
    if (kind === 's') { var o2 = AC.createOscillator(), v2 = AC.createGain(); o2.frequency.value = 190; v2.gain.setValueAtTime(0.12, at); v2.gain.exponentialRampToValueAtTime(0.001, at + 0.08); o2.connect(v2); v2.connect(mus.gain); o2.start(at); o2.stop(at + 0.1); }
  }
  function note(f, at, d, type, g) { var o = AC.createOscillator(), v = AC.createGain(); o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0.0001, at); v.gain.linearRampToValueAtTime(g, at + 0.015); v.gain.exponentialRampToValueAtTime(0.0001, at + d); o.connect(v); v.connect(mus.gain); o.start(at); o.stop(at + d + 0.05); }
  function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }

  /* ---------- save + result code ----------
     One save per course. d = best stars per island, x = renown, g = sea glass, items = things made,
     notes = typed answers from logbook stops, fb = play-test feedback. The CQ1 code carries all of it to the teacher page. */
  function blank() { return { d: {}, x: 0, g: 0, items: [], notes: {}, fb: {}, run: {} }; }
  var SAVE = (function () { var s = null; try { s = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {} s = s || {}; var b = blank(); for (var k in b) if (s[k] == null) s[k] = b[k]; return s; })();
  /* ---------- the crew: ONE per browser, shared by every island and every course on the site ----------
     tides-profile = { pal: met Fizz, crew: { fizz: { sp, xp, form, evo: [lvl, lvl, lvl?], at } }, active }
     Every creature belongs to a SPECIES with its own stat profile (Dillon, 8 Dec 2026: no stat tree to fill in).
     Stats start low and grow by themselves each level: base + growth x (level - 1), so +1 HP a level for most.
     Each evolution multiplies everything by 1.15. Evasion never goes above 25%.
     Evolution levels are rolled once per creature: the 1st between 8 and 12, the 2nd between 18 and 24, the 3rd
     (only species with three forms) between 38 and 42. XP to reach level L: 5 x L x (L - 1) in total, up to 100 (Dillon, 9 Dec 2026: slower).
     A win gives more XP the higher the monster's level is next to your fighter's (foeXp). */
  var PROF_KEY = 'tides-profile', MAX_LVL = 100, STATS = ['hp', 'str', 'def', 'spd', 'eva'];
  var STAT_INFO = { hp: ['Health', 'hit points'], str: ['Strength', 'how hard it hits'], def: ['Defense', 'how little damage it takes'], spd: ['Speed', 'a chance to attack twice'], eva: ['Evasion', 'a chance to dodge'] };
  var SPECIES = {
    fizz: { type: 'Speed', forms: ['Fizz', 'Voltwisp', 'Stormcaller', 'Tempest Prime'],
      blurb: 'A spark of static electricity that never sits still.',
      base: { hp: 12, str: 3, def: 2, spd: 5, eva: 4 }, grow: { hp: 1, str: 0.5, def: 0.35, spd: 0.8, eva: 0.4 },
      learns: [['spark_dash', 1], ['static_slam', 4], ['ion_beam', 8], ['capacitor_charge', 13], ['arc_flash', 20], ['superconductor', 30]] },
    // ✊ challenge crewmates: beat one on its island and it joins you (Dillon, 8-9 Dec 2026)
    peapod: { type: 'Defense', kind: 'peapod', forms: ['Podling', 'Podguard', 'Pod Titan'],
      blurb: 'A pea pod that guards its seeds like treasure. Every pea inside is a little different.',
      base: { hp: 14, str: 3, def: 4, spd: 2, eva: 2 }, grow: { hp: 1, str: 0.45, def: 0.6, spd: 0.3, eva: 0.2 },
      learns: [['enzyme_bite', 1], ['photosynthesis', 5], ['osmosis_drain', 9], ['catalyst_boost', 14], ['exothermic_burst', 22], ['acid_splash', 30]] },
    // swim: true = a water crewmate. With one in your crew you can walk into the sea and dive into whirlpools.
    tidepup: { type: 'Health', kind: 'tidepup', swim: true, forms: ['Tidepup', 'Riptide', 'Maelstrom Warden'],
      blurb: 'A seal pup made of seawater. With it in your crew you can swim across the sea and dive into whirlpools.',
      base: { hp: 16, str: 3, def: 3, spd: 3, eva: 3 }, grow: { hp: 1.2, str: 0.45, def: 0.45, spd: 0.45, eva: 0.3 },
      learns: [['bubble_barrage', 1], ['pressure_jet', 6], ['current_shield', 11], ['tidal_crash', 16], ['sound_wave', 24], ['refraction_ray', 32]] },
    // one ✊ crewmate per island (Dillon, 9 Dec 2026: updates for every island)
    gogglet: { type: 'Defense', kind: 'gogglet', forms: ['Gogglet', 'Lensguard', 'Visor Sentinel'],
      blurb: 'Never seen without its goggles. Safety first, always, even in a battle.',
      base: { hp: 14, str: 3, def: 4, spd: 2, eva: 3 }, grow: { hp: 1, str: 0.45, def: 0.6, spd: 0.3, eva: 0.25 },
      learns: [['refraction_ray', 1], ['friction_guard', 5], ['momentum_ram', 10], ['sound_wave', 16], ['superconductor', 26], ['tidal_crash', 34]] },
    enzymite: { type: 'Strength', kind: 'enzymite', forms: ['Enzymite', 'Catalyx', 'Lysozor'],
      blurb: 'An enzyme with a perfectly shaped active site. It breaks big molecules into small ones.',
      base: { hp: 12, str: 5, def: 2, spd: 3, eva: 2 }, grow: { hp: 1, str: 0.7, def: 0.3, spd: 0.4, eva: 0.2 },
      learns: [['enzyme_bite', 1], ['acid_splash', 5], ['catalyst_boost', 10], ['osmosis_drain', 16], ['exothermic_burst', 24], ['photosynthesis', 32]] },
    glowmote: { type: 'Evasion', kind: 'glowmote', forms: ['Glowmote', 'Neonflare', 'Radiant Argent'],
      blurb: 'A puff of noble gas with a full outer shell. It hardly reacts to anything, so it is hard to hit.',
      base: { hp: 11, str: 3, def: 2, spd: 4, eva: 6 }, grow: { hp: 1, str: 0.45, def: 0.3, spd: 0.5, eva: 0.4 },
      learns: [['ion_beam', 1], ['refraction_ray', 6], ['capacitor_charge', 11], ['spark_dash', 16], ['superconductor', 24], ['arc_flash', 32]] },
    rustling: { type: 'Strength', kind: 'rustling', forms: ['Rustling', 'Oxidrake', 'Galvanox'],
      blurb: 'A little iron bot. Leave it in the rain and it rusts; coat it in zinc and it gets tougher.',
      base: { hp: 13, str: 5, def: 3, spd: 2, eva: 1 }, grow: { hp: 1, str: 0.65, def: 0.45, spd: 0.3, eva: 0.15 },
      learns: [['static_slam', 1], ['acid_splash', 6], ['friction_guard', 11], ['exothermic_burst', 16], ['momentum_ram', 24], ['arc_flash', 32]] },
    taxbug: { type: 'Speed', kind: 'taxbug', forms: ['Taxbug', 'Phylumite', 'Kingdom Scarab'],
      blurb: 'A beetle that sorts everything it meets: kingdom, phylum, class, all the way down to species.',
      base: { hp: 12, str: 3, def: 3, spd: 5, eva: 3 }, grow: { hp: 1, str: 0.45, def: 0.4, spd: 0.75, eva: 0.3 },
      learns: [['spark_dash', 1], ['enzyme_bite', 5], ['sound_wave', 10], ['catalyst_boost', 15], ['momentum_ram', 22], ['osmosis_drain', 30]] },
    bondling: { type: 'Defense', kind: 'bondling', forms: ['Bondling', 'Ionclaw', 'Lattice Lord'],
      blurb: 'A cation and an anion that will not let go of each other. Together they are very hard to break.',
      base: { hp: 15, str: 3, def: 4, spd: 2, eva: 1 }, grow: { hp: 1.1, str: 0.45, def: 0.65, spd: 0.25, eva: 0.15 },
      learns: [['ion_beam', 1], ['capacitor_charge', 6], ['static_slam', 10], ['acid_splash', 16], ['superconductor', 24], ['exothermic_burst', 32]] },
    boing: { type: 'Speed', kind: 'boing', forms: ['Boing', 'Coilback', 'Tensionator'],
      blurb: 'A spring that obeys Hooke’s law: the further you stretch it, the harder it snaps back.',
      base: { hp: 12, str: 4, def: 2, spd: 5, eva: 3 }, grow: { hp: 1, str: 0.5, def: 0.3, spd: 0.7, eva: 0.3 },
      learns: [['momentum_ram', 1], ['sound_wave', 5], ['friction_guard', 10], ['refraction_ray', 16], ['tidal_crash', 24], ['arc_flash', 32]] },
    // Glowstone Isle, MYP 5 lessons 6-7 (14 Dec 2026): an unstable nucleus with one of each ray orbiting it
    nucling: { type: 'Strength', kind: 'nucling', forms: ['Nucling', 'Isotopion', 'Half-Life Regent'],
      blurb: 'An unstable nucleus. Nobody can say when it will decay, but a crowd of them keeps perfect time.',
      base: { hp: 12, str: 5, def: 2, spd: 3, eva: 2 }, grow: { hp: 1, str: 0.7, def: 0.3, spd: 0.45, eva: 0.2 },
      learns: [['alpha_burst', 1], ['beta_volley', 5], ['gamma_lance', 10], ['ion_beam', 16], ['exothermic_burst', 24], ['superconductor', 32]] },
    // Forensic Point, MYP 2 lesson 6 (16 Dec 2026): a little DNA double helix in a detective's cap
    helixel: { type: 'Defense', elem: 'mind', kind: 'helixel', forms: ['Helixel', 'Genelock', 'Codex Sovereign'],
      blurb: 'A coil of DNA with a detective’s cap. No two Helixels have the same band pattern, except twins.',
      base: { hp: 14, str: 3, def: 4, spd: 3, eva: 2 }, grow: { hp: 1.05, str: 0.45, def: 0.6, spd: 0.4, eva: 0.2 },
      learns: [['enzyme_bite', 1], ['ion_beam', 5], ['catalyst_boost', 10], ['refraction_ray', 16], ['osmosis_drain', 24], ['superconductor', 32]] }
  };
  /* ---------- the attack library (Dillon, 8 Dec 2026) ----------
     Every attack any creature can learn. A species lists the ones it learns and the level each unlocks (learns:
     [[id, level], …]); it starts with one. kind sets the icon and animation: power, speed, magic, charge.
       pow    damage multiplier on Strength          pierce  share of the monster's Defense ignored (0 to 1)
       twice  extra chance to strike twice           solo    never strikes twice
       store  stores energy: guards this turn, next attack x2.5
       drain  heals the attacker by this share of the damage   heal  heals this share of max Health, no damage
     New creatures pick from this list; add an attack here first, then add its id to a species' learns. */
  var ATTACKS = {
    spark_dash:       { name: 'Spark Dash', kind: 'speed', pow: 0.9, twice: 0.3, science: 'electricity', blurb: 'Fast as a current: a good chance to strike twice.' },
    static_slam:      { name: 'Static Slam', kind: 'power', pow: 1.3, solo: true, science: 'electricity', blurb: 'A big jolt of built-up static charge. Hits hard, never twice.' },
    ion_beam:         { name: 'Ion Beam', kind: 'magic', pow: 1, pierce: 1, science: 'electricity', blurb: 'Charged particles pass straight through armour: ignores Defense.' },
    capacitor_charge: { name: 'Capacitor Charge', kind: 'charge', store: true, science: 'electricity', blurb: 'Stores energy: guards this turn, then the next attack hits 2.5 times as hard.' },
    arc_flash:        { name: 'Arc Flash', kind: 'power', pow: 1.6, solo: true, science: 'electricity', blurb: 'Current jumps through the air in a blinding arc.' },
    superconductor:   { name: 'Superconductor', kind: 'magic', pow: 1.25, pierce: 1, science: 'electricity', blurb: 'Zero resistance: all the energy reaches the target.' },
    acid_splash:      { name: 'Acid Splash', kind: 'magic', pow: 1.1, pierce: 0.5, science: 'chemistry', blurb: 'A low-pH splash that eats through half the armour.' },
    exothermic_burst: { name: 'Exothermic Burst', kind: 'power', pow: 1.45, solo: true, science: 'chemistry', blurb: 'A reaction that releases its energy as heat, all at once.' },
    catalyst_boost:   { name: 'Catalyst Boost', kind: 'charge', store: true, science: 'chemistry', blurb: 'Speeds the next reaction up: guards now, next attack 2.5 times as hard.' },
    enzyme_bite:      { name: 'Enzyme Bite', kind: 'power', pow: 1.2, drain: 0.3, science: 'biology', blurb: 'Breaks the target down and absorbs some of it: heals 30% of the damage.' },
    photosynthesis:   { name: 'Photosynthesis', kind: 'charge', heal: 0.3, science: 'biology', blurb: 'Turns light into stored energy: heals 30% of Health.' },
    osmosis_drain:    { name: 'Osmosis Drain', kind: 'magic', pow: 0.8, pierce: 1, drain: 0.5, science: 'biology', blurb: 'Water moves across, and so does energy: heals half the damage.' },
    momentum_ram:     { name: 'Momentum Ram', kind: 'power', pow: 1.4, solo: true, science: 'physics', blurb: 'Mass times velocity: the heavier the hit, the harder it lands.' },
    sound_wave:       { name: 'Sound Wave', kind: 'speed', pow: 0.8, twice: 0.45, science: 'physics', blurb: 'Vibrations travel fast: a big chance to strike twice.' },
    refraction_ray:   { name: 'Refraction Ray', kind: 'magic', pow: 1.05, pierce: 0.75, science: 'physics', blurb: 'Light bends round the armour and finds a gap.' },
    bubble_barrage:   { name: 'Bubble Barrage', kind: 'speed', pow: 0.75, twice: 0.5, science: 'physics', blurb: 'A stream of bubbles: half the time it strikes twice.' },
    pressure_jet:     { name: 'Pressure Jet', kind: 'magic', pow: 1, pierce: 0.8, science: 'physics', blurb: 'Water under pressure cuts through most of the armour.' },
    current_shield:   { name: 'Current Shield', kind: 'charge', store: true, science: 'physics', blurb: 'Swirls water round itself: guards now, next attack 2.5 times as hard.' },
    tidal_crash:      { name: 'Tidal Crash', kind: 'power', pow: 1.5, solo: true, science: 'physics', blurb: 'A whole wave of moving water lands at once.' },
    alpha_burst:      { name: 'Alpha Burst', kind: 'power', pow: 1.5, solo: true, science: 'physics', blurb: 'Heavy and strongly ionising: hits very hard, but only up close. Never twice.' },
    beta_volley:      { name: 'Beta Volley', kind: 'speed', pow: 0.85, twice: 0.4, science: 'physics', blurb: 'A spray of fast electrons: a good chance to strike twice.' },
    gamma_lance:      { name: 'Gamma Lance', kind: 'magic', pow: 0.9, pierce: 1, science: 'physics', blurb: 'An electromagnetic wave that passes straight through armour: ignores Defense.' },
    friction_guard:   { name: 'Friction Guard', kind: 'charge', store: true, science: 'physics', blurb: 'Digs in and builds up force: guards now, next attack 2.5 times as hard.' }
  };
  var KIND_ICON = { power: '💥', speed: '⚡', magic: '✨', charge: '🔋' };
  /* At most 4 attacks known at once (Dillon, 8 Dec 2026). m.known = the 4 (or fewer) it can use. A new attack with
     all 4 slots full waits in m.pending until the player picks one to forget, or skips it (learnPrompt). */
  var MAX_MOVES = 4;
  function knownOf(id) {
    var m = mon(id), S = SPECIES[m.sp] || SPECIES.fizz, L = lvlOf(m.xp);
    if (!m.known) { m.known = S.learns.filter(function (x) { return x[1] <= L; }).map(function (x) { return x[0]; }).slice(-MAX_MOVES); m.pending = []; }
    m.pending = m.pending || [];
    return m.known;
  }
  // all = the species' whole list (profile page); otherwise only the attacks it knows now
  function movesOf(id, all) {
    var m = mon(id), S = SPECIES[m.sp] || SPECIES.fizz, L = lvlOf(m.xp), K = knownOf(id);
    if (!all) return K.map(function (k) { var at = (S.learns.filter(function (x) { return x[0] === k; })[0] || [k, 1])[1]; return { id: k, at: at, a: ATTACKS[k], open: true }; });
    return S.learns.map(function (x) { return { id: x[0], at: x[1], a: ATTACKS[x[0]], open: x[1] <= L, known: K.indexOf(x[0]) >= 0 }; });
  }
  function learnPrompt(id, after) {
    var m = mon(id), K = knownOf(id), nu = m.pending[0];
    if (!nu || !ATTACKS[nu]) { m.pending = []; persist(); return after && after(); }
    if (K.indexOf(nu) >= 0) { m.pending.shift(); persist(); return learnPrompt(id, after); }
    if (K.length < MAX_MOVES) { K.push(nu); m.pending.shift(); persist(); toast(monName(id) + ' learned ' + ATTACKS[nu].name + '!'); return learnPrompt(id, after); }
    var A = ATTACKS[nu];
    open('<span class="tag">New attack</span><h2>' + esc(monName(id)) + ' wants to learn ' + esc(A.name) + '</h2>' +
      '<p><span aria-hidden="true">' + KIND_ICON[A.kind] + '</span> <b>' + esc(A.name) + '</b>: ' + esc(A.blurb) + '</p>' +
      '<p>It already knows 4 attacks. Choose one to forget, or keep the ones it has.</p>' +
      '<div class="choices">' + K.map(function (k, i) { var B = ATTACKS[k]; return '<button class="choice" data-i="' + i + '"><span aria-hidden="true">' + KIND_ICON[B.kind] + '</span> Forget <b>' + esc(B.name) + '</b> <span class="muted small">' + esc(B.blurb) + '</span></button>'; }).join('') + '</div>' +
      '<div class="row"><button class="btn ghost" id="skipLearn">Don’t learn ' + esc(A.name) + '</button></div>');
    say(monName(id) + ' wants to learn ' + A.name + '. Choose an attack to forget, or skip.');
    $$('#sheet .choice[data-i]').forEach(function (b) {
      b.onclick = function () { var old = ATTACKS[K[+b.dataset.i]].name; K[+b.dataset.i] = nu; m.pending.shift(); persist(); close(); toast(monName(id) + ' forgot ' + old + ' and learned ' + A.name + '!'); learnPrompt(id, after); };
    });
    $('#skipLearn').onclick = function () { m.pending.shift(); persist(); close(); toast(monName(id) + ' did not learn ' + A.name + '.'); learnPrompt(id, after); };
  }
  /* Wild monsters and bosses use one shared profile, levelled to sit BELOW your crewmate (Dillon, 8 Dec 2026):
     tier 1 at 70% of your level, tier 2 at 80%, tier 3 at 90%, a boss at your level with 95% stats. */
  var WILD = { base: { hp: 10, str: 3, def: 2, spd: 3, eva: 0 }, grow: { hp: 1, str: 0.45, def: 0.4, spd: 0.6, eva: 0 } };
  function lvlOf(xp) { var l = 1; while (l < MAX_LVL && xp >= 5 * (l + 1) * l) l++; return l; }
  function xpFor(l) { return 5 * l * (l - 1); }
  function rollEvo(sp) { var r = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }; var e = [r(8, 12), r(18, 24)]; if ((SPECIES[sp] || SPECIES.fizz).forms.length > 3) e.push(r(38, 42)); return e; }
  function blankMon(sp, lvl) { sp = sp || 'fizz'; return { sp: sp, xp: xpFor(lvl || 1), form: 0, evo: rollEvo(sp) }; }
  var PROF = (function () {
    var p = null; try { p = JSON.parse(localStorage.getItem(PROF_KEY)); } catch (e) {}
    p = p || { pal: false, crew: {}, active: 'fizz' }; p.crew = p.crew || {};
    var f = p.crew.fizz = p.crew.fizz || blankMon('fizz');
    if (!p.xv) { Object.keys(p.crew).forEach(function (k) { p.crew[k].xp = Math.round((p.crew[k].xp || 0) * 5 / 3); }); p.xv = 2; }   // old 3L(L-1) curve: keep every level
    if (!f.sp) { f.sp = 'fizz'; f.form = f.form || 0; f.evo = f.evo || rollEvo('fizz'); delete f.pts; delete f.st; }   // from the first stat-tree build
    // first time: pick up Fizz from any island save already on this browser
    if (!p.seeded) { try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf('tides-voyage:') === 0) { var o = JSON.parse(localStorage.getItem(k)) || {}; if (o.pal) p.pal = true; if ((o.fxp || 0) > f.xp) f.xp = o.fxp; } } } catch (e) {} p.seeded = true; }
    return p;
  })();
  function mon(id) { return PROF.crew[id || 'fizz'] = PROF.crew[id || 'fizz'] || blankMon(id); }
  function statsOf(id) {
    var m = mon(id), S = SPECIES[m.sp] || SPECIES.fizz, L = lvlOf(m.xp), boost = Math.pow(1.15, m.form || 0), o = { lvl: L };
    STATS.forEach(function (k) { o[k] = Math.floor((S.base[k] + S.grow[k] * (L - 1)) * boost); });
    o.eva = Math.min(25, o.eva); heldBoost(m, o); return o;
  }
  /* the crew: Fizz plus every ✊ challenge crewmate won. PROF.active = who fights. Each has its own health this island. */
  function spOf(id) { return SPECIES[mon(id).sp] || SPECIES.fizz; }
  function kindOf(id) { return spOf(id).kind || 'fizz'; }
  function owned(id) { return id === 'fizz' ? !!SAVE.pal : !!(PROF.crew[id] && PROF.crew[id].own); }
  function crewIds() { return Object.keys(PROF.crew).filter(owned); }
  function fighter() { return owned(PROF.active) ? PROF.active : 'fizz'; }
  function swimmer() { return crewIds().filter(function (c) { return spOf(c).swim; })[0]; }
  function canSwim() { return !!SAVE.pal && !!swimmer(); }
  function swimOn() {   // a water crewmate just joined: open the water on this map straight away
    if (!scene || !scene.layer || scene.indoor) return;
    scene.layer.forEachTile(function (t) { if (t.index === 0 || t.index === 1) t.properties = { ge_collide: false }; });
    setTimeout(function () { toast('You can swim now! Walk into the water and ' + monName(swimmer()) + ' carries you.'); }, 1200);
  }
  function hpOf(id) { if (id === 'fizz') return st.fizz; st.hp = st.hp || {}; var mx = statsOf(id).hp; if (st.hp[id] == null || st.hp[id] > mx) st.hp[id] = mx; return st.hp[id]; }
  function setHp(id, v) { if (id === 'fizz') st.fizz = v; else { st.hp = st.hp || {}; st.hp[id] = v; } }
  function formName(id) { var m = mon(id), S = SPECIES[m.sp] || SPECIES.fizz; return S.forms[Math.min(m.form || 0, S.forms.length - 1)]; }
  function monName(id) { return mon(id).nick || formName(id); }   // a name the student chose, else the species form
  function cleanName(t) { return String(t || '').replace(/[<>"&]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14); }
  if (!SAVE.xv) { SAVE.fxp = Math.round((SAVE.fxp || 0) * 5 / 3); SAVE.xv = 2; }
  SAVE.pal = SAVE.pal || PROF.pal; SAVE.fxp = Math.max(SAVE.fxp || 0, mon('fizz').xp);
  function persist() {
    PROF.pal = PROF.pal || !!SAVE.pal; mon('fizz').xp = Math.max(mon('fizz').xp, SAVE.fxp || 0);
    if (typeof cloudDirty !== 'undefined') cloudDirty = true;
    try { localStorage.setItem(PROF_KEY, JSON.stringify(PROF)); localStorage.setItem(SAVE_KEY, JSON.stringify(SAVE)); return true; } catch (e) { return false; }
  }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function makeCode() {
    var body = btoa(encodeURIComponent(JSON.stringify({ c: V.id, d: SAVE.d, x: SAVE.x, g: SAVE.g, i: SAVE.items, n: SAVE.notes, f: SAVE.fb, a: SAVE.acc || {}, m: SAVE.qm || {}, t: new Date().toISOString().slice(0, 10) })));
    return 'CQ1-' + body + '-' + hash('cq|' + body);
  }
  function codeBox() {
    return '<label class="muted" for="code">Result code: copy it and paste it where your teacher asks</label><div class="code"><input id="code" readonly value="' + makeCode() + '"><button class="btn ghost" id="copy">Copy</button></div>';
  }
  function wireCopy() {
    var b = $('#copy'); if (!b) return;
    b.onclick = function () { var c = $('#code'); c.select(); (navigator.clipboard ? navigator.clipboard.writeText(c.value) : Promise.reject()).then(null, function () { document.execCommand('copy'); }); b.textContent = 'Copied'; };
  }
  /* Save code (CS1): the whole save for this course, so a student can carry on on another device or browser.
     Paste it into "Load a save code" on the sea chart. It merges: the best stars, every item and answer, the latest island runs. */
  function makeSaveCode() {
    saveRun();
    var body = btoa(encodeURIComponent(JSON.stringify({ c: V.id, s: SAVE, p: PROF })));
    return 'CS1-' + body + '-' + hash('cs|' + body);
  }
  function loadSaveCode(code) {
    var m = /^CS1-([A-Za-z0-9+/=]+)-([0-9a-z]+)$/.exec(String(code).replace(/\s+/g, ''));
    if (!m || hash('cs|' + m[1]) !== m[2]) return 'That isn’t a whole save code. Copy all of it, from CS1- to the end.';
    var data; try { data = JSON.parse(decodeURIComponent(atob(m[1]))); } catch (e) { return 'That code is damaged. Copy it again.'; }
    if (data.c !== V.id) return 'That code is for a different course.';
    mergeIn(data.s, data.p);
    // the island open right now picks up the loaded run at once, so the next autosave can't overwrite it
    if (island && SAVE.run[island.id] && scene) { st = resumeRun(SAVE.run[island.id]); scene.scene.restart(); }
    return '';
  }
  // merge another copy of this course's save (and the character) into this browser's: keep the best of both
  function mergeIn(S, Pr) {
    S = S || {};
    if (S.fxp && !S.xv) S.fxp = Math.round(S.fxp * 5 / 3);   // saved before the slower level curve
    if (Pr && Pr.crew && !Pr.xv) Object.keys(Pr.crew).forEach(function (k) { Pr.crew[k].xp = Math.round((Pr.crew[k].xp || 0) * 5 / 3); });
    Object.keys(S.d || {}).forEach(function (k) { SAVE.d[k] = Math.max(SAVE.d[k] || 0, S.d[k]); });
    ['x', 'g', 'fxp', 'sp'].forEach(function (k) { SAVE[k] = Math.max(SAVE[k] || 0, S[k] || 0); });
    (S.items || []).forEach(function (i) { if (SAVE.items.indexOf(i) < 0) SAVE.items.push(i); });
    // answer accuracy per island and topic: keep the bigger tally of each (both copies only ever count up)
    SAVE.acc = SAVE.acc || {}; Object.keys(S.acc || {}).forEach(function (i) { var A = SAVE.acc[i] = SAVE.acc[i] || {}; Object.keys(S.acc[i]).forEach(function (t) { var a = A[t] || [0, 0], b = S.acc[i][t]; A[t] = [Math.max(a[0], b[0]), Math.max(a[1], b[1])]; }); });
    SAVE.qm = SAVE.qm || {}; Object.keys(S.qm || {}).forEach(function (k) { SAVE.qm[k] = Math.max(SAVE.qm[k] || 0, S.qm[k]); });
    ['notes', 'fb'].forEach(function (k) { SAVE[k] = SAVE[k] || {}; for (var j in (S[k] || {})) SAVE[k][j] = S[k][j]; });
    // research tasks (16 Dec 2026): a finished one stays finished; section counters keep the bigger count
    SAVE.res = SAVE.res || {}; Object.keys(S.res || {}).forEach(function (k) { var a = SAVE.res[k], b = S.res[k]; if (!a || (b.ok && !a.ok)) SAVE.res[k] = b; });
    SAVE.secN = SAVE.secN || {}; Object.keys(S.secN || {}).forEach(function (k) { SAVE.secN[k] = Math.max(SAVE.secN[k] || 0, S.secN[k]); });
    // an island in progress: keep whichever copy got further (a cleared island has no run left to keep)
    var far = function (r) { return r ? Object.keys(r.beaten || {}).length + Object.keys(r.done || {}).length + Object.keys(r.got || {}).length + (r.bag || []).length : -1; };
    SAVE.run = SAVE.run || {};
    Object.keys(S.run || {}).forEach(function (j) { if (!(SAVE.d[j] > 0 && !SAVE.run[j]) && far(S.run[j]) > far(SAVE.run[j])) SAVE.run[j] = S.run[j]; });
    if (S.pal) SAVE.pal = S.pal; if (S.name && !SAVE.name) SAVE.name = S.name;
    // the character: keep whichever copy is further along
    if (Pr && Pr.crew) Object.keys(Pr.crew).forEach(function (id) { var a = Pr.crew[id]; if (!PROF.crew[id] || (a.xp || 0) > PROF.crew[id].xp) PROF.crew[id] = a; });
    if (Pr && Pr.pal) PROF.pal = true;
    if (Pr) {   // RPG v3: items, looks and the wild log
      Object.keys(Pr.inv || {}).forEach(function (k) { PROF.inv[k] = Math.max(PROF.inv[k] || 0, Pr.inv[k]); });
      (Pr.ward || []).forEach(function (k) { if (PROF.ward.indexOf(k) < 0) PROF.ward.push(k); });
      Object.keys(Pr.look || {}).forEach(function (k) { if (!PROF.look[k]) PROF.look[k] = Pr.look[k]; });
      Object.keys(Pr.dex || {}).forEach(function (k) { PROF.dex[k] = Math.max(PROF.dex[k] || 0, Pr.dex[k]); });
      Object.keys(Pr.wq || {}).forEach(function (k) { PROF.wq[k] = 1; });
    }
    SAVE.fxp = Math.max(SAVE.fxp || 0, mon('fizz').xp);
    persist();
  }

  /* ---------- class saves: GAME PIN + class nickname (Dillon, 9 Dec 2026) ----------
     window.VOYAGE_CLOUD (courses/_shared.js) is the teacher's Apps Script web app (tools/cloud/Code.gs). The game PIN
     picks the class; each class has its own spreadsheet in the teacher's account with every student's save point
     (carried to new islands and terms) and every answer picked, right or wrong. No game PIN = nothing saved online,
     and nothing goes to the old Google Form either. Empty VOYAGE_CLOUD = the old Form behaviour.
     Signing in merges the online copy with this browser's (best of both), so any laptop carries on where the last
     one stopped. Saves go up at most every 90 s while something changed, at once when an island is cleared, and
     when the tab closes. No real names, no emails: the nickname is the class nickname; the PIN is stored hashed. */
  var CLOUD = window.VOYAGE_CLOUD || '', LOGIN_KEY = 'tides-login', cloudDirty = false, cloudBusy = false, cloudState = '';
  var WHO = (function () { try { var w = JSON.parse(localStorage.getItem(LOGIN_KEY)); return w && w.spin ? w : null; } catch (e) { return null; } })();   // only nickname + own PIN logins count (11 Dec 2026); class game PIN logins sign in again
  // every answer picked waits here (kept across reloads) until the next save takes it to the class spreadsheet
  var ANS_KEY = 'tides-answers', ANSQ = (function () { try { return JSON.parse(localStorage.getItem(ANS_KEY)) || []; } catch (e) { return []; } })();
  function logAnswer(row) {
    if (!CLOUD || !WHO) return;
    row.t = new Date().toISOString(); row.island = row.island || (island ? island.name + ' (lesson ' + island.lessons + ')' : '');
    ANSQ.push(row); if (ANSQ.length > 1500) ANSQ.splice(0, ANSQ.length - 1500);
    try { localStorage.setItem(ANS_KEY, JSON.stringify(ANSQ)); } catch (e) {}
    cloudDirty = true;
  }
  var sentN = 0;
  function cloudBody(a) { sentN = a === 'save' ? Math.min(ANSQ.length, 400) : 0; return JSON.stringify({ a: a, name: WHO.name, spin: WHO.spin, course: V.id, save: a === 'save' ? SAVE : undefined, profile: a === 'save' ? PROF : undefined, answers: a === 'save' ? ANSQ.slice(0, sentN) : undefined }); }
  function answersSent(n) { ANSQ.splice(0, n); try { localStorage.setItem(ANS_KEY, JSON.stringify(ANSQ)); } catch (e) {} if (ANSQ.length) cloudDirty = true; }
  function cloudCall(a) { return fetch(CLOUD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: cloudBody(a) }).then(function (r) { return r.json(); }); }
  function cloudMark(s) { cloudState = s; var el = $('#cloud'); if (el) { el.hidden = !CLOUD || !WHO; el.textContent = '☁ ' + (WHO ? (WHO.cls ? WHO.cls + ' · ' : '') + WHO.name + ' · ' : '') + s; el.className = 'cloud ' + (s === 'saved' ? 'ok' : s === 'offline' ? 'bad' : ''); } }
  function cloudPush(force) {
    if (!CLOUD || !WHO) return;
    if (!force && !cloudDirty) return;
    if (cloudBusy) { cloudDirty = true; return; }
    cloudDirty = false; cloudBusy = true; cloudMark('saving…');
    var n = 0; cloudCall('save').then(function (r) { cloudBusy = false; if (r && r.ok) { answersSent(r.got || 0); cloudMark('saved'); } else { cloudDirty = true; cloudMark(r && (r.err === 'spin' || r.err === 'gpin') ? 'PIN changed: sign in again' : 'offline'); } },
      function () { cloudBusy = false; cloudDirty = true; cloudMark('offline'); });
  }
  setInterval(function () { cloudPush(false); }, 90000);
  window.addEventListener('pagehide', function () {
    if (!CLOUD || !WHO || !cloudDirty || !navigator.sendBeacon) return;
    try { if (navigator.sendBeacon(CLOUD, new Blob([cloudBody('save')], { type: 'text/plain;charset=utf-8' }))) { answersSent(sentN); cloudDirty = false; } } catch (e) {}
  });
  function signIn(after) {
    open('<span class="tag">Sign in</span><h2>Your nickname and PIN</h2>' +
      '<p>Your teacher gives you a <b>class nickname</b> and your own <b>4-digit PIN</b>. Keep the PIN secret: with it, your progress and answers save for your teacher, and every laptop carries on where you left off, island after island.</p>' +
      '<div class="signin"><label for="inName"><b>Class nickname</b></label><input id="inName" name="crewname" type="text" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="40" value="' + esc(SAVE.name || '') + '">' +
      '<label for="inPin"><b>Your PIN</b></label><input id="inPin" name="crewpin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" class="pin"></div>' +
      '<p id="inMsg" class="bad" aria-live="polite"></p>' +
      '<div class="row"><button class="btn" id="inGo">Sign in</button><button class="btn ghost" id="inSkip">Play without signing in</button></div>' +
      '<p class="muted small">Without signing in you can still play, but nothing is saved for your teacher and progress stays on this computer only.</p>');
    var go = function () {
      var p = $('#inPin').value.replace(/\D/g, ''), n = $('#inName').value.trim();
      if (n.length < 2) { $('#inMsg').textContent = 'Type your class nickname.'; return; }
      if (!/^\d{4}$/.test(p)) { $('#inMsg').textContent = 'Your PIN is 4 numbers. Ask your teacher if you’ve lost it.'; return; }
      $('#inGo').disabled = true; $('#inMsg').className = 'muted'; $('#inMsg').textContent = 'Signing in…';
      WHO = { name: n, spin: p };
      cloudCall('load').then(function (r) {
        $('#inGo').disabled = false; $('#inMsg').className = 'bad';
        if (!r || !r.ok) { WHO = null; $('#inMsg').textContent = r && (r.err === 'spin' || r.err === 'gpin') ? 'That nickname and PIN don’t match. Check both with your teacher.' : 'Something went wrong. Try again.'; return; }
        WHO.cls = r.cls; try { localStorage.setItem(LOGIN_KEY, JSON.stringify(WHO)); } catch (e) {}
        if (r.save || r.profile) mergeIn(r.save, r.profile);
        SAVE.name = n;
        persist(); cloudPush(true);
        toast(r.isNew ? 'Welcome aboard, ' + n + '! You’re in ' + (r.cls || 'your class') + '. Your voyage saves for your teacher now.' : 'Welcome back, ' + n + '! Your progress is loaded.');
        close(); after && after();
      }, function () { WHO = null; $('#inGo').disabled = false; $('#inMsg').className = 'bad'; $('#inMsg').textContent = 'Can’t reach the save server. Check the wifi and try again, or play without signing in for now.'; });
    };
    $('#inGo').onclick = go; $('#inPin').onkeydown = function (e) { if (e.key === 'Enter') go(); };
    $('#inSkip').onclick = function () { close(); after && after(); };
    setTimeout(function () { var f = $('#inName') && $('#inName').value ? $('#inPin') : $('#inName'); if (f) f.focus(); }, 50);
  }
  function signOut() { try { localStorage.removeItem(LOGIN_KEY); } catch (e) {} WHO = null; cloudMark(''); }
  function saveCodeBox() {
    return '<p class="muted small">Your save code. Paste it somewhere safe (your process journal or an email to yourself). On another computer, open the sea chart and choose “Load a save code”.</p>' +
      '<div class="code"><input id="scode" readonly value="' + makeSaveCode() + '"><button class="btn ghost" id="scopy">Copy</button></div>';
  }
  function wireSaveCopy() {
    var b = $('#scopy'); if (!b) return;
    b.onclick = function () { var c = $('#scode'); c.select(); (navigator.clipboard ? navigator.clipboard.writeText(c.value) : Promise.reject()).then(null, function () { document.execCommand('copy'); }); b.textContent = 'Copied'; };
  }
  function loadBox() {
    $('#codeHere').innerHTML = '<label class="muted" for="lcode">Paste your save code</label><div class="code"><input id="lcode" name="savecode" type="text" autocomplete="off" spellcheck="false" placeholder="CS1-…"><button class="btn" id="lgo">Load</button></div><p id="lmsg" class="bad" aria-live="polite"></p>';
    $('#lgo').onclick = function () {
      var err = loadSaveCode($('#lcode').value);
      if (err) { $('#lmsg').textContent = err; return; }
      toast('Save loaded. Pick an island to carry on.'); chart();
    };
  }
  function unlocked(i) { return unlockAll || i === 0 || V.islands[i].open || (SAVE.d[V.islands[i - 1].id] || 0) > 0; }   // open: true = a mini island anyone can start (the Pea Garden)
  function hasItem(name) { return SAVE.items.indexOf(name) >= 0; }
  // x.requires: a monster, logbook stop or mission that waits for something made earlier (lesson 3 review first, then lesson 4)
  /* An island you've already cleared stays open on a replay (Dillon, 9 Dec 2026): nothing inside is locked behind
     something you'd have to make again, so you can go straight to the part you want. */
  function isleDone() { return !!island && (SAVE.d[island.id] || 0) > 0; }
  function has(name) { return hasItem(name) || isleDone(); }
  function ready(x) { return !x.requires || has(x.requires); }

  /* ---------- run state ---------- */
  var island = null, idx = 0, game = null, scene = null, ge = null;
  // areas: 'o' = outdoors, 'i' = the dungeon, any other key = a room you walk into (island.rooms)
  function areas() { var a = [['o', island]]; if (island.inside) a.push(['i', island.inside]); if (island.rooms) Object.keys(island.rooms).forEach(function (k) { a.push([k, island.rooms[k]]); }); return a; }
  function areaOf(k) { return k === 'o' ? island : k === 'i' ? island.inside : island.rooms[k]; }
  function here() { return areaOf(st.where); }
  function bossArea() { return island.boss.inside && island.inside ? 'i' : 'o'; }
  function allFog() { var n = 0; areas().forEach(function (a) { n += a[1].fog.filter(function (f) { return !f.bonus; }).length; }); return n; }   // bonus monsters (swim-only places) are optional
  // Progress on an island (elements, missions, stops, doors, glass, reading, beaten monsters) survives running out of hearts.
  function fresh(keep) {
    return {
      hearts: V.hearts || 3, lost: 0, xp: keep ? keep.xp || 0 : 0, left: allFog(), beaten: {}, modal: true, boss: false, finished: false,
      held: null, pendingTalk: null, cool: {}, talked: keep ? keep.talked || {} : {}, readLeft: keep ? keep.readLeft : null, warned: false, timer: null, where: 'o', spawn: null,
      potions: keep ? keep.potions || 0 : 0, fizz: fizzMax(), battle: null,
      glass: keep ? keep.glass || 0 : 0, got: keep ? keep.got || {} : {}, bag: keep ? keep.bag || [] : [], done: keep ? keep.done || {} : {}, met: keep ? keep.met : isleDone(), read: keep ? keep.read : isleDone()
    };
  }
  var st = { modal: true, hearts: 0, xp: 0, glass: 0, left: 0, where: 'o' };
  // sea glass: SAVE.g = banked on cleared islands, st.glass = found on this one, SAVE.sp = spent at the shop (all only grow)
  function glassLeft() { return Math.max(0, (SAVE.g || 0) + (st.glass || 0) - (SAVE.sp || 0)); }
  var LITE = params.get('lite') === '1';
  /* Fizz grows: every monster beaten gives Fizz experience (SAVE.fxp, kept across islands). Each level adds one bar of HP. */
  function fizzLevel() { return lvlOf(SAVE.fxp || 0); }
  function fizzMax() { return statsOf('fizz').hp; }
  function gainXp(id, n) {
    if (id === 'fizz') return fizzGain(n);
    var m = mon(id), before = lvlOf(m.xp); m.xp += n; var now = lvlOf(m.xp);
    if (now > before) {
      var learnt = [], K = knownOf(id);
      movesOf(id, true).forEach(function (x) { if (x.at > before && x.at <= now && !x.known) { if (K.length < MAX_MOVES) { K.push(x.id); learnt.push(x.a.name); } else m.pending.push(x.id); } });
      persist();
      setTimeout(function () { toast('Level up! ' + monName(id) + ' is level ' + now + '.' + (learnt.length ? ' It learned ' + learnt.join(' and ') + '!' : '')); }, 2400);
      return ' ' + monName(id) + ' grew to level ' + now + '!';
    }
    persist();
    return now < MAX_LVL ? ' ' + monName(id) + ': ' + (xpFor(now + 1) - m.xp) + ' XP to level ' + (now + 1) + '.' : '';
  }
  function fizzGain(n) {
    var before = fizzLevel(); SAVE.fxp = (SAVE.fxp || 0) + n;
    var now = fizzLevel();
    if (now > before) {
      persist();
      var m = mon('fizz'), evoNow = m.evo[m.form || 0] != null && now >= m.evo[m.form || 0];
      var learnt = [], K = knownOf('fizz');
      movesOf('fizz', true).forEach(function (x) { if (x.at > before && x.at <= now && !x.known) { if (K.length < MAX_MOVES) { K.push(x.id); learnt.push(x.a.name); } else mon('fizz').pending.push(x.id); } });
      persist();
      setTimeout(function () { toast('Level up! ' + monName('fizz') + ' is level ' + now + ' and grew stronger.' + (learnt.length ? ' It learned ' + learnt.join(' and ') + '!' : '') + ' See its profile in the backpack (B).' + (evoNow ? ' Something is happening to it…' : '')); }, 2400);
      return ' ' + monName('fizz') + ' grew to level ' + now + '!';
    }
    persist();
    return now < MAX_LVL ? ' Fizz: ' + (xpFor(now + 1) - SAVE.fxp) + ' XP to level ' + (now + 1) + '.' : '';
  }
  /* Progress inside an island is saved every few seconds and when the tab closes, so a student who closes the
     tab or reloads carries on where they were (same browser). Cleared islands keep their result code too. */
  function saveRun() {
    if (!island || !st.done || st.finished) return;
    SAVE.run[island.id] = { xp: st.xp, glass: st.glass, got: st.got, bag: st.bag, done: st.done, met: st.met, read: st.read, talked: st.talked, readLeft: st.readLeft, beaten: st.beaten, potions: st.potions, fizz: st.fizz, hp: st.hp || {}, where: st.where };
    persist();
  }
  function resumeRun(run) {
    var s = fresh(run); s.beaten = run.beaten || {}; if (run.fizz != null) s.fizz = run.fizz; s.hp = run.hp || {}; s.left = Math.max(0, allFog() - Object.keys(s.beaten).length); if (run.where && (run.where === 'o' || (run.where === 'i' ? island.inside : (island.rooms || {})[run.where]))) s.where = run.where;   // room checkpoint: carry on in the dungeon or house you were in
    s.resumed = true; return s;
  }
  setInterval(saveRun, 4000);
  window.addEventListener('pagehide', saveRun);
  document.addEventListener('visibilitychange', function () { if (document.hidden) { saveRun(); music(false); } else music(true); });

  /* everything the boss waits for: the reading, every mission and every logbook stop, in both areas */
  function tasks() {
    var t = [];
    if (island.reading) t.push(st.read);
    areas().forEach(function (a) {
      if (areaReading(a[0])) t.push(areaRead(a[0]));
      a[1].missions.forEach(function (m) { t.push(!!st.done['m:' + m.id]); });
      a[1].stops.forEach(function (s) { t.push(!!st.done['s:' + s.id]); });
    });
    return t;
  }
  function tasksDone() { return tasks().filter(Boolean).length; }

  function hud() {
    if (!island) return;
    var nm = here().name; $('#isle').textContent = nm.charAt(0).toUpperCase() + nm.slice(1) + ' · lesson' + (/[–,]/.test(island.lessons) ? 's ' : ' ') + island.lessons;
    $('#hearts').textContent = '♥'.repeat(Math.max(0, st.hearts)) + '♡'.repeat(Math.max(0, (V.hearts || 3) - st.hearts));
    $('#hearts').setAttribute('aria-label', st.hearts + ' hearts');
    $('#xp').textContent = SAVE.x + st.xp;
    $('#glass').textContent = glassLeft();
    $('#fogLeft').textContent = st.left + (st.boss && !st.finished ? ' + boss' : '');
    $('#tasks').textContent = tasksDone() + '/' + tasks().length;
  }

  /* ---------- the Phaser scene: draws whichever area you're in ---------- */
  var Island = {
    key: 'island',
    create: function () {
      scene = this; ge = this.gridEngine;
      var area = here(), MAP = window.MAPS[area.map], W = st.where;
      /* area.size [w, h] grows the map (new space is water, or wall indoors); area.stamp [{ at: [x, y], rows: [...] }]
         paints extra land on top, e.g. an islet you can only swim to. A space in a stamp row leaves the tile alone. */
      if (area.size || area.stamp) {
        var M0 = MAP, rowsN = []; MAP = Object.assign({}, M0); MAP.width = (area.size || [])[0] || M0.width; MAP.height = (area.size || [])[1] || M0.height;
        for (var rr0 = 0; rr0 < MAP.height; rr0++) rowsN.push((M0.rows[rr0] || '').padEnd(MAP.width, M0.indoor ? 'W' : '~').slice(0, MAP.width).split(''));
        (area.stamp || []).forEach(function (sp0) { sp0.rows.forEach(function (line, dy) { var rw = rowsN[sp0.at[1] + dy]; if (rw) line.split('').forEach(function (ch, dx) { if (ch !== ' ' && sp0.at[0] + dx < MAP.width) rw[sp0.at[0] + dx] = ch; }); }); });
        MAP.rows = rowsN.map(function (r) { return r.join(''); });
      }
      MAP = growGrass(MAP, area, W);   // RPG v3: a few tall-grass patches where wild monsters live
      if (area.shuffleFog) {   // RPG v3: the monsters swap places each visit, so their cards aren't found in order
        area._ats = area._ats || area.fog.map(function (f) { return f.at; });
        var mix = shuffle(area._ats); area.fog.forEach(function (f, i) { f.at = mix[i]; });
      }
      st.steps = 0; st.wildCalm = 6;
      st.cool = {};   // character ids (fog0, d1…) are reused in each area, so cooldowns from the last area don't carry over
      var tex = this.textures;
      var theme = params.get('theme') || area.theme || island.theme || 'sea', TH = ART.THEMES[theme] || ART.THEMES.sea;   // island.theme: sea, reef, sky, jungle
      if (!tex.exists('tiles-' + theme)) tex.addCanvas('tiles-' + theme, ART.tileset(theme));
      ['hero', 'pip', 'oldsaw', 'mira', 'tavi', 'kenji', 'fog', 'boss'].concat(ART.CRITTERS).forEach(function (k) {
        if (tex.exists(k)) return;
        var t = tex.addCanvas(k, ART.sheet(k));
        for (var i = 0; i < 12; i++) t.add(i, 0, (i % 3) * T, Math.floor(i / 3) * T, T, T);
      });
      ['beacon', 'forge', 'spring', 'stone', 'mine', 'lock', 'ladder', 'none', 'doorway', 'closet', 'goldchest', 'note', 'grave', 'statue', 'sodium', 'board', 'heal', 'shop', 'research', 'whirlpool', 'mendel', 'hive', 'standa', 'standb', 'standg', 'raygun', 'telescope', 'starchart', 'sealdoor'].forEach(function (k) {
        if (tex.exists('st-' + k)) return;
        var t = tex.addCanvas('st-' + k, ART.station(k)); t.add(0, 0, 0, 0, T, T); t.add(1, 0, T, 0, T, T);
      });
      // stations an island brings with its own art file (art_forensic.js: ART.EXTRA_STATIONS), Forensic Point 16 Dec 2026
      (ART.EXTRA_STATIONS || []).forEach(function (k) { if (tex.exists('st-' + k)) return; var t = tex.addCanvas('st-' + k, ART.station(k)); t.add(0, 0, 0, 0, T, T); t.add(1, 0, T, 0, T, T); });
      if (!tex.exists('loot')) { var lt = tex.addCanvas('loot', ART.loot()); lt.add(0, 0, 0, 0, T, T); lt.add(1, 0, T, 0, T, T); lt.add(2, 0, T * 2, 0, T, T); }

      var data = [];
      for (var r = 0; r < MAP.height; r++) {
        var row = (MAP.rows[r] || '').padEnd(MAP.width, MAP.indoor ? 'W' : '~');
        data.push(row.split('').slice(0, MAP.width).map(function (ch) { return ART.KEYS[ch] != null ? ART.KEYS[ch] : 0; }));
      }
      var map = this.make.tilemap({ data: data, tileWidth: T, tileHeight: T });
      var ts = map.addTilesetImage('tiles-' + theme, 'tiles-' + theme, T, T, 0, 0);
      var layer = map.createLayer(0, ts, 0, 0);
      var swim = canSwim();   // a water crewmate carries you over shallow and deep water (Dillon, 9 Dec 2026)
      layer.forEachTile(function (t) { t.properties = { ge_collide: ART.BLOCK.indexOf(t.index) >= 0 && !(swim && !MAP.indoor && (t.index === 0 || t.index === 1)) }; });
      this.layer = layer; this.indoor = !!MAP.indoor;
      this.mapW = MAP.width * T; this.mapH = MAP.height * T;

      // props: big scenery drawn over the tiles (mountain, huge tree, furniture). Their footprint can't be walked on.
      (MAP.props || []).concat(area.props).forEach(function (pr) {
        var P = ART.PROPS[pr.kind]; if (!P) return;
        if (!tex.exists('prop-' + pr.kind)) tex.addCanvas('prop-' + pr.kind, ART.prop(pr.kind));
        var pimg = scene.add.image(pr.at[0] * T, pr.at[1] * T, 'prop-' + pr.kind).setOrigin(0).setDepth(0);
        /* P.behind = how many top rows of a building you can walk behind (Forensic Point, Dillon 16 Dec 2026). Those
           rows are drawn in front of everyone and fade out while you stand behind them, so you see the grass there. */
        if (P.behind) {
          pimg.setCrop(0, P.behind * T, P.w * T, (P.h - P.behind) * T);
          var top = scene.add.image(pr.at[0] * T, pr.at[1] * T, 'prop-' + pr.kind).setOrigin(0).setDepth(900).setCrop(0, 0, P.w * T, P.behind * T);
          (scene.behind = scene.behind || []).push({ img: top, x0: pr.at[0], x1: pr.at[0] + P.w - 1, y0: pr.at[1], y1: pr.at[1] + P.behind - 1 });
        }
        var cells = P.block === 'all' ? [] : P.block;
        if (P.block === 'all') for (var dy = 0; dy < P.h; dy++) for (var dx = 0; dx < P.w; dx++) cells.push([dx, dy]);
        cells.forEach(function (c) { var t = layer.getTileAt(pr.at[0] + c[0], pr.at[1] + c[1]); if (t) t.properties = { ge_collide: true }; });
      });
      var walkable = function (x, y) { var t = layer.getTileAt(x, y); return !!t && !t.properties.ge_collide; };
      // RPG v3: tall grass (g tiles) gets thick blades drawn over it, so students can see where wild monsters hide
      if (!MAP.indoor) {
        if (!tex.exists('tallgrass')) {
          var tg = document.createElement('canvas'); tg.width = tg.height = T; var tx0 = tg.getContext('2d');
          [[3, '#2f7d43'], [9, '#3a9150'], [15, '#2f7d43'], [21, '#3a9150'], [27, '#2f7d43'], [6, '#4aa862'], [18, '#4aa862'], [24, '#4aa862'], [12, '#4aa862']].forEach(function (bl, n) {
            var x0 = bl[0], base = n < 5 ? 31 : 20, h = n < 5 ? 15 : 13;
            tx0.fillStyle = bl[1]; tx0.beginPath(); tx0.moveTo(x0 - 3, base); tx0.quadraticCurveTo(x0 - 1, base - h * 0.6, x0 + 1, base - h); tx0.quadraticCurveTo(x0 + 2, base - h * 0.5, x0 + 3, base); tx0.closePath(); tx0.fill();
          });
          tex.addCanvas('tallgrass', tg);
        }
        var under = {}; (MAP.props || []).concat(area.props).forEach(function (pr) { var P = ART.PROPS[pr.kind]; if (P) for (var dy = 0; dy < P.h; dy++) for (var dx = 0; dx < P.w; dx++) under[(pr.at[0] + dx) + ',' + (pr.at[1] + dy)] = 1; });
        layer.forEachTile(function (t) { if (t.index === 22 && !under[t.x + ',' + t.y]) scene.add.image(t.x * T, t.y * T, 'tallgrass').setOrigin(0).setDepth(0.4); });
      }

      // loot lies on the ground, under everyone's feet
      var loot = this.loot = {};
      function drop(key, at, frame, label) {
        if (st.got[key]) return;
        var s = scene.add.sprite(at[0] * T + 16, at[1] * T + 16, 'loot', frame).setDepth(1);
        var bits = [s];
        if (label) bits.push(scene.add.text(at[0] * T + 16, at[1] * T + 16, label, { fontFamily: 'Rounded', fontSize: '11px', fontStyle: '800', color: '#1a1630' }).setOrigin(0.5).setResolution(3).setDepth(2));
        if (!calm) scene.tweens.add({ targets: bits, y: '-=3', duration: 700 + Math.random() * 300, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        loot[key] = { at: at, bits: bits };
      }
      /* Dillon, 16 Dec 2026: no more loose sea glass or ♥ potion orbs on the ground. Glass now comes from battles
         (wild and lesson monsters), chests and research tasks; potions from the Tide Mart. island.pickups: true
         (or V.pickups) brings them back for one island or course. */
      if (island.pickups || V.pickups) {
        area.glass.forEach(function (g, i) { drop(W + ':g' + i, g, 0); });
        area.potions.forEach(function (h, i) { drop(W + ':h' + i, h, 2); });
      }
      area.pieces.forEach(function (p, i) { if (p.at) drop(W + ':p' + i, p.at, 1, p.label); });   // pieces with no place are carried by a monster (fog drops)

      // characters: you, the crew, stations, stones, doors, fog
      var chars = [], sprites = {};
      this.ents = [];
      function add(id, sheet, at, facing, speed, still) {
        var s = scene.add.sprite(0, 0, sheet, still ? 0 : 1);
        sprites[id] = s; scene.ents.push(id);
        var c = { id: id, sprite: s, startPosition: { x: at[0], y: at[1] }, facingDirection: facing || 'down', speed: speed || 4 };
        if (!still) c.walkingAnimationMapping = ART.mapping;
        chars.push(c);
      }
      add('hero', 'hero', st.spawn || area.start, st.spawn ? 'down' : 'up', 4);
      area.people.forEach(function (p, i) { add('npc' + i, p.crew, p.at, p.facing, 2); });
      // the friendly monster: waits at area.pal until you say hi, then follows you everywhere (SAVE.pal)
      var palAt = null;
      var taken = {}; [].concat(area.people, area.missions, area.stops, area.doors, area.fog, area.things).forEach(function (e) { taken[e.at] = 1; });
      if (SAVE.pal) { var h0 = st.spawn || area.start; [[0, -1], [1, 0], [-1, 0], [0, 1], [1, -1], [-1, -1]].some(function (d) { var q = [h0[0] + d[0], h0[1] + d[1]]; if (walkable(q[0], q[1]) && !taken[q]) { palAt = [h0[0] + d[0], h0[1] + d[1]]; return true; } return false; }); }
      else if (area.pal) palAt = area.pal;
      /* glow under doorways and entrances (Dillon, 9 Dec 2026; narrowed to doorways only on 11 Dec 2026) */
      if (!tex.exists('glow')) {
        var gc = document.createElement('canvas'); gc.width = gc.height = 96; var gx = gc.getContext('2d'), gr = gx.createRadialGradient(48, 48, 4, 48, 48, 46);
        gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); gx.fillStyle = gr; gx.fillRect(0, 0, 96, 96); tex.addCanvas('glow', gc);
      }
      scene.glows = [];
      function glow(at, col) {
        var g = scene.add.image(at[0] * T + 16, at[1] * T + 18, 'glow').setTint(col).setBlendMode(Phaser.BlendModes.ADD).setDepth(0.5).setAlpha(0.7);
        if (!calm) scene.tweens.add({ targets: g, alpha: 0.25, scale: 0.8, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
        scene.glows.push(g); return g;
      }
      area.doors.forEach(function (d) { if (!(d.item && st.done['d:' + d.id])) glow(d.at, 0x5ff2e0); });
      // Dillon, 11 Dec 2026: only doorways shine. Stations, logbook stops and things no longer glow.
      area.missions.forEach(function (m, i) { add('m' + i, 'st-' + (m.station || 'forge'), m.at, 'down', 1, true); });
      area.stops.forEach(function (s, i) { if (ready(s)) add('s' + i, 'st-stone', s.at, 'down', 1, true); });
      area.things.forEach(function (t, i) { add('t' + i, 'st-' + t.look, t.at, 'down', 1, true); });
      area.doors.forEach(function (d, i) { if (d.item && st.done['d:' + d.id]) return; add('d' + i, 'st-' + (d.look || (d.exit ? 'ladder' : d.item ? 'lock' : 'mine')), d.at, 'down', 1, true); });
      area.fog.forEach(function (f, i) { if (!st.beaten[W + i] && ready(f)) add('fog' + i, f.kind || 'fog', f.at, 'down', 1.5); });
      area.challenges.forEach(function (c, i) { if (SAVE.pal && !owned(c.sp) && ready(c)) add('ch' + i, c.kind || kindOf(c.sp), c.at, 'down', 1, true); });
      /* ⚕ Tide Station near where you land (Dillon, 9 Dec 2026): the clinic heals the whole crew for free, the stall
         sells crewmates you missed and spark potions for sea glass. Placed on its own next to the start, on two
         tiles that never cut off any part of the island; area.station: [x, y] puts it somewhere else, false hides it. */
      /* 16 Dec 2026 (Dillon: "the levels all need the basics like the heal centers, the marts"): the station now also
         stands inside the main building and in every room with monsters in it, and outdoors it gets a third tile,
         the 🔎 research board (research tasks done outside the game). area.station: true forces one into a room. */
      scene.stationAt = null; scene.boardAt = null;
      var fights = area.fog.length || area.challenges.length || (island.boss && W === bossArea());
      if (SAVE.pal && area.station !== false && (W === 'o' || W === 'i' || area.station || fights)) {
        var blk = {}; [].concat(area.missions, area.stops, area.doors, area.things, area.challenges).forEach(function (e) { blk[e.at] = 1; });
        var free = {}; [].concat(area.people, area.fog).forEach(function (e) { free[e.at] = 1; });
        [].concat(area.glass, area.potions).forEach(function (g) { free[g] = 1; }); area.pieces.forEach(function (pc) { if (pc.at) free[pc.at] = 1; });
        if (palAt) free[palAt] = 1; if (island.boss && island.boss.at) free[island.boss.at] = 1;
        var start0 = area.start, N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        var reach = function (extra) {
          var seen = {}, q = [start0], n = 0; seen[start0] = 1;
          while (q.length) { var c0 = q.shift(); n++; N4.forEach(function (d) { var t2 = [c0[0] + d[0], c0[1] + d[1]]; if (!seen[t2] && walkable(t2[0], t2[1]) && !blk[t2] && !extra[t2]) { seen[t2] = 1; q.push(t2); } }); }
          return { n: n, seen: seen };
        };
        var base = reach({});
        // a row of tiles on open ground (not the end of a pier or a corridor) that never cuts off any part of the area
        var okRow = function (cells, lax) {
          var mine = {}; cells.forEach(function (c) { mine[c] = 1; });
          for (var i = 0; i < cells.length; i++) { var c = cells[i]; if (!base.seen[c] || blk[c] || free[c]) return false; }
          var a = cells[0], b = cells[cells.length - 1], around = [[a[0] - 1, a[1]], [b[0] + 1, b[1]]];
          cells.forEach(function (c) { around.push([c[0], c[1] - 1], [c[0], c[1] + 1]); });
          var open = around.filter(function (q) { return walkable(q[0], q[1]) && !blk[q] && !mine[q]; }).length;
          if (!lax && open < around.length - 1) return false;   // lax: a corridor is fine indoors, as long as nothing is cut off
          return reach(mine).n === base.n - cells.length;
        };
        var findRow = function (len, maxD, lax) {   // walk outwards from the start; take the first good row at least 2 steps away
          var dist = {}, q2 = [start0]; dist[start0] = 0;
          while (q2.length) {
            var c1 = q2.shift();
            if (dist[c1] >= 2 && dist[c1] <= maxD) { var row = []; for (var k = 0; k < len; k++) row.push([c1[0] + k, c1[1]]); if (okRow(row, lax)) return row; }
            N4.forEach(function (d) { var t3 = [c1[0] + d[0], c1[1] + d[1]]; if (dist[t3] == null && base.seen[t3]) { dist[t3] = dist[c1] + 1; q2.push(t3); } });
          }
          return null;
        };
        var wantBoard = W === 'o' && hasResearch();
        if (area.station && area.station.length) { if (walkable(area.station[0], area.station[1])) scene.stationAt = [area.station, [area.station[0] + 1, area.station[1]]]; }
        else {
          var row3 = wantBoard ? findRow(3, 9) : null;
          if (row3) { scene.stationAt = [row3[0], row3[1]]; scene.boardAt = row3[2]; }
          else scene.stationAt = findRow(2, 9) || findRow(2, 16) || (W !== 'o' ? findRow(2, 16, true) : null);
        }
        if (scene.stationAt) { add('cure', 'st-heal', scene.stationAt[0], 'down', 1, true); add('kshop', 'st-shop', scene.stationAt[1], 'down', 1, true); }
        if (wantBoard && !scene.boardAt && scene.stationAt) { scene.stationAt.forEach(function (c) { blk[c] = 1; }); base = reach({}); var r1 = findRow(1, 16); if (r1) scene.boardAt = r1[0]; }
        if (scene.boardAt) add('rboard', 'st-research', scene.boardAt, 'down', 1, true);
      }
      if (palAt) {   // the companion walks through you, so it never traps you in a corridor
        var pk = SAVE.pal ? kindOf(fighter()) : 'fizz'; if (!tex.exists(pk)) { var pt = tex.addCanvas(pk, ART.sheet(pk)); for (var pi = 0; pi < 12; pi++) pt.add(pi, 0, (pi % 3) * T, Math.floor(pi / 3) * T, T, T); }
        var ps = scene.add.sprite(0, 0, pk, 1); sprites.pal = ps;   // the lead crewmate follows you (RPG v3)
        chars.push({ id: 'pal', sprite: ps, startPosition: { x: palAt[0], y: palAt[1] }, facingDirection: 'down', speed: 4.5, walkingAnimationMapping: ART.mapping, collides: { collidesWithTiles: !swim, collisionGroups: ['pal'] } });
      }
      ge.create(map, { characters: chars, numberOfDirections: 4, characterCollisionStrategy: 'BLOCK_ONE_TILE_AHEAD' });
      this.sprites = sprites;
      if (palAt && SAVE.pal) ge.follow('pal', 'hero', 0, true);
      else if (palAt && !calm) scene.tweens.add({ targets: sprites.pal, y: '-=3', duration: 400, yoyo: true, repeat: -1 });
      area.missions.forEach(function (m, i) { sprites['m' + i].setFrame(st.done['m:' + m.id] ? 1 : 0); });
      area.stops.forEach(function (s, i) { if (sprites['s' + i]) sprites['s' + i].setFrame(st.done['s:' + s.id] ? 1 : 0); });
      area.things.forEach(function (t, i) { sprites['t' + i].setFrame(st.done['t:' + t.id] ? 1 : 0); });
      area.doors.forEach(function (d, i) { if (sprites['d' + i]) sprites['d' + i].setFrame((d.code && (st.done['d:' + d.id] || noCode)) || (d.needs && d.look === 'sealdoor' && has(d.needs)) ? 1 : 0); });
      area.fog.forEach(function (f, i) { if (ge.hasCharacter('fog' + i) && !f.still) ge.moveRandomly('fog' + i, calm ? 2600 : 1400, 2); });   // still: stays put (the mermaid in the water)
      if (!calm) area.fog.forEach(function (f, i) { if (sprites['fog' + i]) scene.tweens.add({ targets: sprites['fog' + i], alpha: 0.75, duration: 900, yoyo: true, repeat: -1 }); });
      ge.positionChangeFinished().subscribe(function (e) { if (e.charId === 'hero') { pickup(e.enterTile.x, e.enterTile.y); wildStep(e.enterTile.x, e.enterTile.y); } });
      scene.hats = {}; dressUp(scene);
      // riding: while you're on water the water crewmate shows under you and the follower hides
      scene.surf = null;
      area.doors.forEach(function (d, i) { if (d.look === 'whirlpool' && sprites['d' + i] && !calm) scene.tweens.add({ targets: sprites['d' + i], angle: 360, duration: 2200, repeat: -1 }); });
      if (st.boss && !st.finished && bossArea() === W) addBoss(false);

      // quest markers: a gold ! over anyone or anything that still has something for you
      this.marks = [];
      var mark = function (id, sym, test) {
        var t = scene.add.text(0, 0, sym, { fontFamily: 'Rounded', fontSize: '18px', fontStyle: '900', color: '#ffc845', stroke: '#1a1630', strokeThickness: 4 }).setOrigin(0.5, 1).setResolution(3).setDepth(1003);
        scene.marks.push({ id: id, t: t, test: test });
      };
      area.people.forEach(function (p, i) {
        if (p.briefing && W !== 'o' && area.reading) mark('npc' + i, '!', function () { return !areaRead(W); });
        else if (p.briefing) mark('npc' + i, '!', function () { return !st.met; });
        else mark('npc' + i, p.quest ? '!' : '?', function () { return !st.talked[W + i]; });
      });
      // markers only over characters and objectives (people, Fizz, ✊ crewmates, monsters, puzzle stations, logbook stops): Dillon, 11 Dec 2026
      area.missions.forEach(function (m, i) { mark('m' + i, '!', function () { return !st.done['m:' + m.id]; }); });
      area.stops.forEach(function (s, i) { mark('s' + i, '✎', function () { return !st.done['s:' + s.id]; }); });
      if (palAt && !SAVE.pal) mark('pal', '♥', function () { return !SAVE.pal; });
      area.challenges.forEach(function (c, i) { if (!sprites['ch' + i]) return; mark('ch' + i, '✊', function () { return !owned(c.sp); }); if (!calm) scene.tweens.add({ targets: sprites['ch' + i], y: '-=4', duration: 500, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' }); });
      area.fog.forEach(function (f, i) { if (f.drops) mark('fog' + i, '◆', function () { return holds(f).some(function (p) { return st.bag.indexOf(p.id) < 0; }); }); });

      // day and night drift by on their own outdoors (looks only: nothing changes in the game)
      this.night = MAP.indoor || LITE ? null : this.add.rectangle(0, 0, this.mapW, this.mapH, 0x0b1a3a, 0).setOrigin(0).setDepth(999);
      // the fog itself: thick at the start, thinner with every creature beaten, gone when the island is clear
      var fogA = st.finished ? 0 : 0.1 + 0.22 * (st.left / Math.max(1, allFog()));
      this.fog = this.add.rectangle(0, 0, this.mapW, this.mapH, MAP.indoor ? 0x6a6390 : TH.fog || 0xa8a3c7, fogA).setOrigin(0).setDepth(1000);
      if (area.wash) this.add.rectangle(0, 0, this.mapW, this.mapH, area.wash[0], area.wash[1]).setOrigin(0).setDepth(998);   // area.wash: [0xrrggbb, alpha] for one room
      else if (TH.wash && !MAP.indoor) this.add.rectangle(0, 0, this.mapW, this.mapH, TH.wash[0], TH.wash[1]).setOrigin(0).setDepth(998);   // the theme's colour wash (underwater blue, jungle green…)
      this.wisps = [];
      this.lite = LITE;
      if (!calm && !LITE && !st.finished) for (var k = 0; k < 7; k++) {
        var w = this.add.ellipse(Math.random() * this.mapW, Math.random() * this.mapH, 220 + Math.random() * 160, 70 + Math.random() * 40, 0xd8d4ee, 0.18).setDepth(1001);
        this.wisps.push(w);
        this.tweens.add({ targets: w, x: w.x + 160 + Math.random() * 120, duration: 9000 + Math.random() * 6000, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
      }

      var cam = this.cameras.main;
      if (MAP.indoor) cam.setBackgroundColor('#1a1630'); else cam.setBackgroundColor(TH.bg);
      fitZoom();
      this.scale.on('resize', fitZoom);
      if (!calm) cam.fadeIn(350);

      this.keys = this.input.keyboard.addKeys({ up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT', w: 'W', a: 'A', s: 'S', d: 'D' }, false);   // false = don't swallow these keys, so students can type W A S D and arrows in answer boxes
      this.input.keyboard.on('keydown', function (e) {
        if (st.modal) return;
        if (e.key === ' ' || e.key === 'Enter' || e.key === 'e' || e.key === 'E') { e.preventDefault && e.preventDefault(); interact(); }
      });

      // tap / click to walk there (Grid Engine finds the path)
      var down = null;
      this.input.on('pointerdown', function (p) { down = { x: p.x, y: p.y }; });
      this.input.on('pointerup', function (p) {
        if (!down || st.modal || Math.abs(p.x - down.x) + Math.abs(p.y - down.y) > 12) return;
        var tx = Math.floor(p.worldX / T), ty = Math.floor(p.worldY / T);
        st.pendingTalk = whoAt(tx, ty);
        var goal = { x: tx, y: ty };
        if (st.pendingTalk) {   // walk to the free side of that person or thing that's nearest to you
          var h = ge.getPosition('hero');
          if (Math.abs(h.x - tx) + Math.abs(h.y - ty) === 1) { faceTo(st.pendingTalk); st.pendingTalk = null; interact(); return; }
          var sides = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(function (d) { return { x: tx + d[0], y: ty + d[1] }; })
            .filter(function (q) { return !ge.isBlocked(q); })
            .sort(function (a, b) { return (Math.abs(a.x - h.x) + Math.abs(a.y - h.y)) - (Math.abs(b.x - h.x) + Math.abs(b.y - h.y)); });
          if (sides[0]) goal = sides[0];
        }
        ge.moveTo('hero', goal, { noPathFoundStrategy: 'CLOSEST' });
      });
      ge.movementStopped().subscribe(function (ev) { if (ev.charId === 'hero' && st.pendingTalk) { var id = st.pendingTalk; st.pendingTalk = null; if (adjacent(id)) { faceTo(id); interact(); } } });

      st.modal = false; st.spawn = null;
      hud();
      if (W !== 'o') { say((W === 'i' ? 'You climb down into ' : 'You step into ') + area.name + '.'); if (area.enterLine && !st.talked['enter:' + W]) { st.talked['enter:' + W] = true; talk(area.enterCrew || 'pip', [area.enterLine], null); } }
      else { var b = island.people.filter(function (p) { return p.briefing; })[0]; say('You land at ' + island.name + '.' + (b && !st.met ? ' Talk to ' + crewName(b.crew) + ' first.' : '')); }
      if (st.resumed) { st.resumed = false; toast('Welcome back! Your progress on ' + island.name + ' was saved.'); }
      music(true);
      checkBoss(true);
    },
    update: function () {
      if (this.marks) {
        var bobY = calm ? 0 : Math.sin(Date.now() / 260) * 2;
        this.marks.forEach(function (m) {
          var s = scene.sprites[m.id], on = !!s && s.active && m.test();
          m.t.setVisible(on);
          if (on) m.t.setPosition(s.x + 16, s.y - 1 + bobY);
        });
      }
      // slow laptop: if the game runs under ~35 frames a second for a while, drop the drifting fog wisps and day/night
      if (!this.lite && this.game.loop.actualFps < 35 && this.time.now > 4000) { this.slow = (this.slow || 0) + 1; if (this.slow > 120) { this.lite = LITE = true; this.wisps.forEach(function (w) { w.destroy(); }); this.wisps = []; if (this.night) { this.night.destroy(); this.night = null; } } } else if (!this.lite) this.slow = 0;
      radar(this); hatsFollow(this);
      if (this.behind && ge && ge.hasCharacter('hero')) {   // fade a building's top while you walk behind it
        var hb = ge.getPosition('hero');
        this.behind.forEach(function (b) { var inn = hb.x >= b.x0 && hb.x <= b.x1 && hb.y >= b.y0 && hb.y <= b.y1, a = b.img.alpha, to = inn ? 0.25 : 1; if (Math.abs(a - to) > 0.01) b.img.setAlpha(calm ? to : a + (to - a) * 0.2); });
      }
      if (!this.surf && !this.indoor && ge && canSwim()) { var sw = swimmer(), tx2 = this.textures; if (!tx2.exists(kindOf(sw))) { var tt = tx2.addCanvas(kindOf(sw), ART.sheet(kindOf(sw))); for (var q9 = 0; q9 < 12; q9++) tt.add(q9, 0, (q9 % 3) * T, Math.floor(q9 / 3) * T, T, T); } this.surf = this.add.sprite(0, 0, kindOf(sw), 1).setVisible(false); }
      // the water crewmate is drawn in front of your legs while you're on water: you're riding it
      if (this.surf && ge && ge.hasCharacter('hero')) {
        var hs = ge.getSprite('hero'), hp0 = ge.getPosition('hero'), tl = this.layer.getTileAt(hp0.x, hp0.y), wet = !!tl && (tl.index === 0 || tl.index === 1);
        this.surf.setVisible(wet); if (wet) { this.surf.setPosition(hs.x + 16, hs.y + 22 + (calm ? 0 : Math.sin(Date.now() / 200) * 1.5)).setDepth(hs.depth + 0.00001); this.surf.setFrame(ge.getFacingDirection('hero') === 'left' ? 4 : ge.getFacingDirection('hero') === 'up' ? 10 : ge.getFacingDirection('hero') === 'right' ? 7 : 1); hs.setY(hs.y); }
        if (this.sprites.pal) this.sprites.pal.setAlpha(wet ? 0 : 1);
        if (wet && !st.toldSwim) { st.toldSwim = true; toast(monName(swimmer()) + ' carries you across the water!'); }
      }
      if (this.night && !calm) { var t = (Date.now() / 1000 % 300) / 300; this.night.fillAlpha = 0.34 * (1 - Math.cos(t * Math.PI * 2)) / 2; }
      if (!ge || st.modal || st.finished) return;
      var k = this.keys, dir = st.held ||
        (k.left.isDown || k.a.isDown ? 'left' : k.right.isDown || k.d.isDown ? 'right' : k.up.isDown || k.w.isDown ? 'up' : k.down.isDown || k.s.isDown ? 'down' : null);
      if (dir) { st.pendingTalk = null; ge.move('hero', dir); }
      // a fog creature next to you starts a battle
      var hp = ge.getPosition('hero'), area = here();
      for (var i = 0; i < area.fog.length; i++) {
        var id = 'fog' + i;
        if (!ge.hasCharacter(id) || (st.cool[id] && st.cool[id] > Date.now()) || (island.reading && !st.read) || !areaRead()) continue;
        if (needFizz()) { var q0 = ge.getPosition(id); if (Math.abs(q0.x - hp.x) + Math.abs(q0.y - hp.y) === 1) noFizzYet(); continue; }
        var p = ge.getPosition(id);
        if (Math.abs(p.x - hp.x) + Math.abs(p.y - hp.y) === 1 && !ge.isMoving('hero')) { battle(id, area.fog[i], false); return; }
      }
      if (st.boss && !needFizz() && ge.hasCharacter('boss') && adjacent('boss') && !ge.isMoving('hero') && !(st.cool.boss > Date.now())) battle('boss', island.boss, true);
    }
  };

  var radarAt = 0;
  function radar(sc) {
    var box = $('#radar'); if (!box) { box = document.createElement('div'); box.id = 'radar'; box.setAttribute('aria-hidden', 'true'); $('#game').appendChild(box); }
    if (Date.now() - radarAt < 120) return; radarAt = Date.now();
    var targets = [];
    if (ge && !st.modal && !st.finished && sc.marks) {
      sc.marks.forEach(function (m) { var s = scene.sprites[m.id]; if (s && s.active && m.test()) targets.push([s.x, s.y, 'q']); });
      if (!island.reading || st.read) {
        here().fog.forEach(function (f, i) { if (ge.hasCharacter('fog' + i) && scene.sprites['fog' + i]) targets.push([scene.sprites['fog' + i].x, scene.sprites['fog' + i].y, 'm']); });
        if (st.boss && ge.hasCharacter('boss') && scene.sprites.boss) targets.push([scene.sprites.boss.x, scene.sprites.boss.y, 'b']);
      }
    }
    var cam = sc.cameras.main, v = cam.worldView, z = cam.zoom, w = sc.scale.width, h = sc.scale.height, cx = w / 2, cy = h / 2, pad = 34, html = '';
    targets.forEach(function (t) {
      var x = (t[0] - v.x) * z, y = (t[1] - v.y) * z;
      if (x > 0 && x < w && y > 0 && y < h) return;   // on screen already: its own marker shows
      var dx = x - cx, dy = y - cy, k = Math.min((cx - pad) / Math.abs(dx || 1e-6), (cy - pad) / Math.abs(dy || 1e-6));
      var ax = cx + dx * k, ay = cy + dy * k, ang = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      html += '<span class="rd rd-' + t[2] + '" style="left:' + ax.toFixed(0) + 'px;top:' + ay.toFixed(0) + 'px;transform:translate(-50%,-50%) rotate(' + ang.toFixed(0) + 'deg)">▲</span>';
    });
    if (box.innerHTML !== html) box.innerHTML = html;
  }
  function fitZoom() {
    var cam = scene.cameras.main, w = scene.scale.width, h = scene.scale.height;
    var z = Math.max(1, Math.min(3, Math.floor(Math.min(w / (13 * T), h / (9 * T)))));
    cam.setZoom(z);
    // a small room fits on screen: hold it in the middle instead of pinning it to the top left
    if (scene.mapW * z <= w && scene.mapH * z <= h) { cam.stopFollow(); cam.removeBounds(); cam.centerOn(scene.mapW / 2, scene.mapH / 2); }
    else { cam.setBounds(0, 0, scene.mapW, scene.mapH); cam.startFollow(scene.sprites.hero, true, calm ? 1 : 0.3, calm ? 1 : 0.3); }
  }
  function whoAt(x, y) {
    var ids = scene.ents.concat(['boss', 'pal']);
    for (var i = 0; i < ids.length; i++) { if (ids[i] === 'hero' || !ge.hasCharacter(ids[i]) || st.cool[ids[i]] === Infinity) continue; var p = ge.getPosition(ids[i]); if (p.x === x && p.y === y) return ids[i]; }
    return null;
  }
  function adjacent(id) { if (!ge.hasCharacter(id)) return false; var a = ge.getPosition('hero'), b = ge.getPosition(id); return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) === 1; }
  function faceTo(id) {
    var a = ge.getPosition('hero'), b = ge.getPosition(id);
    ge.turnTowards('hero', b.x > a.x ? 'right' : b.x < a.x ? 'left' : b.y > a.y ? 'down' : 'up');
    if (id.indexOf('npc') === 0) ge.turnTowards(id, b.x > a.x ? 'left' : b.x < a.x ? 'right' : b.y > a.y ? 'up' : 'down');
  }

  function interact() {
    if (st.modal || st.finished) return;
    var f = ge.getFacingPosition('hero'), id = whoAt(f.x, f.y), area = here();
    if (!id) return;
    if (id.indexOf('npc') === 0) {
      faceTo(id); var p = area.people[+id.slice(3)];
      st.talked[st.where + id.slice(3)] = true;
      if (p.briefing && areaReading()) talk(p.crew, p.lines, function () { hud(); if (!areaRead()) roomReading(); else questLog(); });
      else talk(p.crew, p.lines, p.briefing ? function () { st.met = true; hud(); if (island.reading && !st.read) reading(); else questLog(); } : null);
    }
    else if (id === 'pal') befriend();
    else if (id === 'boss') battle('boss', island.boss, true);
    else if (id === 'cure') healCrew();
    else if (id === 'kshop') crewShop();
    else if (id === 'rboard') researchBoard();
    else if (/^ch\d+$/.test(id)) { var C = area.challenges[+id.slice(2)]; if (!needsReading(C)) battle(id, Object.assign({}, C, { challenge: true, tier: C.tier || 3 }), false); }
    else if (id.indexOf('fog') === 0) { if (!needsReading(area.fog[+id.slice(3)])) battle(id, area.fog[+id.slice(3)], false); }
    else if (id[0] === 'm') mission(+id.slice(1));
    else if (id[0] === 's') logStop(+id.slice(1));
    else if (id[0] === 'd') door(+id.slice(1));
    else if (id[0] === 't') thing(+id.slice(1));
  }

  /* ---------- the friendly monster ---------- */
  function needFizz() { return !!island.pal && !SAVE.pal; }
  function noFizzYet() {
    if (st.fizzNag && st.fizzNag > Date.now()) return;
    st.fizzNag = Date.now() + 6000;
    toast('Too dangerous alone! Find Fizz first: follow the ♥.');
  }
  function befriend() {
    if (SAVE.pal) { sfx('pop'); return toast('Fizz bounces happily and sparks a little.'); }
    talk('pip', ['It’s a fizz! A little spark creature. They’re drawn to reactive metals.', 'Fizzes only follow people who pass their challenge. Go on, try it!'], palQuiz);
  }
  function palQuiz() {
    var Q = island.palQ || { q: 'Fizz wants a snack: the most reactive metal you can find. Which one do you offer?', c: ['sodium', 'iron', 'copper', 'gold'], a: 0, hint: 'Think group 1. One outer electron, easy to lose.' };
    var pic = '<img class="foe-pic hop" alt="" src="' + ART.portrait('fizz') + '">';
    open('<div class="foe">' + pic + '<div><span class="tag">Fizz’s challenge</span><h2>Fizz</h2></div></div><p class="q-text">' + esc(Q.q) + '</p>' + choicesHtml(Q.c) +
      '<div id="nudge"></div><div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
    $('#ok').onclick = close;
    $$('.choice').forEach(function (b) {
      b.onclick = function () {
        if (+b.dataset.k !== Q.a) { b.classList.add('wrong'); b.disabled = true; $('#nudge').innerHTML = '<p class="muted">Fizz shakes its head. ' + esc(Q.hint) + '</p>'; return; }
        b.classList.add('right'); $$('.choice').forEach(function (x) { x.disabled = true; }); sfx('win');
        setTimeout(function () {
          open('<div class="foe">' + pic + '<div><span class="tag">New crewmate</span><h2>Fizz joined you!</h2></div></div>' +
            '<p class="q-text">“Bzzt! I knew you were so awesome! ⚡ I’m coming with you, every island, all the way.”</p>' +
            '<div class="row"><button class="btn" id="ok" data-close>Let’s go</button></div>');
          $('#ok').onclick = function () {
            close(); SAVE.pal = true; persist();
            scene.tweens.killTweensOf(scene.sprites.pal);
            ge.follow('pal', 'hero', 0, true);
            if (!calm) scene.tweens.add({ targets: scene.sprites.pal, y: '-=10', duration: 160, yoyo: true, repeat: 2 });
          };
        }, calm ? 300 : 700);
      };
    });
  }

  /* ---------- things that talk or do something: statues, graves, chests, notes, the alkali metal closet ----------
     blast: metals that react with water (carry one AND the water flask: boom). fearsWater: a character who explodes near water.
     chest: opens once and gives sea glass. Everything else just says its lines. */
  function thing(n) {
    var t = here().things[n], key = 't:' + t.id, who = { name: t.name, pic: ART.stationPic(t.look) };
    var water = st.bag.indexOf(t.water || 'H2O') >= 0;
    if (st.done[key]) return talk(who, t.doneLines || t.lines);
    if (t.blast) {
      var metal = t.blast.filter(function (id) { return st.bag.indexOf(id) >= 0; })[0];
      if (!water || !metal) return talk(who, t.lines.concat(t.hint ? [t.hint] : []));
      return talk(who, t.boomLines, function () { kaboom(n, t, true); });
    }
    if (t.fearsWater && water) return talk(who, t.waterLines, function () { kaboom(n, t, false); });
    if (t.chest) return talk(who, t.lines, function () { st.done[key] = true; scene.sprites['t' + n].setFrame(1); st.glass += t.glass || 0; hud(); sfx('pop'); if (t.opened) talk(who, t.opened); });
    talk(who, t.lines);
  }
  function kaboom(n, t, reward) {
    st.done['t:' + t.id] = true; sfx('boom');
    var cam = scene.cameras.main;
    if (!calm) { cam.shake(600, 0.025); cam.flash(350, 255, 214, 140); }
    scene.sprites['t' + n].setFrame(1);
    if (reward) { st.glass += t.glass || 0; st.xp += 5; hud(); }
    setTimeout(function () { talk({ name: t.name, pic: ART.stationPic(t.look) }, t.afterLines || ['BOOM.']); if (reward) sfx('win'); }, calm ? 200 : 700);
  }

  /* ---------- pickups ---------- */
  function findPiece(id) { return findPieceAny(id); }
  function findPieceAny(id) { var out = null; areas().forEach(function (a) { a[1].pieces.forEach(function (p) { if (p.id === id) out = p; }); }); return out || { id: id, label: id, name: id }; }
  function pickup(x, y) {
    Object.keys(scene.loot).forEach(function (key) {
      var l = scene.loot[key];
      if (st.got[key] || l.at[0] !== x || l.at[1] !== y) return;
      st.got[key] = true;
      if (calm) l.bits.forEach(function (b) { b.destroy(); });
      else scene.tweens.add({ targets: l.bits, y: '-=18', alpha: 0, duration: 350, onComplete: function () { l.bits.forEach(function (b) { b.destroy(); }); } });
      sfx('pop');
      if (key.split(':')[1][0] === 'g') { st.glass++; say('Sea glass. You have ' + glassLeft() + '.'); }
      else if (key.split(':')[1][0] === 'h') { st.potions++; toast('Found a spark potion! Open your backpack (B) to use it. It heals ' + (SAVE.pal ? 'Fizz' : 'a heart') + '.'); }
      else {
        var p = here().pieces[+key.split(':')[1].slice(1)];
        if (st.bag.indexOf(p.id) < 0) st.bag.push(p.id);
        toast('Found: ' + p.name + ' (' + (p.charge != null ? ion(p) : p.label) + ')' + (p.charge != null ? '. Added to your element pouch.' : p.tool ? '. ' + (p.use || 'It might come in handy.') : ''));
      }
      hud();
    });
  }

  /* ---------- dialogue ---------- */
  function talk(crew, lines, then) {
    st.modal = true; ge && ge.stopMovement('hero');
    var i = 0, box = $('#talk');
    var nm = typeof crew === 'object' ? crew.name : crewName(crew);   // crew = a crewmate's key, or { name, pic } for things that talk
    $('#talkFace').innerHTML = typeof crew === 'object' ? '<img class="thing-pic" alt="" src="' + crew.pic + '">' : CREW.portrait(crew, 'neutral', '../../art/');
    $('#talkName').textContent = nm;
    function show() { $('#talkText').textContent = lines[i]; say(nm + ': ' + lines[i]); }
    box.hidden = false; show(); box.focus();
    $('#talkNext').onclick = function () {
      i++;
      if (i < lines.length) return show();
      box.hidden = true; st.modal = !$('#panel').hidden;
      if (then) then();
    };
  }

  /* ---------- panels ---------- */
  function open(html) {
    if (st.timer) { clearInterval(st.timer); st.timer = null; }
    st.modal = true; ge && ge.stopMovement('hero');
    $('#sheet').innerHTML = html; $('#panel').hidden = false; $('#sheet').scrollTop = 0;
    // focus the panel, not its first button: the Space or Enter that opened it would otherwise "click" that button on key-up
    $('#sheet').focus();
  }
  function close() {
    if (st.timer) { clearInterval(st.timer); st.timer = null; }
    if (st.battle) { st.battle = null; music(true); }
    $('#panel').hidden = true; st.modal = !island || !scene || !$('#talk').hidden; scene && scene.input.keyboard.resetKeys();
  }
  function nudge(who, text) { return '<div class="nudge">' + face(who, 'worried') + '<p><b>' + esc(crewName(who)) + ':</b> ' + esc(text) + '</p></div>'; }
  function loseHeart(el, who, hint) {
    if (el) { el.classList.remove('is-wrong'); void el.offsetWidth; el.classList.add('is-wrong'); }
    st.hearts--; st.lost++; hud();
    if ($('#nudge')) $('#nudge').innerHTML = nudge(who || 'pip', hint);
    say('Not quite. You lose a heart. ' + crewName(who) + ' says: ' + hint);
    if (st.hearts <= 0) { setTimeout(lastChance, calm ? 900 : 1400); return true; }
    return false;
  }
  function choicesHtml(c) { return '<div class="choices">' + shuffle(c.map(function (x, i) { return i; })).map(function (k) { return '<button class="choice" data-k="' + k + '">' + esc(c[k]) + '</button>'; }).join('') + '</div>'; }
  /* Accuracy (Dillon, 8 Dec 2026): every answer click is counted, right or wrong, by island and topic.
     topic = the question's own topic if it has one, otherwise the room it was asked in (in the Gut Tower each floor
     is a topic: the mouth, the stomach…), otherwise the island. Wrong answers are also counted per question (by a
     short hash of its text) so the teacher page can list the most-missed questions. All of it rides in the result code. */
  // a question's home: the room whose monster (or mission) asks it, so a question borrowed into another fight still counts for its own topic
  function homeOf(q) {
    var home = null;
    areas().forEach(function (a) {
      var name = a[0] === 'o' ? island.name : a[1].name || island.name;
      a[1].fog.forEach(function (f) { if (f === q || (f.more || []).indexOf(q) >= 0) home = home || name; });
      a[1].missions.forEach(function (m) { if (m.then === q) home = home || name; });
    });
    if (!home && island.boss && (island.boss === q || (island.boss.more || []).indexOf(q) >= 0)) home = island.boss.inside && island.inside ? island.inside.name : island.name;
    return home;
  }
  function topicOf(q) { return q.topic || homeOf(q) || (st.where && st.where !== 'o' && areaOf(st.where) && areaOf(st.where).name) || island.name; }
  function tally(q, right, k) {
    if (!island || !q || !q.q) return;
    if (q.wild) { PROF.wq[hash('w|' + q.q).slice(0, 6)] = 1; logAnswer({ topic: q.topic || 'Wild monsters', q: q.q, pick: k != null && q.c ? String(q.c[k]) : '', ok: !!right }); persist(); return; }
    logAnswer({ topic: topicOf(q), q: q.q, pick: k != null && q.c ? String(q.c[k]) : (q.pick || ''), ok: !!right });
    SAVE.acc = SAVE.acc || {}; var A = SAVE.acc[island.id] = SAVE.acc[island.id] || {}, t = topicOf(q);
    var c = A[t] = A[t] || [0, 0]; c[right ? 0 : 1]++;
    if (!right) { SAVE.qm = SAVE.qm || {}; var k = hash('q|' + q.q).slice(0, 6); SAVE.qm[k] = (SAVE.qm[k] || 0) + 1; }
    persist();
  }
  function accuracy(id) {
    var r = 0, w = 0; Object.keys(SAVE.acc || {}).forEach(function (i) { if (id && i !== id) return; for (var t in SAVE.acc[i]) { r += SAVE.acc[i][t][0]; w += SAVE.acc[i][t][1]; } });
    return { r: r, w: w, pct: r + w ? Math.round(100 * r / (r + w)) : null };
  }
  function wireChoices(item, who, onRight) {
    $$('.choice').forEach(function (b) {
      b.onclick = function () {
        tally(item, +b.dataset.k === item.a, +b.dataset.k);
        if (+b.dataset.k === item.a) {
          b.classList.add('right'); $$('.choice').forEach(function (x) { x.disabled = true; });
          onRight();
        } else { b.classList.add('wrong'); b.disabled = true; loseHeart(b, item.crew || who || 'pip', item.hint); }
      };
    });
  }

  /* A room or the dungeon can have its own reading too (area.reading, Glowstone Isle, 14 Dec 2026): the second half
     of a two-lesson island. Its briefing crewmate (briefing: true in that area's people) hands it over; nothing in that
     area with questions opens until it's read. Done = st.done['r:' + area key]; its countdown = st.done['rl:' + key]. */
  function areaReading(k) { k = k || st.where; var a = k !== 'o' && areaOf(k); return a && a.reading ? a.reading : null; }
  function areaRead(k) { k = k || st.where; return !areaReading(k) || !!st.done['r:' + k] || isleDone(); }
  function roomReading(fromLog) {
    var k = st.where, R = areaReading(k); if (!R) return;
    var done = areaRead(k), left = done ? 0 : (st.done['rl:' + k] != null ? st.done['rl:' + k] : quick ? 3 : (R.minSeconds || 30));
    open('<span class="tag">Reading · ' + esc(here().name) + '</span><h2>' + esc(R.title) + '</h2>' +
      '<div class="reading">' + R.paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (R.tables || []).map(tableHtml).join('') + '</div>' +
      (R.source ? '<p class="muted small">' + esc(R.source) + '</p>' : '') +
      '<p id="timer" class="muted" aria-live="polite"></p>' +
      '<div class="row"><button class="btn" id="readDone" disabled>' + (done ? (fromLog ? 'Back to quest log' : 'Close') : 'I’ve read it') + '</button></div>');
    function tick() {
      $('#timer').textContent = left > 0 ? 'Read carefully. Everything in here asks about this. You can close it in ' + mmss(left) + '.' : 'You can open this again any time with R or from the quest log (Q).';
      $('#readDone').disabled = left > 0;
      if (left <= 0) $('#readDone').setAttribute('data-close', '');
    }
    tick();
    if (left > 0) st.timer = setInterval(function () { left--; st.done['rl:' + k] = left; tick(); if (left <= 0) { clearInterval(st.timer); st.timer = null; } }, 1000);
    $('#readDone').onclick = function () {
      var first = !done; st.done['r:' + k] = true; close();
      if (first) { st.xp += 5; saveRun(); toast('Reading done. +5 renown. Now everything in ' + here().name + ' makes sense.'); }
      hud(); checkBoss();
      if (fromLog && !first) questLog();
    };
  }

  /* ---------- the reading: can't be closed for the first 30 seconds; reopen it any time ---------- */
  function reading(fromLog) {
    if (areaReading() && (st.read || !island.reading)) return roomReading(fromLog);
    var R = island.reading; if (!R) return;
    // the countdown carries on where it stopped if you close the page some other way and come back
    if (st.readLeft == null) st.readLeft = quick ? 3 : (R.minSeconds || 30);
    var left = st.read ? 0 : st.readLeft;
    open('<span class="tag">Reading · ' + esc(island.name) + '</span><h2>' + esc(R.title) + '</h2>' +
      '<div class="reading">' + R.paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + (R.tables || []).map(tableHtml).join('') + '</div>' +
      (R.source ? '<p class="muted small">' + esc(R.source) + '</p>' : '') +
      nameField() + '<p id="timer" class="muted" aria-live="polite"></p>' +
      '<div class="row"><button class="btn" id="readDone" disabled>' + (st.read ? (fromLog ? 'Back to quest log' : 'Close') : 'I’ve read it') + '</button></div>');
    function tick() {
      $('#timer').textContent = left > 0 ? 'Read carefully. The fog creatures ask about this. You can close it in ' + mmss(left) + '.' : 'You can open this again any time from the quest log (Q).';
      var noName = $('#who') && $('#who').value.trim().length < 2;   // the class nickname is asked once, here, so every answer is credited
      $('#readDone').disabled = left > 0 || noName;
      if (left <= 0 && !noName) $('#readDone').setAttribute('data-close', '');
    }
    tick();
    if ($('#who')) $('#who').oninput = tick;
    if (left > 0) st.timer = setInterval(function () { left--; st.readLeft = left; tick(); if (left <= 0) { clearInterval(st.timer); st.timer = null; } }, 1000);
    $('#readDone').onclick = function () {
      if ($('#who')) { SAVE.name = $('#who').value.trim().slice(0, 40); persist(); }
      var first = !st.read; st.read = true; close();
      if (first) { st.xp += 5; toast('Reading done. +5 renown. Check your quest log (Q).'); }
      hud(); checkBoss();
      if (fromLog && !first) questLog();
    };
  }

  /* quest log = what's left to do + the logbook page */
  function quests() {
    var q = [], b = island.people.filter(function (p) { return p.briefing; })[0];
    if (b) q.push([st.met, 'Talk to ' + crewName(b.crew)]);
    if (island.reading) q.push([st.read, 'Read: ' + island.reading.title + (st.read ? ' (press R to read it again)' : b ? ' (' + crewName(b.crew) + ' gives it to you)' : '')]);
    areas().forEach(function (a) {
      var tag = a[0] !== 'o' ? ' (in ' + a[1].name + ')' : '';
      if (areaReading(a[0])) q.push([areaRead(a[0]), 'Read: ' + a[1].reading.title + tag]);
      a[1].fog.forEach(function (f, i) { if (f.drops && !f.bonus) { var p = findPiece(f.drops); q.push([st.bag.indexOf(f.drops) >= 0, 'Defeat the ' + f.name + tag + ': it carries the ' + p.name]); } });
      a[1].missions.forEach(function (m) { q.push([st.done['m:' + m.id], 'Mission: ' + m.title + tag]); });
      a[1].stops.forEach(function (s) { q.push([st.done['s:' + s.id], s.title + tag]); });
      a[1].doors.forEach(function (d) { if (d.code) q.push([st.done['d:' + d.id] || noCode, 'Get the code from your teacher to open ' + d.name]); });
    });
    q.push([st.left === 0, 'Clear the fog creatures (' + st.left + ' left)']);
    q.push([st.finished, 'Beat the boss. It appears when everything above is done' + (bossArea() === 'i' ? ', deep in ' + island.inside.name : '')]);
    researchTasks().forEach(function (t) { q.push([resDone(t), 'Research (extra, outside the game): ' + t.title + '. Find the 🔎 board at the Tide Station.']); });
    return q;
  }
  function questLog() {
    if (!island) return chart();
    open('<span class="tag">Quest log · lessons ' + esc(island.lessons) + '</span><h2>' + esc(island.name) + '</h2>' +
      '<ul class="quests">' + quests().map(function (q) { return '<li class="' + (q[0] ? 'done' : '') + '">' + esc(q[1]) + '</li>'; }).join('') + '</ul>' +
      '<h3>Logbook</h3><p>' + esc(island.brief) + '</p>' +
      '<div class="chips">' + island.words.map(function (w) { return '<span class="chip">' + esc(w) + '</span>'; }).join('') + '</div>' +
      '<p class="muted">Look in: ' + esc(island.pages) + '</p>' +
      '<div class="row"><button class="btn" id="ok" data-close>Got it</button>' + ((island.reading && st.read) || (areaReading() && areaRead()) ? '<button class="btn ghost" id="toRead">📄 Reading</button>' : '') +
      (hasResearch() ? '<button class="btn ghost" id="toRes">🔎 Research</button>' : '') + '<button class="btn ghost" id="toBag">🎒 Backpack</button><button class="btn ghost" id="toChart">🗺 Sea chart</button><button class="btn ghost" id="myCode">My result code</button><button class="btn ghost" id="mySave">💾 Save code</button></div><div id="codeHere"></div>');
    $('#ok').onclick = close; $('#toBag').onclick = bag; $('#toChart').onclick = chart;
    if ($('#toRes')) $('#toRes').onclick = researchBoard;
    $('#mySave').onclick = function () { $('#codeHere').innerHTML = saveCodeBox(); wireSaveCopy(); };
    $('#myCode').onclick = function () { $('#codeHere').innerHTML = '<p class="muted small">This code holds your answers so far. Hand it in even if you haven’t finished.</p>' + codeBox(); wireCopy(); };
    if ($('#toRead')) $('#toRead').onclick = function () { reading(true); };
  }

  /* a creature's profile page: type, level, stats as bars, strengths and weaknesses, and its evolution line */
  function profile(id) {
    var m = mon(id), S = SPECIES[m.sp] || SPECIES.fizz, T = statsOf(id), L = T.lvl, next = L < MAX_LVL ? xpFor(L + 1) : null;
    var bar = next ? Math.round(100 * (m.xp - xpFor(L)) / (next - xpFor(L))) : 100;
    var rank = STATS.slice().sort(function (a, b) { return S.grow[b] / S.base[b] - S.grow[a] / S.base[a] || S.grow[b] - S.grow[a]; });
    var top = STATS.slice().sort(function (a, b) { return (S.grow[b] * 10 + S.base[b]) / (k(b)) - (S.grow[a] * 10 + S.base[a]) / (k(a)); });
    function k(x) { return x === 'hp' ? 3 : 1; }   // health numbers run bigger, so compare it fairly
    var strong = top.slice(0, 2).map(function (x) { return STAT_INFO[x][0]; }), weak = STATS_INFO_LOW(top);
    function STATS_INFO_LOW(t) { return STAT_INFO[t[t.length - 1]][0]; }
    var max = { hp: 90, str: 30, def: 30, spd: 40, eva: 25 };
    var evo = S.forms.map(function (f, i) { return i === 0 ? '<b' + (m.form === 0 ? ' class="now"' : '') + '>' + esc(f) + '</b>' : '<span>→</span><b' + (m.form === i ? ' class="now"' : '') + '>' + (m.form >= i ? esc(f) : '???') + '</b>'; }).join(' ');
    var nextEvo = m.evo[m.form || 0];
    return '<div class="monpro"><h3>' + lookPic(id, 'mini') + ' ' + esc(monName(id)) + (m.nick ? ' <small>the ' + esc(formName(id)) + '</small>' : '') + ' <small>Lv ' + L + ' · ' + esc(S.type) + ' style</small> ' + elemTag(S.elem) + '</h3><p class="muted small">' + esc(S.blurb) + '</p>' +
      '<p class="muted small">' + (next ? (next - m.xp) + ' XP to level ' + (L + 1) : 'Top level') + '</p>' +
      '<div class="xpbar" role="img" aria-label="' + bar + '% of the way to the next level"><span style="width:' + bar + '%"></span></div>' +
      '<table class="stats">' + STATS.map(function (x) { var w = Math.min(100, Math.round(100 * T[x] / max[x])); return '<tr><th scope="row">' + STAT_INFO[x][0] + '</th><td class="mono">' + T[x] + (x === 'eva' ? '%' : '') + '</td><td><div class="sbar"><span style="width:' + w + '%"></span></div></td></tr>'; }).join('') + '</table>' +
      '<p><b>Strong in</b> ' + strong.join(' and ') + ' · <b>Weak in</b> ' + weak + '</p>' +
      '<p><b>Attacks</b></p><ul class="atklist">' + movesOf(id, true).map(function (x) {
        return '<li class="' + (x.known ? '' : 'locked') + '"><span aria-hidden="true">' + (x.known ? KIND_ICON[x.a.kind] : x.open ? '–' : '🔒') + '</span> <b>' + esc(x.a.name) + '</b> <small class="melem" style="--ec:' + ELEM[x.a.elem].c + '">' + ELEM[x.a.elem].i + ' ' + ELEM[x.a.elem].n + '</small> ' + (x.known ? '<span class="muted small">' + esc(x.a.blurb) + '</span>' : x.open ? '<span class="muted small">not in its 4 attacks</span>' : '<span class="muted small">unlocks at level ' + x.at + '</span>') + '</li>';
      }).join('') + '</ul><p class="muted small">It can know 4 attacks at a time. When it learns a 5th, you choose one to forget.</p>' +
      '<p class="evo">' + evo + '</p>' +
      (nextEvo != null ? '<p class="muted small">' + (L >= nextEvo ? 'Ready to evolve!' : 'Evolves somewhere between level ' + (m.form === 0 ? '8 and 12' : m.form === 1 ? '18 and 24' : '38 and 42') + '. Battling makes it stronger.') + '</p>' : '<p class="muted small">Fully evolved.</p>') +
      '<p class="muted small">Its level and stats travel with you to every island. They grow by themselves each level.</p></div>';
  }
  function bag() {
    var els = st.bag ? st.bag.map(function (id) { var p = findPiece(id); return '<span class="chip piece-chip">' + esc(p.charge != null ? ion(p) : p.label) + ' · ' + esc(p.name) + '</span>'; }).join('') : '';
    open('<span class="tag">Backpack</span><h2>What you’re carrying</h2>' +
      '<p><b>Sea glass:</b> ' + glassLeft() + ' ◆</p>' +
      '<p><b>Spark potions:</b> ' + (st.potions || 0) + (SAVE.pal ? ' · <b>' + esc(monName(fighter())) + '</b> ' + hpBar(hpOf(fighter()), statsOf(fighter()).hp, 'pal') : ' · <b>Hearts</b> ' + st.hearts + ' of ' + (V.hearts || 3)) + '</p>' +
      (st.potions ? '<p><button class="btn small" id="drink">♥ Use a spark potion</button></p>' : '') +
      '<p><b>Elements and pieces found here:</b></p><div class="chips">' + (els || '<span class="muted">Nothing yet. Look for glowing orbs.</span>') + '</div>' +
      '<p><b>Things you’ve made</b> (they stay in your backpack across islands):</p><div class="chips">' + (SAVE.items.length ? SAVE.items.map(function (i) { return '<span class="chip made">' + esc(i) + '</span>'; }).join('') : '<span class="muted">Nothing yet. The forge and missions make things.</span>') + '</div>' +
      '<p><b>Items</b> <span class="muted small">(they travel with you to every island)</span></p><div class="chips">' + (Object.keys(PROF.inv).filter(function (k) { return ITEMS[k] && PROF.inv[k]; }).map(function (k) { var I = ITEMS[k]; return '<span class="chip item-chip" title="' + esc(I.blurb) + '">' + esc(itemName(k)) + ' ×' + PROF.inv[k] + (I.kind === 'use' && k !== 'smoke' ? ' <button class="btn small ghost useinv" data-it="' + k + '">Use</button>' : '') + '</span>'; }).join('') || '<span class="muted">No items yet. Monsters sometimes drop them, and the Tide Mart sells them.</span>') + '</div>' +
      (SAVE.pal ? '<p class="row"><button class="btn small ghost" id="studioBtn">🎨 Design studio</button> <span class="muted small">Wild monsters beaten: ' + Object.keys(PROF.dex).length + ' of ' + Object.keys(WILDDEX()).length + ' kinds</span></p>' : '') +
      (SAVE.pal ? crewIds().map(function (c) {
        var h = heldOf(c), give = Object.keys(PROF.inv).filter(function (k) { return ITEMS[k] && ITEMS[k].kind === 'held' && PROF.inv[k]; });
        return '<div class="crewcard' + (c === fighter() ? ' on' : '') + '">' + profile(c) +
          '<p class="helditem"><b>Holding:</b> ' + (h ? esc(itemName(h)) + ' <span class="muted small">' + esc(ITEMS[h].blurb) + '</span> <button class="btn small ghost takeheld" data-c="' + c + '">Take it back</button>' : '<span class="muted">nothing</span>') + '</p>' +
          (give.length ? '<p class="helditem"><label>Give ' + esc(monName(c)) + ' an item: <select class="giveheld" data-c="' + c + '"><option value="">Choose…</option>' + give.map(function (k) { return '<option value="' + k + '">' + esc(itemName(k)) + ' (×' + PROF.inv[k] + ')</option>'; }).join('') + '</select></label></p>' : '') +
          '<p><button class="btn small ghost renamecrew" data-c="' + c + '">✎ Name ' + esc(monName(c)) + '</button></p>' + (crewIds().length > 1 ? (c === fighter() ? '<p class="good small">Leading: follows you and fights first · ' + hpOf(c) + ' of ' + statsOf(c).hp + ' HP</p>' : '<button class="btn small usecrew" data-c="' + c + '">Lead with ' + esc(monName(c)) + '</button>') : '') + '</div>';
      }).join('') : '') +
      '<div class="row"><button class="btn" id="ok" data-close>Close</button></div>');
    $$('.useinv').forEach(function (b) { b.onclick = function () { var r = useItem(b.dataset.it, false); bag(); toast(r || 'Not needed right now.'); }; });
    $$('.takeheld').forEach(function (b) { b.onclick = function () { giveItem(b.dataset.c, null); bag(); }; });
    $$('.giveheld').forEach(function (sel) { sel.onchange = function () { if (!sel.value) return; giveItem(sel.dataset.c, sel.value); toast(monName(sel.dataset.c) + ' is holding ' + ITEMS[sel.value].n + '.'); bag(); }; });
    if ($('#studioBtn')) $('#studioBtn').onclick = function () { studio('hero', bag); };
    $('#ok').onclick = close;
    $$('.usecrew').forEach(function (b) { b.onclick = function () { setLead(b.dataset.c); toast(monName(b.dataset.c) + ' leads now: it follows you and fights first.'); bag(); }; });
    $$('.renamecrew').forEach(function (b) { b.onclick = function () { nameIt(b.dataset.c, bag); }; });
    if ($('#drink')) $('#drink').onclick = function () { var m = drink(); bag(); toast(m); };
  }

  /* ---------- sea chart ---------- */
  function chart() {
    var all = V.islands.every(function (i) { return SAVE.d[i.id]; });
    open('<span class="tag">' + esc(V.course) + '</span><h2>Sea chart</h2><p class="muted">' + esc(V.world) + '</p>' +
      '<div class="isles">' + V.islands.map(function (i, n) {
        var s = SAVE.d[i.id] || 0, isOpen = unlocked(n), stars = '';
        for (var k = 0; k < 3; k++) stars += '<span class="star' + (k < s ? ' on' : '') + '">★</span>';
        return '<button class="isle-card" data-n="' + n + '"' + (isOpen ? '' : ' disabled') + '><span class="num">' + (n + 1) + '</span><span class="nm"><b>' + esc(i.name) + '</b><small>Lessons ' + esc(i.lessons) + (i.inside ? ' · dungeon: ' + esc(i.inside.name) : '') + '</small></span>' +
          '<span class="st" aria-label="' + s + ' of 3 stars">' + (isOpen ? stars : '🔒 Clear island ' + n + ' first') + '</span></button>';
      }).join('') + '</div>' +
      (function () { var t = V.islands.map(function (i, n) { var s = SAVE.d[i.id] || 0; return s > 0 && s < 3 ? '<button class="btn small trialbtn" data-n="' + n + '">⭐ Star Trial: ' + esc(i.name) + ' (' + s + '★)</button>' : ''; }).join(''); return t ? '<p class="muted small">Win missing stars back: 4 of 5 right first try, starting with the questions you missed.</p><div class="row">' + t + '</div>' : ''; })() +
      '<p>Renown <b class="mono">' + SAVE.x + '</b> · Sea glass <b class="mono">' + glassLeft() + '</b> ◆ · Made <b class="mono">' + SAVE.items.length + '</b></p>' +
      (all ? '<p class="good">Every island cleared. Copy your result code for your teacher.</p>' : '') +
      '<div class="row">' + (island ? '<button class="btn" id="ok" data-close>Back to ' + esc(island.name) + '</button>' : '') +
      '<button class="btn ghost" id="myCode">My result code</button><button class="btn ghost" id="mySave">💾 Save code</button><button class="btn ghost" id="myLoad">Load a save code</button>' + (CLOUD ? (WHO ? '<button class="btn ghost" id="signOut">☁ ' + esc(WHO.name) + ': sign out</button>' : '<button class="btn ghost" id="signIn">☁ Sign in to save online</button>') : '') + (V.playtest ? '<button class="btn ghost" id="tell2">💬 Tell us</button>' : '') + '</div><div id="codeHere"></div>');
    $$('.isle-card').forEach(function (b) { b.onclick = function () { go(+b.dataset.n); }; });
    $$('.trialbtn').forEach(function (b) { b.onclick = function () { starTrial(+b.dataset.n, chart); }; });
    if ($('#ok')) $('#ok').onclick = close;
    $('#myCode').onclick = function () { $('#codeHere').innerHTML = codeBox(); wireCopy(); };
    $('#mySave').onclick = function () { $('#codeHere').innerHTML = saveCodeBox(); wireSaveCopy(); };
    $('#myLoad').onclick = loadBox;
    if ($('#signIn')) $('#signIn').onclick = function () { signIn(chart); };
    if ($('#signOut')) $('#signOut').onclick = function () { cloudPush(true); signOut(); toast('Signed out. This browser still has your game; sign in again on any laptop to carry on.'); chart(); };
    if ($('#tell2')) $('#tell2').onclick = feedback;
  }

  function go(n) {
    idx = n; island = V.islands[n];
    var run = SAVE.run[island.id];
    st = run ? resumeRun(run) : fresh(); $('#panel').hidden = true;
    if (!game) start(); else scene.scene.restart();
  }
  /* move between the island and its dungeon */
  function travel(to) {
    var from = st.where;
    st.where = to;
    // arrive next to the door that leads back where you came from (island and dungeon, island and house, room to room by stairs)
    var d = (areaOf(to).doors || []).filter(function (x) { return x.enter === from || (x.enter === true && from === 'i'); })[0];
    st.spawn = d ? (d.out || [d.at[0], d.at[1] + 1]) : (to === 'o' && areaOf(from).exitAt) || null;   // room.exitAt: where you land outside when a room's exit isn't next to a door
    st.modal = true; $('#panel').hidden = true;
    if (calm) scene.scene.restart(); else { scene.cameras.main.fadeOut(300); scene.time.delayedCall(320, function () { scene.scene.restart(); }); }
    say(to === 'o' ? 'Back outside.' : areaOf(to).name ? 'Into ' + areaOf(to).name + '.' : 'Going in.');
    return from;
  }

  /* ---------- doors: the teacher-code gate, the way in and out, and lock doors that take a thing you made ---------- */
  /* what's still to do in one area (reading, its monsters, missions and stops): door.after waits for this to be empty */
  function areaLeft(k) {
    var a = areaOf(k), out = [], fog = a.fog.filter(function (f, i) { return !st.beaten[k + i] && ready(f); }).length;
    var ms = a.missions.filter(function (m) { return !st.done['m:' + m.id] && !(m.requires && !has(m.requires)); }).length, ss = a.stops.filter(function (x) { return !st.done['s:' + x.id] && ready(x); }).length;
    if (island.reading && !st.read) out.push('the reading');
    if (!areaRead(k)) out.push('the reading in here');
    if (fog) out.push(fog + ' monster' + (fog > 1 ? 's' : ''));
    if (ms) out.push(ms + ' mission' + (ms > 1 ? 's' : ''));
    if (ss) out.push(ss + ' logbook stop' + (ss > 1 ? 's' : ''));
    return out;
  }
  function door(n) {
    var d = here().doors[n];
    if (d.after && !isleDone()) { var left = areaLeft(st.where); if (left.length) return talk(d.crew || 'pip', [d.locked || ('This way stays shut until everything here is done.'), 'Still to do here: ' + left.join(', ') + '.']); }
    if (d.swim && !canSwim()) return talk(d.crew || 'pip', d.swimLines || ['A whirlpool! It goes all the way down.', 'Only a water crewmate could dive in there. Look for one on the beach, or at the Tide Station shop.']);
    if (d.needs && !has(d.needs)) return talk(d.crew || 'pip', d.needsLines || ['Not this way yet. We need the ' + d.needs + ' first.']);
    if (d.exit) return travel('o');
    if (d.code && !st.done['d:' + d.id] && !noCode) return codeGate(n, d);
    if (d.item && !st.done['d:' + d.id]) {
      if (!has(d.item)) return talk(d.crew || 'pip', d.locked || ['This door has a slot shaped for ' + d.item + '. We don’t have that yet.']);
      st.done['d:' + d.id] = true;
      var s = scene.sprites['d' + n];
      s.setFrame(1);
      var gone = function () { if (ge.hasCharacter('d' + n)) ge.removeCharacter('d' + n); s.destroy(); };
      if (calm) gone(); else scene.tweens.add({ targets: s, alpha: 0, duration: 500, delay: 300, onComplete: gone });
      st.xp += 5; hud();
      return toast(d.opened || ('You fit the ' + d.item + '. The door grinds open.'));
    }
    if (d.enter) return travel(d.enter === true ? 'i' : d.enter);
  }
  function codeGate(n, d) {
    open('<span class="tag">Teacher code</span><h2>' + esc(d.name) + ' is locked</h2><p>' + esc(d.prompt || 'Your teacher will give you the code when the class is ready to go on.') + '</p>' +
      '<label for="gateIn"><b>Code</b></label><div class="code"><input id="gateIn" name="gatepass" type="text" autocomplete="off" spellcheck="false" autocapitalize="characters" maxlength="20"><button class="btn" id="gateGo">Open</button></div>' +
      '<p id="gateMsg" class="muted" aria-live="polite"></p><div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
    $('#gateIn').focus();
    $('#ok').onclick = close;
    var tryIt = function () {
      var v = $('#gateIn').value.trim().toUpperCase();
      if (hash('gate|' + v) === d.code) {
        st.done['d:' + d.id] = true; scene.sprites['d' + n].setFrame(1); close(); hud();
        toast('The gate swings open. Walk into ' + d.name + ' when you’re ready.');
      } else { $('#gateMsg').textContent = v ? 'That’s not it. Check with your teacher.' : 'Type the code first.'; $('#gateIn').select(); }
    };
    $('#gateGo').onclick = tryIt;
    $('#gateIn').onkeydown = function (e) { if (e.key === 'Enter') tryIt(); };
  }

  /* ---------- fog battles ---------- */
  /* ---------- monster battles ----------
     heartFight() is the battle before you meet Fizz: a right answer knocks one bar off the monster (foe.hp, default 2,
     boss 3) and a wrong answer costs a heart. With Fizz, fight() runs the stat battle further down.
     The first question is the monster's own; later turns borrow other questions from this island (and island.quiz).
     Spark potions, found on the map, heal Fizz (or a heart) from the backpack or mid-battle. */
  function hpBar(v, max) {
    var f = Math.max(0, v) / max;
    return '<span class="hp' + (f <= 0.34 ? ' low' : f <= 0.67 ? ' mid' : '') + '"><span class="bar"><i style="width:' + Math.round(f * 100) + '%"></i></span><b>' + Math.max(0, v) + '/' + max + '</b></span>';
  }
  function drink() {
    if (!st.potions) return 'No spark potions. Buy them at the Tide Mart ◆.';
    var F = fighter(), mx = statsOf(F).hp;
    if (SAVE.pal && hpOf(F) < mx) { var heal = Math.max(1, Math.round(mx * 0.3)); setHp(F, Math.min(mx, hpOf(F) + heal)); st.potions--; sfx('heal'); hud(); return monName(F) + ' drinks the spark potion: +' + heal + ' health.'; }
    if (st.hearts < (V.hearts || 3)) { st.hearts++; st.potions--; sfx('heal'); hud(); return 'You drink the spark potion. One heart back.'; }
    return 'Everyone is at full health. Keep it for later.';
  }
  /* A monster with its own question list (foe.more) only ever asks about its own topic: q first, then more, in order.
     Older islands without foe.more still borrow other monsters' questions. foe.tier (1 easy, 2 tougher, 3 toughest)
     sets HP (tier + 1, boss 5) and experience (10 per tier, boss 30). */
  function battlePool(foe) {
    if (foe.more) return foe.more.slice();
    var pool = [];
    areas().forEach(function (a) { a[1].fog.forEach(function (f) { if (f !== foe && f.q) pool.push(f); }); });
    return shuffle(pool.concat(island.quiz || []));
  }
  function foeHp(foe, isBoss) { return foe.hp || (isBoss ? (foe.more ? 5 : 3) : (foe.tier || 1) + 1); }
  function foeXp(foe, isBoss) { return isBoss ? 30 : 10 * (foe.tier || 1); }
  /* crewmate XP from a win: higher-level monster = more XP. Scaled by (monster level / your level) squared, so a
     monster at 70% of your level gives about half, one at your level the full amount, a stronger one up to double. */
  function battleXp(foeLvl, myLvl, isBoss) { var r = Math.max(0.2, Math.min(2, Math.pow(foeLvl / Math.max(1, myLvl), 2))); return Math.max(1, Math.round((6 + 3 * foeLvl) * r * (isBoss ? 1.5 : 1))); }
  function holds(foe) { return [].concat(foe.drops || []).map(findPiece); }
  function foeIntro(foe, isBoss) {
    var lines = (foe.intro || (foe.story ? [foe.story] : [])).slice();
    var h = holds(foe).filter(function (p) { return st.bag.indexOf(p.id) < 0; });
    if (h.length) lines.push('I’m holding ' + h.map(function (p) { return p.name; }).join(' and ') + '. Beat me if you want ' + (h.length > 1 ? 'them' : 'it') + '!');
    var t = foe.tier || 1;
    var nq = foe.more ? 1 + foe.more.length : foeHp(foe, isBoss);
    if (!isBoss && foe.more) lines.push((t >= 3 ? 'I’m one of the toughest down here. ' : t === 2 ? 'I’m tougher than I look. ' : '') + 'I have ' + nq + ' question' + (nq > 1 ? 's' : '') + ' for you. Get them right to beat me.');
    return lines;
  }
  function foePicSrc(foe, isBoss) { return isBoss || !foe.kind || foe.kind === 'fog' ? null : ART.portrait(foe.kind); }   // a challenge crewmate carries its kind too
  function battle(id, foe, isBoss) {
    if (st.modal) return;
    if (foe.wild) ge.stopMovement('hero'); else { ge.stopMovement(id); ge.stopMovement('hero'); faceTo(id); }
    var key = isBoss ? 'boss' : foe.wild ? 'w:' + foe.id : st.where + id.slice(3);
    st.introd = st.introd || {};
    var lines = foeIntro(foe, isBoss);
    if (lines.length && !st.introd[key]) {
      st.introd[key] = true;
      var src = foePicSrc(foe, isBoss);
      return talk({ name: foe.name, pic: src || 'data:image/svg+xml,' + encodeURIComponent(ART.fogSvg(isBoss).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')) }, lines, function () { fight(id, foe, isBoss); });
    }
    fight(id, foe, isBoss);
  }
  /* ---------- stat battles (stage 2, Dillon 8 Dec 2026) ----------
     With a crewmate: pick one of its four attacks, then answer. Right = the attack lands. Wrong = the attack misses
     (a wrong answer never costs health by itself). Then the monster swings back, unless your crewmate dodges
     (evasion %). Faster than the monster: a chance to strike twice. Monster health is set so a battle still takes
     about the same number of right answers as before (foeHp), whatever your level. If your crewmate is knocked
     out you lose a heart and it gets back up with half its health. Without a crewmate the old heart battle runs. */

  /* ---------- battle effects (Dillon, 8 Dec 2026) ----------
     Light DOM particles over the arena, moved with the Web Animations API: no canvas, no images, cheap on old laptops.
     Each attack kind has its own look: power = lunge + explosion, speed = streaks, magic = beam, charge = rings in.
     The monster lunges and slashes back; misses fly past; dodges leave an afterimage; knock-outs fall over;
     beaten monsters flash white and burst; level-ups rise in gold. ?calm=1 switches all of it off. */
  var FX = (function () {
    function arena() { return $('.arena'); }
    function layer() { var a = arena(); if (!a) return null; var l = a.querySelector('.fx'); if (!l) { l = document.createElement('div'); l.className = 'fx'; a.appendChild(l); } return l; }
    function spr(who) { return $(who === 'me' ? '#meSide img, #meSide > span' : '#foeSide img, #foeSide > svg'); }
    function at(who) { var a = arena(), s = spr(who); if (!a || !s) return null; var A = a.getBoundingClientRect(), r = s.getBoundingClientRect(); return { x: r.left - A.left + r.width / 2, y: r.top - A.top + r.height / 2 }; }
    function dot(cls, p, css) { var l = layer(); if (!l) return null; var d = document.createElement('i'); d.className = 'p ' + cls; d.style.left = p.x + 'px'; d.style.top = p.y + 'px'; if (css) for (var k in css) d.style[k] = css[k]; l.appendChild(d); return d; }
    function go(el, frames, ms, delay) { if (!el) return; var a = el.animate(frames, { duration: ms, delay: delay || 0, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }); a.onfinish = function () { if (el.classList.contains('p')) el.remove(); }; return a; }
    function burst(p, color, n, dist, size) {
      for (var i = 0; i < n; i++) {
        var ang = Math.random() * Math.PI * 2, r = (dist || 50) * (0.5 + Math.random() * 0.7), s = (size || 8) * (0.6 + Math.random() * 0.8);
        var d = dot('spark', p, { background: color, width: s + 'px', height: s + 'px', boxShadow: '0 0 8px ' + color });
        go(d, [{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: 'translate(calc(-50% + ' + Math.cos(ang) * r + 'px), calc(-50% + ' + Math.sin(ang) * r + 'px)) scale(.2)', opacity: 0 }], 450 + Math.random() * 250);
      }
    }
    function ring(p, color, from, to, ms, delay) {
      var d = dot('ring', p, { borderColor: color, boxShadow: '0 0 12px ' + color });
      go(d, [{ transform: 'translate(-50%,-50%) scale(' + from + ')', opacity: 0.95 }, { transform: 'translate(-50%,-50%) scale(' + to + ')', opacity: 0 }], ms || 450, delay);
    }
    function flash(who, color) { var s = spr(who); if (s) go(s, [{ filter: 'none' }, { filter: 'brightness(2.6) drop-shadow(0 0 10px ' + (color || '#fff') + ')' }, { filter: 'none' }], 260); }
    function shake(el, px) { if (el) go(el, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + -px + 'px,' + px / 2 + 'px)' }, { transform: 'translate(' + px + 'px,' + -px / 2 + 'px)' }, { transform: 'translate(' + -px / 2 + 'px,0)' }, { transform: 'translate(0,0)' }], 320); }
    function lunge(who, toward, ms) {
      var s = spr(who), a = at(who), b = at(toward); if (!s || !a || !b) return;
      var dx = (b.x - a.x) * 0.35, dy = (b.y - a.y) * 0.35;
      go(s, [{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + -dx * 0.15 + 'px,' + -dy * 0.15 + 'px) scale(.92)', offset: 0.3 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1.12)', offset: 0.6 }, { transform: 'translate(0,0) scale(1)' }], ms || 420);
    }
    function label(p, text, cls) {
      var d = dot('label ' + (cls || ''), p); if (!d) return; d.textContent = text;
      go(d, [{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 }, { transform: 'translate(-50%,-70%) scale(1.3)', opacity: 1, offset: 0.2 }, { transform: 'translate(-50%,-90%) scale(1.1)', opacity: 1, offset: 0.7 }, { transform: 'translate(-50%,-150%) scale(1)', opacity: 0 }], 1100);
    }
    function screen(color, a) { var l = layer(); if (!l) return; var d = document.createElement('i'); d.className = 'p screen'; d.style.background = color; l.appendChild(d); go(d, [{ opacity: a || 0.5 }, { opacity: 0 }], 380); }
    function hitOn(who, dmg, color, big) {
      var p = at(who); if (!p) return;
      flash(who, color); shake($(who === 'me' ? '#meSide' : '#foeSide'), big ? 9 : 5);
      if (dmg != null) label({ x: p.x, y: p.y + 6 }, '-' + dmg, who === 'me' ? 'bad' : big ? 'crit' : '');
    }
    var on = !calm;
    return {
      power: function (dmg) { if (!on) return; lunge('me', 'foe', 420); var p = at('foe'); setTimeout(function () { if (!p) return; screen('#fff3b0', 0.45); burst(p, '#ffc845', 22, 110, 14); burst(p, '#ff6b5e', 12, 70, 11); ring(p, '#fff3b0', 0.3, 3.4, 500); ring(p, '#ffc845', 0.2, 2.4, 500, 80); hitOn('foe', dmg, '#ffc845', true); shake(arena(), 6); }, 230); },
      speed: function (dmg) {
        if (!on) return; var a = at('me'), b = at('foe'); if (!a || !b) return;
        var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, len = Math.hypot(b.x - a.x, b.y - a.y);
        for (var i = 0; i < 3; i++) {
          var off = (i - 1) * 14, d = dot('streak', { x: a.x + off, y: a.y }, { width: len + 'px', transform: 'rotate(' + ang + 'deg) scaleX(0)' });
          go(d, [{ transform: 'rotate(' + ang + 'deg) scaleX(0)', opacity: 1, transformOrigin: '0 50%' }, { transform: 'rotate(' + ang + 'deg) scaleX(1)', opacity: 1, transformOrigin: '0 50%', offset: 0.5 }, { transform: 'rotate(' + ang + 'deg) scaleX(1) translateX(' + len * 0.3 + 'px)', opacity: 0, transformOrigin: '0 50%' }], 280, i * 70);
        }
        setTimeout(function () { burst(b, '#fff36b', 14, 70, 9); ring(b, '#fff36b', 0.3, 2, 300); hitOn('foe', dmg, '#fff36b'); }, 200);
      },
      magic: function (dmg) {
        if (!on) return; var a = at('me'), b = at('foe'); if (!a || !b) return;
        var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, len = Math.hypot(b.x - a.x, b.y - a.y);
        ring(a, '#a98bff', 0.4, 1.8, 350);
        var d = dot('beam', a, { width: len + 'px', transform: 'rotate(' + ang + 'deg) scaleX(0)' });
        go(d, [{ transform: 'rotate(' + ang + 'deg) scaleX(0)', opacity: 1, transformOrigin: '0 50%' }, { transform: 'rotate(' + ang + 'deg) scaleX(1)', opacity: 1, transformOrigin: '0 50%', offset: 0.35 }, { transform: 'rotate(' + ang + 'deg) scaleX(1) scaleY(.2)', opacity: 0, transformOrigin: '0 50%' }], 900, 150);
        for (var i = 0; i < 6; i++) { var t = Math.random(); var s = dot('spark star', { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }, { background: '#d9ccff', boxShadow: '0 0 10px #a98bff' }); go(s, [{ transform: 'translate(-50%,-50%) scale(0) rotate(0deg)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.4) rotate(90deg)', opacity: 1, offset: 0.4 }, { transform: 'translate(-50%,-50%) scale(0) rotate(180deg)', opacity: 0 }], 600, 200 + i * 40); }
        setTimeout(function () { screen('#a98bff', 0.35); ring(b, '#a98bff', 0.4, 3, 550); burst(b, '#c7b4ff', 18, 90, 11); hitOn('foe', dmg, '#a98bff'); }, 330);
      },
      charge: function () {
        if (!on) return; var a = at('me'); if (!a) return;
        for (var i = 0; i < 4; i++) ring(a, '#ffc845', 3.4, 0.5, 460, i * 130);
        for (var j = 0; j < 10; j++) { var ang = Math.random() * Math.PI * 2, r = 60 + Math.random() * 20; var s = dot('spark', { x: a.x + Math.cos(ang) * r, y: a.y + Math.sin(ang) * r }, { background: '#ffe27a', boxShadow: '0 0 8px #ffc845' }); go(s, [{ transform: 'translate(-50%,-50%)', opacity: 0 }, { transform: 'translate(-50%,-50%)', opacity: 1, offset: 0.2 }, { transform: 'translate(calc(-50% + ' + -Math.cos(ang) * r + 'px), calc(-50% + ' + -Math.sin(ang) * r + 'px))', opacity: 0 }], 520, j * 30); }
        setTimeout(function () { flash('me', '#ffc845'); }, 480);
      },
      heal: function (n) { if (!on) return; var a = at('me'); if (!a) return; for (var i = 0; i < 8; i++) { var s = dot('label good small', { x: a.x - 30 + Math.random() * 60, y: a.y + 10 }); s.textContent = '+'; go(s, [{ transform: 'translate(-50%,0)', opacity: 0 }, { transform: 'translate(-50%,-20px)', opacity: 1, offset: 0.3 }, { transform: 'translate(-50%,-60px)', opacity: 0 }], 800, i * 60); } flash('me', '#4cd07d'); if (n) label({ x: a.x - 80, y: a.y }, '+' + n, 'good'); },
      miss: function () {
        if (!on) return; var a = at('me'), b = at('foe'); if (!a || !b) return;
        var s = dot('spark', a, { background: '#c9c3e6', width: '12px', height: '12px' });
        go(s, [{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: 'translate(calc(-50% + ' + (b.x - a.x + 90) + 'px), calc(-50% + ' + (b.y - a.y - 20) + 'px))', opacity: 0 }], 450);
        var f = spr('foe'); if (f) go(f, [{ transform: 'translateX(0)' }, { transform: 'translateX(-16px)' }, { transform: 'translateX(0)' }], 350, 150);
        setTimeout(function () { label({ x: b.x, y: b.y + 6 }, 'MISS', 'miss'); }, 250);
      },
      foeHit: function (dmg, guard) {
        if (!on) return; lunge('foe', 'me', 380); var p = at('me'); if (!p) return;
        setTimeout(function () {
          for (var i = 0; i < 3; i++) { var d = dot('slash', { x: p.x - 18 + i * 14, y: p.y }); go(d, [{ transform: 'translate(-50%,-50%) rotate(35deg) scaleY(0)', opacity: 1 }, { transform: 'translate(-50%,-50%) rotate(35deg) scaleY(1)', opacity: 1, offset: 0.5 }, { transform: 'translate(-50%,-50%) rotate(35deg) scaleY(1)', opacity: 0 }], 360, i * 50); }
          if (guard) ring(p, '#ffc845', 1.6, 1.2, 350);
          screen('#ff6b5e', 0.3); hitOn('me', dmg, '#ff6b5e'); burst(p, '#ff6b5e', 10, 60, 9);
        }, 200);
      },
      dodge: function () {
        if (!on) return; lunge('foe', 'me', 380); var s = spr('me'), p = at('me'); if (!s || !p) return;
        var ghost = s.cloneNode(true); ghost.className = 'p ghost'; ghost.style.left = p.x + 'px'; ghost.style.top = p.y + 'px'; layer().appendChild(ghost);
        go(ghost, [{ transform: 'translate(-50%,-50%)', opacity: 0.6 }, { transform: 'translate(-50%,-50%)', opacity: 0 }], 500, 150);
        go(s, [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(36px)', opacity: 0.5, offset: 0.35 }, { transform: 'translateX(0)', opacity: 1 }], 520, 150);
        setTimeout(function () { label({ x: p.x - 80, y: p.y }, 'DODGE', 'miss'); }, 250);
      },
      faint: function () { if (!on) return; var s = spr('me'); if (s) go(s, [{ transform: 'rotate(0) translateY(0)', filter: 'none' }, { transform: 'rotate(80deg) translateY(10px)', filter: 'grayscale(1) brightness(.6)', offset: 0.5 }, { transform: 'rotate(80deg) translateY(10px)', filter: 'grayscale(1) brightness(.6)', offset: 0.8 }, { transform: 'rotate(0) translateY(0)', filter: 'none' }], 1400); },
      defeat: function () {
        if (!on) return; var s = spr('foe'), p = at('foe'); if (!s || !p) return;
        go(s, [{ filter: 'none', transform: 'scale(1)', opacity: 1 }, { filter: 'brightness(4)', transform: 'scale(1.15)', opacity: 1, offset: 0.3 }, { filter: 'brightness(4)', transform: 'scale(0)', opacity: 0 }], 600);
        setTimeout(function () { screen('#ffffff', 0.5); burst(p, '#ffffff', 24, 120, 13); burst(p, '#ffc845', 14, 90, 10); ring(p, '#ffffff', 0.3, 4, 600); }, 250);
      },
      levelUp: function () {
        if (!on) return; var p = at('me'); if (!p) return;
        label({ x: p.x - 110, y: p.y }, 'LEVEL UP!', 'gold');
        ring(p, '#ffc845', 0.4, 2.8, 600); ring(p, '#fff3b0', 0.4, 2.2, 600, 150);
        for (var i = 0; i < 14; i++) { var s = dot('spark', { x: p.x - 40 + Math.random() * 80, y: p.y + 20 }, { background: '#ffe27a', boxShadow: '0 0 8px #ffc845' }); go(s, [{ transform: 'translate(-50%,0)', opacity: 1 }, { transform: 'translate(-50%,' + (-60 - Math.random() * 40) + 'px)', opacity: 0 }], 900, i * 40); }
        flash('me', '#ffc845');
      },
      hit: function () { if (!on) return; var p = at('foe'); if (!p) return; burst(p, '#ffc845', 10, 50, 8); hitOn('foe', null, '#ffc845'); }
    };
  })();
  function foeStats(foe, isBoss, F) {
    var me = statsOf(F || 'fizz'), f = foe.lvlF || (isBoss ? 1 : [0, 0.7, 0.8, 0.9][Math.min(3, foe.tier || 1)]);
    var L = Math.max(1, Math.round(me.lvl * f)), mult = isBoss ? 0.95 : 1, o = { lvl: L };
    ['hp', 'str', 'def', 'spd', 'eva'].forEach(function (k) { o[k] = Math.floor((WILD.base[k] + WILD.grow[k] * (L - 1)) * mult); });
    var hits = foeHp(foe, isBoss);
    o.hp = Math.max(hits, Math.round(hits * dmgOf(me.str, o.def, 1) * 1.15));
    return o;
  }
  function dmgOf(att, def, pow) { return Math.max(1, Math.round(att * pow - def * 0.4)); }
  function fight(id, foe, isBoss) {
    if (!SAVE.pal) return heartFight(id, foe, isBoss);
    var F = fighter();
    if (knownOf(F) && mon(F).pending.length) return learnPrompt(F, function () { fight(id, foe, isBoss); });
    var me, MV, byId, fo = foeStats(foe, isBoss, F);
    var HP = { get v() { return hpOf(F); }, set v(x) { setHp(F, x); } };
    function setF(nf) { F = nf; me = statsOf(F); MV = movesOf(F); byId = {}; MV.forEach(function (x) { byId[x.id] = x.a; }); hpOf(F); if (B) { B.move = byId[st.lastMove] ? st.lastMove : MV[0].id; B.charged = false; } }
    var B = null; setF(F);
    var B = st.battle = { boss: !!isBoss, hp: fo.hp, max: fo.hp, queue: [foe.wildQ || foe].concat(battlePool(foe)), turn: 0, move: byId[st.lastMove] ? st.lastMove : MV[0].id, charged: false, busy: false,
      log: foe.wild ? (foe.legend ? '⚠ A challenge monster! ' : 'A wild ') + foe.name + ' (' + ELEM[foeElem(foe)].n + ' type) attacks!' : (foe.more ? 'Battle! ' + foe.name + ' attacks.' : foe.story) || (isBoss ? 'The boss rises out of the fog!' : 'A wild ' + foe.name + ' blocks your way!') };
    var FE = foeElem(foe, isBoss), needEsc = !!(isBoss || foe.legend);
    music(true);
    var foePic = isBoss || !foe.kind || foe.kind === 'fog' ? ART.fogSvg(isBoss) : '<img alt="" src="' + ART.portrait(foe.kind) + '">';
    function bars() {
      if ($('#foeSide')) $('#foeSide').querySelector('.hp').outerHTML = hpBar(B.hp, B.max);
      if ($('#meSide')) $('#meSide').querySelector('.hp').outerHTML = hpBar(HP.v, me.hp);
    }
    function pop(side, text, cls) {
      var el = $(side); if (!el || calm) return;
      var d = document.createElement('span'); d.className = 'dmg ' + (cls || ''); d.textContent = text; el.appendChild(d);
      setTimeout(function () { d.remove(); }, 900);
    }
    function anim(side, cls) { var el = $(side); if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
    function render() {
      var q = B.queue[Math.min(B.turn, B.queue.length - 1)];
      open('<div class="arena">' +
        '<div class="side" id="foeSide">' + foePic + '<div class="who"><span class="tag">' + (isBoss ? 'Boss' : foe.legend ? '⚠ Challenge' : foe.wild ? 'Wild' : foe.kind && foe.kind !== 'fog' ? 'Monster' : 'Fog creature') + ' · Lv ' + fo.lvl + '</span> ' + elemTag(FE) + '<h2>' + esc(foe.name) + '</h2>' + hpBar(B.hp, B.max) + '</div></div>' +
        '<div class="side me' + (B.charged ? ' charged' : '') + '" id="meSide">' + lookPic(F, 'hop') + '<div class="who"><span class="tag">Your crewmate · Lv ' + me.lvl + '</span> ' + elemTag(spOf(F).elem) + (heldOf(F) ? ' <span class="heldtag" title="' + esc(ITEMS[heldOf(F)].blurb) + '">' + esc(itemName(heldOf(F))) + '</span>' : '') + '<h2>' + esc(monName(F)) + '</h2>' + hpBar(HP.v, me.hp) + '</div></div>' +
        '</div><p class="battle-log" id="blog" aria-live="polite">' + esc(B.log) + '</p>' +
        (crewIds().length > 1 ? '<div class="fighters" role="radiogroup" aria-label="Who fights?"><span class="muted small">Who fights?</span>' + crewIds().map(function (c) { return '<button class="fighter' + (c === F ? ' on' : '') + '" data-f="' + c + '" role="radio" aria-checked="' + (c === F) + '"><img alt="" src="' + ART.portrait(kindOf(c)) + '"> ' + esc(monName(c)) + ' <small>Lv ' + statsOf(c).lvl + ' · ' + hpOf(c) + ' HP</small></button>'; }).join('') + '</div>' : '') +
        '<p class="muted small" style="margin:6px 0 0">Choose an attack, then answer to use it. <span aria-hidden="true">▲</span> = super effective on this monster, <span aria-hidden="true">▼</span> = not very effective.</p>' +
        '<div class="moves" role="radiogroup" aria-label="Choose an attack">' + MV.concat(movesOf(F, true).filter(function (x) { return !x.open; })).slice(0, MAX_MOVES).map(function (x) {
          if (!x.open) return '<button class="move locked" disabled aria-disabled="true"><span aria-hidden="true">🔒</span> Lv ' + x.at + '</button>';
          var mE = x.a.store || x.a.heal ? 1 : eff(x.a.elem, FE);
          return '<button class="move k-' + x.a.kind + (B.move === x.id ? ' on' : '') + '" data-m="' + x.id + '" role="radio" aria-checked="' + (B.move === x.id) + '" title="' + esc(x.a.blurb) + '"><span aria-hidden="true">' + KIND_ICON[x.a.kind] + '</span> ' + esc(x.a.name) + ' <small class="melem" style="--ec:' + ELEM[x.a.elem].c + '">' + ELEM[x.a.elem].i + (mE > 1 ? ' ▲' : mE < 1 ? ' ▼' : '') + '</small></button>';
        }).join('') + '</div><p class="muted small" id="mvhint">' + esc(byId[B.move].blurb) + '</p>' +
        (q.qtag ? '<p class="qtag">' + esc(q.qtag) + '</p>' : '') + '<p class="q-text">' + esc(q.q) + '</p>' + choicesHtml(q.c) + '<div id="nudge"></div>' +
        '<div class="row battle-tools">' + (st.potions ? '<button class="btn ghost small" id="bdrink">♥ Spark potion (' + st.potions + ')</button>' : '') +
        (invN('tonic') + invN('smoke') ? '<button class="btn ghost small" id="bitems">🎒 Items</button>' : '') +
        (foe.challenge && !foe.wild || B.noRun ? '' : '<button class="btn ghost small" id="brun">🏃 Run' + (needEsc ? ' (challenge question)' : '') + '</button>') + '</div>');
      say(B.log + ' ' + q.q);
      if ($('#brun')) $('#brun').onclick = function () { if (!B.busy) runAway(); };
      if ($('#bitems')) $('#bitems').onclick = function () {
        if (B.busy) return;
        $('#nudge').innerHTML = '<div class="itemlist">' + ['tonic', 'smoke'].filter(invN).map(function (k) { return '<button class="btn small useit" data-it="' + k + '">' + esc(itemName(k)) + ' ×' + invN(k) + '</button>'; }).join('') + '</div>';
        $$('.useit').forEach(function (u) { u.onclick = function () { var r = useItem(u.dataset.it, true); if (r === 'smoke') return escaped('You throw a Smoke Puff and slip away!'); if (!r) { $('#nudge').innerHTML = '<p class="muted small">Your fighter is already at full health.</p>'; return; } B.log = r; render(); }; });
      };
      $$('.fighter[data-f]').forEach(function (fb) {
        fb.onclick = function () { if (B.busy || fb.dataset.f === F) return; setLead(fb.dataset.f); setF(fb.dataset.f); B.log = monName(F) + ' steps up to fight!'; sfx('pop'); render(); };
      });
      $$('.move[data-m]').forEach(function (m) {
        m.onclick = function () {
          B.move = st.lastMove = m.dataset.m;
          $$('.move[data-m]').forEach(function (x) { x.classList.toggle('on', x === m); x.setAttribute('aria-checked', x === m); });
          $('#mvhint').textContent = byId[B.move].blurb;
        };
      });
      if ($('#bdrink')) $('#bdrink').onclick = function () { if (B.busy) return; B.log = drink(); render(); };
      $$('.choice').forEach(function (b) {
        b.onclick = function () {
          if (B.busy) return;
          var right = +b.dataset.k === q.a; tally(q, right, +b.dataset.k);
          B.busy = true;
          var ar = $('.arena'); if (ar && ar.getBoundingClientRect().top < 0) $('#sheet').scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });   // bring the fight into view on small screens
          if (right) { b.classList.add('right'); $$('.choice').forEach(function (x) { x.disabled = true; }); B.fact = q.fact || null; attack(); }
          else {
            b.classList.add('wrong'); b.disabled = true; B.wrong = (B.wrong || 0) + 1;
            var hint = q.hint || foe.hint, who = q.crew || foe.crew || 'pip';
            $('#nudge').innerHTML = nudge(who, hint);
            $('#blog').textContent = byId[B.move].name + ' missed! Not quite right.'; sfx('ouch'); if (calm) pop('#foeSide', 'MISS', 'miss'); FX.miss();
            say('Not quite. The attack missed. ' + hint);
            setTimeout(counter, calm ? 500 : 900);
          }
        };
      });
    }
    function attack() {
      var A = byId[B.move], k = A.kind, name = A.name;
      // its own questions are all answered: this one finishes it, whatever the attack (no question is ever asked twice)
      var last = !!foe.more && B.turn >= B.queue.length - 1;
      B.guard = false;
      if (A.store && !last) {
        B.charged = true; B.guard = true; anim('#meSide', 'atk-charge'); sfx('charge'); FX.charge();
        $('#blog').textContent = name + '! Energy stored. The next attack hits much harder.'; say(name + '. Energy stored.');
        return setTimeout(counter, calm ? 500 : 900);
      }
      if (A.heal) {
        var h = Math.max(1, Math.round(me.hp * A.heal)); HP.v = Math.min(me.hp, HP.v + h); sfx('heal'); FX.heal(h); if (calm) pop('#meSide', '+' + h, 'good'); bars();
        $('#blog').textContent = name + '! +' + h + ' health.'; say(name + '. Plus ' + h + ' health.');
        if (!last) return setTimeout(counter, calm ? 500 : 900);
      }
      var pow = A.pow || 1, def = fo.def * (1 - (A.pierce || 0)), mult = eff(A.elem, FE);
      if (heldOf(F) && ITEMS[heldOf(F)].charm === A.elem) mult *= 1.25;
      if (B.charged) { pow *= 2.5; B.charged = false; }
      var d = dmgOf(me.str, def, pow * mult * (0.9 + Math.random() * 0.2));
      if (last && d < B.hp) d = B.hp;
      var msg = name + '! ' + d + ' damage.' + effWord(eff(A.elem, FE)) + (last ? ' A finishing blow!' : ''), total = d;
      B.hp -= d; sfx(k === 'speed' ? 'dash' : k === 'magic' ? 'zap' : 'hit'); if (calm) pop('#foeSide', '-' + d); (FX[k] || FX.power)(d);
      var foeBar = B.hp; setTimeout(function () { if ($('#foeSide')) $('#foeSide').querySelector('.hp').outerHTML = hpBar(foeBar, B.max); }, 300);
      var twice = Math.max(0, (me.spd - fo.spd) / me.spd) * 0.6 + (A.twice || 0);
      if (B.hp > 0 && !A.solo && Math.random() < Math.min(0.6, twice)) {
        var d2 = dmgOf(me.str, def, pow * mult * 0.6); B.hp -= d2; total += d2; msg += ' So fast it strikes again: ' + d2 + ' more!';
        setTimeout(function () { sfx('dash'); if (calm) pop('#foeSide', '-' + d2); FX.speed(d2); }, 520);
      }
      if (A.drain) { var dr = Math.max(1, Math.round(total * A.drain)); HP.v = Math.min(me.hp, HP.v + dr); msg += ' +' + dr + ' health.'; }
      if (calm) bars(); else setTimeout(bars, 820); $('#blog').textContent = msg;
      if (B.hp <= 0) return setTimeout(won, calm ? 0 : 700);
      setTimeout(counter, calm ? 600 : 1000);
    }
    function counter() {
      if (!$('#meSide')) return;
      var guard = B.guard; B.guard = false;
      if (Math.random() * 100 < me.eva) {
        sfx('pop'); if (calm) pop('#meSide', 'DODGE', 'miss'); FX.dodge();
        $('#blog').textContent = foe.name + ' attacks… ' + monName(F) + ' dodges!';
      } else {
        var fm = eff(FE, spOf(F).elem), d = dmgOf(fo.str * 0.85 * fm, me.def, 1); if (guard) d = Math.max(1, Math.floor(d / 2));
        HP.v = Math.max(0, HP.v - d); sfx('ouch'); if (calm) { anim('#meSide', 'hurt'); pop('#meSide', '-' + d, 'bad'); } FX.foeHit(d, guard); setTimeout(bars, calm ? 0 : 300);
        $('#blog').textContent = foe.name + (foe.move ? ' uses ' + foe.move + ': ' : ' hits back: ') + d + ' damage' + (guard ? ' (guarded)' : '') + '.' + effWord(fm);
        if (HP.v <= 0 && heldOf(F) === 'grit_band' && !B.grit) { B.grit = true; HP.v = 1; $('#blog').textContent += ' ' + monName(F) + ' hangs on with its Grit Band!'; }
        if (HP.v <= 0) return lostFight();
        if (heldOf(F) === 'tide_pearl' && HP.v < me.hp) { var pr = Math.max(1, Math.round(me.hp * 0.06)); HP.v = Math.min(me.hp, HP.v + pr); $('#blog').textContent += ' Tide Pearl: +' + pr + ' health.'; setTimeout(bars, calm ? 0 : 500); }
      }
      hud();
      setTimeout(function () {
        if (!$('#meSide')) return;
        B.busy = false;
        if ($$('.choice.right').length) { B.turn = Math.min(B.turn + 1, B.queue.length - 1); B.log = $('#blog').textContent + (B.fact ? ' 💡 ' + B.fact : '') + ' Next question!'; B.fact = null; render(); }
        else { $('#blog').textContent += B.escFail ? ' You couldn’t get away!' : ' Try again.'; B.escFail = false; }   // same question, the wrong choice stays crossed out
      }, calm ? 600 : 1100);
    }
    function escaped(msg) {
      st.battle = null; close(); sfx('pop');
      if (!foe.wild) st.cool[id] = Date.now() + 5000;   // a moment to walk away before it notices you again
      toast(msg || 'You got away safely.');
    }
    // run: free from ordinary monsters; a ⚠ challenge monster or a boss lets you go only after a right answer to a challenge question
    function runAway() {
      if (!needEsc) return escaped('You got away safely.');
      if (B.noRun) { $('#nudge').innerHTML = nudge('pip', foe.name + ' won’t let you go now. Fight on, or use a Smoke Puff.'); return; }
      var pool = (foe.spare || []).concat(B.queue.slice(B.turn + 1)).filter(function (x) { return x && x.q && x.c; });
      var cq = pool[0] || B.queue[B.turn];
      B.busy = true;
      open('<span class="tag">⚠ Challenge question</span><h2>Answer to escape ' + esc(foe.name) + '</h2><p class="muted small">Right: you get away. Wrong: you’re stuck, it attacks, and you can’t run again this battle.</p>' +
        '<p class="q-text">' + esc(cq.q) + '</p>' + choicesHtml(cq.c) + '<div id="nudge"></div>');
      say('Challenge question. ' + cq.q);
      $$('.choice').forEach(function (b) {
        b.onclick = function () {
          var ok = +b.dataset.k === cq.a; tally(cq, ok, +b.dataset.k);
          $$('.choice').forEach(function (x) { x.disabled = true; }); b.classList.add(ok ? 'right' : 'wrong');
          if (ok) return setTimeout(function () { escaped('Right! You slip away from ' + foe.name + '.' + (cq.fact ? ' 💡 ' + cq.fact : '')); }, calm ? 300 : 700);
          B.noRun = true; B.escFail = true; sfx('ouch');
          setTimeout(function () { B.log = 'Wrong! You can’t escape. ' + foe.name + ' blocks the way.'; render(); B.busy = true; $$('.choice').forEach(function (x) { x.disabled = true; }); setTimeout(function () { counter(); setTimeout(function () { if ($('#meSide') && !$$('.choice.right').length) $$('.choice').forEach(function (x) { x.disabled = false; }); }, calm ? 700 : 1200); }, calm ? 300 : 700); }, calm ? 500 : 900);
        };
      });
    }
    // knocked out = the battle is lost: 5–10% of your sea glass, half health back, and a heart if it was an island monster
    function lostFight() {
      FX.faint(); HP.v = Math.ceil(me.hp / 2);
      var pen = glassPenalty(), dead = false;
      if (!foe.wild) dead = loseHeart(null, 'pip', 'Heal at the Tide Station before you try again.');
      hud(); saveRun();
      if (dead) return;
      setTimeout(function () {
        st.battle = null; if (!foe.wild) st.cool[id] = Date.now() + 6000;
        open('<span class="tag">Battle lost</span><h2>' + esc(monName(F)) + ' is knocked out</h2>' +
          '<p>' + (pen.n ? 'You dropped <b class="mono">' + pen.n + '</b> sea glass (' + pen.pct + '%) as you ran.' : 'You had no sea glass to drop.') + (foe.wild ? '' : ' You lose a heart too.') + '</p>' +
          '<p>' + esc(monName(F)) + ' got back up with half its health. ' + (foe.wild ? foe.name + ' wanders off.' : foe.name + ' is still out there.') + ' Heal at the Tide Station ⚕, drink a potion, or give a crewmate a held item before you try again.</p>' +
          '<div class="row"><button class="btn" id="ok">Back to the island</button></div>');
        say(monName(F) + ' is knocked out. You dropped ' + pen.n + ' sea glass.');
        $('#ok').onclick = close;
      }, calm ? 400 : 1300);
    }
    function won() {
      if (!foe.wild) { toForm((isBoss ? 'Boss · ' : 'Monster · ') + foe.name + ': ' + foe.q, 'beaten' + (B.wrong ? ', ' + B.wrong + ' wrong ' + (B.wrong > 1 ? 'tries' : 'try') : ', no mistakes')); st.xp += foeXp(foe, isBoss); }   // renown for the island result stays fixed
      var gain = battleXp(fo.lvl, statsOf(F).lvl, isBoss); if (heldOf(F) === 'study_lens') gain = Math.round(gain * 1.25);
      var grow = gainXp(F, gain), drop = rollDrop(foe, isBoss, F);
      $('#blog').textContent = foe.name + ' (Lv ' + fo.lvl + ') is beaten! Plus ' + gain + ' XP.' + grow + (B.fact ? ' 💡 ' + B.fact : '');
      if (foe.wild) {
        var g = (foe.glass || 1) + (heldOf(F) === 'lucky_clover' ? 1 : 0); st.glass += g; PROF.dex[foe.id] = (PROF.dex[foe.id] || 0) + 1; persist(); saveRun();
        say(foe.name + ' is beaten. Plus ' + gain + ' XP and ' + g + ' sea glass.'); sfx('win'); hud(); FX.defeat(); bars();
        if (grow.indexOf('grew') >= 0) setTimeout(FX.levelUp, 650);
        return setTimeout(function () { close(); st.battle = null; toast(foe.name + ' runs off. You found ' + g + ' sea glass' + (drop ? ' and ' + itemName(drop) : '') + '.'); if (mon(F).pending && mon(F).pending.length) learnPrompt(F); }, calm ? 600 : (grow.indexOf('grew') >= 0 ? 2800 : 2000));
      }
      if (drop) setTimeout(function () { toast(foe.name + ' dropped ' + itemName(drop) + '! It’s in your backpack (B).'); }, calm ? 700 : 2700);
      say(foe.name + ' is beaten. Plus ' + gain + ' XP.' + grow); sfx('win'); hud(); FX.defeat(); bars();
      if (grow.indexOf('grew') >= 0) setTimeout(FX.levelUp, 650);
      if (foe.challenge) return setTimeout(function () { close(); joinCrew(id, foe); }, calm ? 600 : 1500);
      setTimeout(function () { close(); defeat(id, isBoss); if (!isBoss) { loot(foe); saveRun(); if (mon(F).pending && mon(F).pending.length) learnPrompt(F); } }, calm ? 600 : (grow.indexOf('grew') >= 0 ? 2600 : 1500));
    }
    render();
  }
  /* ✊ challenge crewmate (island.challenge / area.challenge): { sp, kind, name, at, requires?, intro, q, c, a, hint, more }
     Beat it and it joins your crew at about the level of this island's monsters (85% of your fighter's level).
     Once it's yours it doesn't appear again. Pick who fights at the top of any battle, or in the backpack. */
  function joinCrew(id, foe) {
    var s = scene.sprites[id]; if (ge.hasCharacter(id)) ge.removeCharacter(id); if (s) s.destroy();
    var lvl = Math.max(1, Math.round(statsOf(fighter()).lvl * 0.85));
    var m = PROF.crew[foe.sp] = blankMon(foe.sp, lvl); m.own = true; knownOf(foe.sp); st.done['ch:' + foe.sp] = true;
    persist(); saveRun(); if (typeof cloudPush === 'function') cloudPush(true); sfx('win');
    if (SPECIES[foe.sp] && SPECIES[foe.sp].swim) swimOn();
    open('<span class="tag">✊ New crewmate</span><h2>' + esc(monName(foe.sp)) + ' joins your crew!</h2>' +
      '<p><img alt="" class="joinpic" src="' + ART.portrait(kindOf(foe.sp)) + '"> “' + esc(foe.joinLine || 'You beat me fair and square. I’m coming with you!') + '”</p>' +
      nameBox(foe.sp) + profile(foe.sp) +
      '<div class="row"><button class="btn" id="useNew">Make it my fighter</button><button class="btn ghost" id="ok" data-close>Keep ' + esc(monName(fighter())) + ' fighting</button></div>');
    $('#useNew').onclick = function () { takeName(foe.sp); setLead(foe.sp); close(); toast(monName(foe.sp) + ' will fight next. Swap any time at the top of a battle or in your backpack (B).'); };
    $('#ok').onclick = function () { takeName(foe.sp); persist(); close(); };
  }

  /* ---------- names (Dillon, 9 Dec 2026): any crewmate can get a name. Max 14 letters, no symbols. ---------- */
  function nameBox(id) {
    return '<p class="namebox"><label for="nick">Give it a name <span class="muted small">(optional, up to 14 letters)</span></label>' +
      '<input id="nick" name="crewmate-name" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="' + esc(formName(id)) + '" value="' + esc(mon(id).nick || '') + '"></p>';
  }
  function takeName(id) { var i = $('#nick'); if (!i) return; var n = cleanName(i.value); if (n && n !== formName(id)) mon(id).nick = n; else delete mon(id).nick; }
  function nameIt(id, after) {
    open('<span class="tag">Name your crewmate</span><div class="foe"><img class="foe-pic" alt="" src="' + ART.portrait(kindOf(id)) + '"><div><h2>' + esc(monName(id)) + '</h2><p class="muted small">' + esc(formName(id)) + ' · Lv ' + statsOf(id).lvl + '</p></div></div>' + nameBox(id) +
      '<div class="row"><button class="btn" id="saveNick">Save name</button><button class="btn ghost" id="ok">Cancel</button></div>');
    var done = function (save) { if (save) { takeName(id); persist(); saveRun(); toast(mon(id).nick ? 'Your ' + formName(id) + ' is called ' + mon(id).nick + ' now.' : 'Name cleared.'); } close(); if (after) after(); };
    $('#saveNick').onclick = function () { done(true); }; $('#ok').onclick = function () { done(false); };
    $('#nick').onkeydown = function (e) { if (e.key === 'Enter') done(true); };
    setTimeout(function () { if ($('#nick')) $('#nick').focus(); }, 50);
  }

  /* ==================== RPG v3 (Dillon, 16 Dec 2026) ====================
     Types, wild monsters in tall grass / sand / water / caves, running away, held items and drops, the Tide Mart,
     the design studio, and losing sea glass when you lose a battle. All of it is shared by every island.

     TYPES (our own names, Pokémon-style matchups): every species, attack and monster has one elem.
       A strong match hits ×1.5 ("Super effective!"), a weak one ×0.6. foe.elem sets a monster's type; without it the
       type comes from its look (KIND_ELEM), and fog creatures and bosses are Shade.
     WILD MONSTERS (wilddex.js, window.VOYAGE_WILD): walk through tall grass (g tiles), desert sand, the sea (only while a
       water crewmate carries you) or a mine floor and one may jump out. Each asks only its own questions, picked near the
       course's grade; after a right answer the battle shows a new fact. ⚠ legends are rarer and stronger, and running
       from them (or from a boss) needs a right answer to a challenge question. Wrong = no escape for this battle.
       Switch off: ?wild=off, island.wild = false or area.wild = false. Rates per area: area.wild = { grass: 0.12, ... }.
       island.wildMons = [{ id, name, elem, hab, look, move, intro, qs }] adds island-only wild monsters.
       Outdoor areas with almost no tall grass get a few patches painted on open grass (area.tallGrass = false stops it).
     LOSING: your fighter knocked out = the battle is lost. You drop a random 5–10% of your sea glass, the crewmate gets
       back up with half its health, and an island monster or boss also costs a heart. The monster stays.
     ITEMS (PROF.inv, shared by every island): monsters sometimes drop them, the Tide Mart sells them. Use items work in
       the backpack or mid-battle; held items are given to one crewmate each for a boost.
     LOOKS (PROF.ward = what you own, PROF.look = who wears what): colours and hats for you and every crewmate, bought in
       the Mart's Style corner and put on in the design studio. They show on the map and in battles.
     LEAD: the crewmate you pick to lead is the one that follows you round the map AND fights first. */
  var ELEM = {
    spark:   { n: 'Spark',   i: '⚡', c: '#f2c14e', good: ['tide', 'gust', 'metal'], bad: ['leaf', 'stone', 'spark'] },
    tide:    { n: 'Tide',    i: '💧', c: '#4fa8e8', good: ['flame', 'stone'], bad: ['tide', 'leaf', 'frost'] },
    flame:   { n: 'Flame',   i: '🔥', c: '#ff7a45', good: ['leaf', 'frost', 'critter', 'metal'], bad: ['flame', 'tide', 'stone'] },
    leaf:    { n: 'Leaf',    i: '🌿', c: '#5cbf5a', good: ['tide', 'stone'], bad: ['flame', 'leaf', 'toxic', 'gust', 'critter'] },
    stone:   { n: 'Stone',   i: '🪨', c: '#b08a5a', good: ['flame', 'frost', 'gust', 'critter', 'spark'], bad: ['metal', 'leaf'] },
    gust:    { n: 'Gust',    i: '🌪', c: '#9fd8e8', good: ['leaf', 'critter', 'toxic'], bad: ['spark', 'stone', 'metal'] },
    toxic:   { n: 'Toxic',   i: '☠', c: '#a65fd0', good: ['leaf', 'critter'], bad: ['toxic', 'stone', 'shade', 'metal'] },
    frost:   { n: 'Frost',   i: '❄', c: '#9ee6ff', good: ['leaf', 'gust', 'stone'], bad: ['flame', 'tide', 'frost', 'metal'] },
    metal:   { n: 'Metal',   i: '⚙', c: '#a9b3c2', good: ['frost', 'stone'], bad: ['flame', 'tide', 'spark', 'metal'] },
    mind:    { n: 'Mind',    i: '🔮', c: '#e27ad0', good: ['toxic', 'critter'], bad: ['mind', 'metal', 'shade'] },
    critter: { n: 'Critter', i: '🐞', c: '#9cbf3a', good: ['leaf', 'mind'], bad: ['flame', 'gust', 'toxic', 'metal'] },
    shade:   { n: 'Shade',   i: '🌑', c: '#6a5f9a', good: ['mind', 'shade'], bad: ['critter', 'metal'] }
  };
  var SP_ELEM = { fizz: 'spark', peapod: 'leaf', tidepup: 'tide', gogglet: 'mind', enzymite: 'toxic', glowmote: 'gust', rustling: 'metal', taxbug: 'critter', bondling: 'stone', boing: 'metal', nucling: 'flame' };
  Object.keys(SPECIES).forEach(function (k) { SPECIES[k].elem = SPECIES[k].elem || SP_ELEM[k] || 'spark'; });
  var ATK_ELEM = { spark_dash: 'spark', static_slam: 'spark', ion_beam: 'spark', capacitor_charge: 'spark', arc_flash: 'spark', superconductor: 'metal', acid_splash: 'toxic', exothermic_burst: 'flame', catalyst_boost: 'toxic', enzyme_bite: 'critter', photosynthesis: 'leaf', osmosis_drain: 'leaf', momentum_ram: 'stone', sound_wave: 'gust', refraction_ray: 'mind', bubble_barrage: 'tide', pressure_jet: 'tide', current_shield: 'tide', tidal_crash: 'tide', alpha_burst: 'flame', beta_volley: 'spark', gamma_lance: 'shade', friction_guard: 'stone' };
  Object.keys(ATTACKS).forEach(function (k) { ATTACKS[k].elem = ATTACKS[k].elem || ATK_ELEM[k] || SPECIES.fizz.elem; });
  var KIND_ELEM = { mite: 'critter', crab: 'tide', bat: 'shade', jelly: 'tide', cloudling: 'gust', raptor: 'stone', chromo: 'mind', cellblob: 'toxic', food: 'leaf', organ: 'toxic', electron: 'spark', mermaid: 'tide' };
  Object.keys(SPECIES).forEach(function (k) { if (SPECIES[k].kind) KIND_ELEM[SPECIES[k].kind] = SPECIES[k].elem; });
  function foeElem(foe, isBoss) { if (foe.elem && ELEM[foe.elem]) return foe.elem; if (foe.sp && SPECIES[foe.sp]) return SPECIES[foe.sp].elem; if (isBoss || !foe.kind || foe.kind === 'fog') return 'shade'; return KIND_ELEM[foe.kind] || (WILDDEX()[foe.kind] || {}).elem || 'shade'; }
  function eff(a, d) { var E = ELEM[a]; if (!E || !ELEM[d]) return 1; return E.good.indexOf(d) >= 0 ? 1.5 : E.bad.indexOf(d) >= 0 ? 0.6 : 1; }
  function elemTag(e) { var E = ELEM[e] || ELEM.shade; return '<span class="elem" style="--ec:' + E.c + '"><span aria-hidden="true">' + E.i + '</span> ' + E.n + '</span>'; }
  function effWord(m) { return m > 1 ? ' Super effective!' : m < 1 ? ' Not very effective…' : ''; }

  /* ---------- items ---------- */
  var ITEMS = {
    tonic:        { n: 'Tide Tonic', i: '🧪', kind: 'use', price: 8, blurb: 'Heals 60% of your fighter’s health, even mid-battle.' },
    smoke:        { n: 'Smoke Puff', i: '💨', kind: 'use', price: 6, blurb: 'Escape any battle at once, even a ⚠ challenge monster or a boss.' },
    heartshell:   { n: 'Heart Shell', i: '🐚', kind: 'use', price: 5, blurb: 'Gives you back one heart on this island.' },
    kelp_band:    { n: 'Kelp Band', i: '🌿', kind: 'held', price: 14, blurb: 'Held: Defense +15%.' },
    iron_tooth:   { n: 'Iron Tooth', i: '🦷', kind: 'held', price: 14, blurb: 'Held: Strength +15%.' },
    swift_fin:    { n: 'Swift Fin', i: '🐟', kind: 'held', price: 14, blurb: 'Held: Speed +20%, so more double hits.' },
    mist_veil:    { n: 'Mist Veil', i: '☁', kind: 'held', price: 16, blurb: 'Held: Evasion +5 (up to 30%).' },
    tide_pearl:   { n: 'Tide Pearl', i: '💠', kind: 'held', price: 20, blurb: 'Held: heals 6% of its health after every enemy turn.' },
    grit_band:    { n: 'Grit Band', i: '🎗', kind: 'held', price: 18, blurb: 'Held: once a battle, hangs on with 1 health instead of being knocked out.' },
    lucky_clover: { n: 'Lucky Clover', i: '🍀', kind: 'held', price: 16, blurb: 'Held: +1 sea glass from every win, and monsters drop items more often.' },
    study_lens:   { n: 'Study Lens', i: '🔍', kind: 'held', price: 16, blurb: 'Held: +25% XP from every win.' }
  };
  Object.keys(ELEM).forEach(function (e) { ITEMS['charm_' + e] = { n: ELEM[e].n + ' Charm', i: ELEM[e].i, kind: 'held', price: 12, charm: e, blurb: 'Held: ' + ELEM[e].n + ' attacks hit 25% harder.' }; });
  PROF.inv = PROF.inv || {}; PROF.ward = PROF.ward || []; PROF.look = PROF.look || {}; PROF.dex = PROF.dex || {}; PROF.wq = PROF.wq || {};
  function invN(id) { return PROF.inv[id] || 0; }
  function invAdd(id, n) { PROF.inv[id] = invN(id) + (n || 1); persist(); }
  function invTake(id) { if (!invN(id)) return false; PROF.inv[id]--; if (!PROF.inv[id]) delete PROF.inv[id]; persist(); return true; }
  function heldOf(id) { var h = mon(id).held; return h && ITEMS[h] ? h : null; }
  function itemName(id) { var I = ITEMS[id]; return I ? I.i + ' ' + I.n : id; }
  // held stat boosts (statsOf calls this)
  function heldBoost(m, o) {
    var h = m.held; if (!h) return;
    if (h === 'kelp_band') o.def = Math.round(o.def * 1.15);
    if (h === 'iron_tooth') o.str = Math.round(o.str * 1.15);
    if (h === 'swift_fin') o.spd = Math.round(o.spd * 1.2);
    if (h === 'mist_veil') o.eva = Math.min(30, o.eva + 5);
  }
  function giveItem(c, item) {
    var old = heldOf(c);
    if (item && !invTake(item)) return;
    if (old) invAdd(old);
    if (item) mon(c).held = item; else delete mon(c).held;
    persist();
  }
  // a beaten monster sometimes drops an item (wild 30%, island monsters 15%; a Lucky Clover adds 15%; a ⚠ legend always drops a held item)
  var DROP_POOL = [['tonic', 4], ['smoke', 3], ['heartshell', 2], ['kelp_band', 1], ['iron_tooth', 1], ['swift_fin', 1], ['mist_veil', 1], ['tide_pearl', 0.6], ['grit_band', 0.6], ['lucky_clover', 0.6], ['study_lens', 0.6], ['charm', 1.5]];
  function rollDrop(foe, isBoss, F) {
    var lucky = heldOf(F) === 'lucky_clover' ? 0.15 : 0, ch = foe.legend || isBoss ? 1 : (foe.wild ? 0.3 : 0.15) + lucky;
    if (Math.random() >= ch) return null;
    var pool = DROP_POOL.filter(function (p) { return !(foe.legend || isBoss) || p[0] === 'charm' || ITEMS[p[0]] && ITEMS[p[0]].kind === 'held'; });
    var tot = pool.reduce(function (s, p) { return s + p[1]; }, 0), r = Math.random() * tot, pick = pool[0][0];
    for (var i = 0; i < pool.length; i++) { r -= pool[i][1]; if (r <= 0) { pick = pool[i][0]; break; } }
    if (pick === 'charm') pick = 'charm_' + foeElem(foe, isBoss);
    invAdd(pick); return pick;
  }
  // a use item: returns the message, or null when it can't be used now
  function useItem(id, inBattle) {
    var F = fighter(), mx = statsOf(F).hp;
    if (id === 'tonic') { if (!SAVE.pal || hpOf(F) >= mx) return null; invTake(id); var h = Math.max(1, Math.round(mx * 0.6)); setHp(F, Math.min(mx, hpOf(F) + h)); sfx('heal'); hud(); saveRun(); return monName(F) + ' drinks the Tide Tonic: +' + h + ' health.'; }
    if (id === 'heartshell') { if (st.hearts >= (V.hearts || 3)) return null; invTake(id); st.hearts++; sfx('heal'); hud(); saveRun(); return 'The Heart Shell glows. One heart back.'; }
    if (id === 'smoke') { if (!inBattle) return null; invTake(id); return 'smoke'; }
    return null;
  }

  /* ---------- looks: colours and hats (design studio) ---------- */
  var COLORS = { coral: ['Coral', '#ff9a8a'], sunny: ['Sunny', '#ffe27a'], mint: ['Mint', '#9df0c0'], sky: ['Sky', '#9ad8ff'], grape: ['Grape', '#c9a8ff'], rose: ['Rose', '#ffb3d9'], ember: ['Ember', '#ffb070'], shadow: ['Shadow', '#9a94bf'] };
  var COLOR_PRICE = 4;
  var HATS = { bow: ['Bow', '🎀', 5], flower: ['Flower', '🌸', 5], sprout: ['Sprout', '🌱', 5], cap: ['Cap', '🧢', 6], star: ['Star clip', '⭐', 6], anchor: ['Anchor pin', '⚓', 6], shades: ['Shades', '🕶', 8], tophat: ['Top hat', '🎩', 8], gradcap: ['Grad cap', '🎓', 12], crown: ['Crown', '👑', 15] };
  function lookOf(who) { return PROF.look[who] || {}; }
  function ownsLook(k) { return PROF.ward.indexOf(k) >= 0; }
  var tintCache = {};
  function sheetFor(key) { return key === 'hero' ? ART.sheet('hero') : ART.sheet(key); }
  function tinted(key, hex) {   // frame 1 (standing, facing you) of a sprite, multiplied by a colour like Phaser's setTint
    var ck = key + '|' + (hex || ''); if (tintCache[ck]) return tintCache[ck];
    var src = sheetFor(key), c = document.createElement('canvas'); c.width = c.height = T; var x = c.getContext('2d');
    x.drawImage(src, T, 0, T, T, 0, 0, T, T);
    if (hex) { x.globalCompositeOperation = 'multiply'; x.fillStyle = hex; x.fillRect(0, 0, T, T); x.globalCompositeOperation = 'destination-in'; x.drawImage(src, T, 0, T, T, 0, 0, T, T); }
    return (tintCache[ck] = c.toDataURL());
  }
  function lookPic(who, cls) {   // who = 'hero' or a crewmate id
    var L = lookOf(who), key = who === 'hero' ? 'hero' : kindOf(who), hex = L.c && COLORS[L.c] ? COLORS[L.c][1] : null;
    return '<span class="lookpic' + (cls ? ' ' + cls : '') + '"><img alt="" src="' + tinted(key, hex) + '">' + (L.h && HATS[L.h] ? '<span class="hat" aria-hidden="true">' + HATS[L.h][1] + '</span>' : '') + '</span>';
  }
  function hexNum(h) { return parseInt(h.slice(1), 16); }
  // the map: tint the sprite, float the hat over its head
  function dressUp(sc) {
    if (!sc || !sc.sprites) return;
    sc.hats = sc.hats || {};
    [['hero', 'hero'], ['pal', SAVE.pal ? fighter() : null]].forEach(function (p) {
      var s = sc.sprites[p[0]], who = p[1]; if (!s) return;
      var L = who ? lookOf(who) : {};
      if (L.c && COLORS[L.c]) s.setTint(hexNum(COLORS[L.c][1])); else s.clearTint();
      var hat = L.h && HATS[L.h] ? HATS[L.h][1] : null, t = sc.hats[p[0]];
      if (!hat) { if (t) { t.destroy(); delete sc.hats[p[0]]; } return; }
      if (!t) t = sc.hats[p[0]] = sc.add.text(0, 0, hat, { fontSize: '15px', fontFamily: 'sans-serif' }).setOrigin(0.5, 1).setResolution(3).setDepth(1002);
      t.setText(hat);
    });
  }
  function hatsFollow(sc) {
    if (!sc.hats) return;
    Object.keys(sc.hats).forEach(function (k) { var s = sc.sprites[k], t = sc.hats[k]; if (!s || !s.active) { t.setVisible(false); return; } t.setVisible(s.alpha > 0.5).setPosition(s.x + 16, s.y + (k === 'hero' ? 7 : 11)); });
  }
  // the crewmate that leads: follows you on the map and fights first
  function setLead(id) {
    PROF.active = id; persist();
    var s = scene && scene.sprites && scene.sprites.pal; if (!s || !SAVE.pal) return;
    var key = kindOf(fighter()), tex = scene.textures;
    if (!tex.exists(key)) { var t = tex.addCanvas(key, ART.sheet(key)); for (var i = 0; i < 12; i++) t.add(i, 0, (i % 3) * T, Math.floor(i / 3) * T, T, T); }
    s.setTexture(key, 1); dressUp(scene);
  }

  /* ---------- wild monsters ---------- */
  function WILDDEX() {
    var D = {}, base = window.VOYAGE_WILD || {};
    Object.keys(base).forEach(function (k) { D[k] = base[k]; });
    ((island && island.wildMons) || []).forEach(function (w) { if (w && w.id) D[w.id] = w; });
    return D;
  }
  var HAB_RATE = { grass: 0.12, sand: 0.035, water: 0.07, cave: 0.04 };
  var HAB_NAME = { grass: 'the tall grass', sand: 'the sand', water: 'the waves', cave: 'the dark' };
  function gradeOf() { if (V.grade) return +V.grade; var m = /MYP(\d)/i.exec(V.id || ''); return m ? +m[1] : 3; }   // course ids are lower case (myp2-t2)
  function wildOn(area) {
    area = area || here();
    return params.get('wild') !== 'off' && V.wild !== false && island && island.wild !== false && area.wild !== false && !!SAVE.pal && !needFizz() && !(island.reading && !st.read) && areaRead();
  }
  function habAt(x, y) {
    var sc = scene; if (!sc || !sc.layer) return null;
    var t = sc.layer.getTileAt(x, y); if (!t) return null;
    var area = here();
    if (t.index === 22) return 'grass';
    if (!sc.indoor && t.index === 2) return 'sand';
    if (!sc.indoor && (t.index === 0 || t.index === 1)) return canSwim() ? 'water' : null;
    if (sc.indoor && t.index === 14 && (area.map === 'mine' || area.cave)) return 'cave';
    return null;
  }
  function wildStep(x, y) {
    if (st.modal || st.finished && false) return;
    if (!wildOn()) return;
    st.steps = (st.steps || 0) + 1;
    if (st.steps < (st.wildCalm || 6)) return;   // a few safe steps after landing and after every wild battle
    var h = habAt(x, y); if (!h) return;
    var A = here().wild, rate = A && typeof A === 'object' && A[h] != null ? A[h] : HAB_RATE[h];
    if (Math.random() < rate) startWild(h);
  }
  function startWild(h) {
    var D = WILDDEX(), ids = Object.keys(D).filter(function (k) { return (D[k].hab || 'grass') === h; });
    if (!ids.length) return;
    var legends = ids.filter(function (k) { return D[k].legend; }), common = ids.filter(function (k) { return !D[k].legend; });
    var id = legends.length && (Math.random() < 0.06 || !common.length) ? legends[Math.floor(Math.random() * legends.length)] : common[Math.floor(Math.random() * common.length)];
    var foe = makeWild(id); if (!foe) return;
    st.wildCalm = (st.steps || 0) + 7;
    ge.stopMovement('hero'); st.held = null;
    say((foe.legend ? 'Warning! A challenge monster: ' : 'A wild ') + foe.name + ' jumps out of ' + HAB_NAME[h] + '!');
    var flash = document.createElement('div'); flash.className = 'wildflash' + (foe.legend ? ' legend' : ''); document.body.appendChild(flash); setTimeout(function () { flash.remove(); }, 700);
    setTimeout(function () { if (!st.modal) battle('wild', foe, false); }, calm ? 0 : 450);
  }
  // each battle uses only that monster's own questions, picked near the course's grade (a stretch one is fine)
  function makeWild(id) {
    var D = WILDDEX()[id]; if (!D || !D.qs || !D.qs.length) return null;
    var g = gradeOf(), band = g <= 1 ? [1] : g <= 3 ? [1, 2] : [2, 3];
    var seen = function (q) { return !!PROF.wq[hash('w|' + q.q).slice(0, 6)]; };
    var inBand = shuffle(D.qs.filter(function (q) { return band.indexOf(q.lvl || 1) >= 0; })), rest = shuffle(D.qs.filter(function (q) { return band.indexOf(q.lvl || 1) < 0; }));
    var order = inBand.filter(function (q) { return !seen(q); }).concat(rest.filter(function (q) { return !seen(q) && (q.lvl || 1) > band[band.length - 1]; }), inBand.filter(seen), rest);
    order = order.filter(function (q, i) { return order.indexOf(q) === i; });
    var mixing = !!(extBank().length || (island && island.quiz && island.quiz.length));
    var n = Math.min(order.length + (mixing ? 2 : 0), D.legend ? 4 : mixing ? 3 : (Math.random() < 0.5 ? 2 : 3));
    var tag = function (q) { return Object.assign({}, q, { wild: true, topic: 'Wild · ' + D.name }); };
    var picks = mixWild(order.slice(0, n).map(tag), D), spare = order.slice(n).map(tag).sort(function (a, b) { return (b.lvl || 1) - (a.lvl || 1); });
    var first = picks[0]; n = picks.length;
    return { wild: true, id: id, name: D.name, kind: D.look || id, elem: D.elem, move: D.move, legend: !!D.legend, intro: D.intro,
      tier: D.legend ? 3 : 1, lvlF: D.legend ? 1.05 : 0.6 + Math.random() * 0.25, hp: n, glass: D.legend ? 6 : 1 + Math.floor(Math.random() * 2),
      q: first.q, c: first.c, a: first.a, hint: first.hint, fact: first.fact, topic: first.topic, wildQ: first, more: picks.slice(1), spare: spare, crew: 'pip' };
  }

  /* ---------- painted tall grass: a few patches on open grass where an outdoor area has hardly any ---------- */
  function growGrass(M0, area, W) {
    if (M0.indoor || area.tallGrass === false || area.wild === false || island.wild === false || V.wild === false) return M0;
    var rows = M0.rows.map(function (r) { return (r || '').padEnd(M0.width, '~').slice(0, M0.width).split(''); }), have = 0;
    rows.forEach(function (r) { r.forEach(function (c) { if (c === 'g') have++; }); });
    if (have >= 10) return M0;
    var busy = {}, mark = function (at, r) { if (!at) return; for (var dx = -r; dx <= r; dx++) for (var dy = -r; dy <= r; dy++) busy[(at[0] + dx) + ',' + (at[1] + dy)] = 1; };
    [].concat(area.people, area.missions, area.stops, area.doors, area.things, area.fog, area.challenges).forEach(function (e) { mark(e.at, 1); });
    [].concat(area.glass, area.potions).forEach(function (g) { mark(g, 0); }); area.pieces.forEach(function (p) { mark(p.at, 0); });
    (M0.props || []).concat(area.props).forEach(function (pr) { var P = ART.PROPS[pr.kind]; if (P) for (var dy = 0; dy < P.h; dy++) for (var dx = 0; dx < P.w; dx++) busy[(pr.at[0] + dx) + ',' + (pr.at[1] + dy)] = 1; });   // never under a building
    mark(area.start, 3); mark(area.pal, 1); if (island.boss && W === bossArea()) mark(island.boss.at, 2);
    var seed = parseInt(hash('grass|' + island.id + '|' + W).slice(0, 6), 36) || 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var spots = [], PW = 4, PH = 3;
    [[4, 3], [3, 3], [3, 2]].some(function (sz) {   // the biggest patch size that fits somewhere
      PW = sz[0]; PH = sz[1];
      for (var y = 1; y < M0.height - PH; y++) for (var x = 1; x < M0.width - PW; x++) {
        var ok = true;
        for (var dy = 0; dy < PH && ok; dy++) for (var dx = 0; dx < PW && ok; dx++) if (rows[y + dy][x + dx] !== ',' || busy[(x + dx) + ',' + (y + dy)]) ok = false;
        if (ok) spots.push([x, y]);
      }
      return spots.length >= 2;
    });
    var picked = [];
    for (var n = 0; n < 40 && picked.length < 3 && spots.length; n++) {
      var s = spots[Math.floor(rnd() * spots.length)];
      if (picked.some(function (p) { return Math.abs(p[0] - s[0]) < PW + 3 && Math.abs(p[1] - s[1]) < PH + 2; })) continue;
      picked.push(s);
    }
    if (!picked.length) return M0;
    picked.forEach(function (p) { for (var dy = 0; dy < PH; dy++) for (var dx = 0; dx < PW; dx++) { var corner = PH > 2 && (dy === 0 || dy === PH - 1) && (dx === 0 || dx === PW - 1); if (!corner || rnd() < 0.5) rows[p[1] + dy][p[0] + dx] = 'g'; } });
    return Object.assign({}, M0, { rows: rows.map(function (r) { return r.join(''); }) });
  }

  /* ---------- losing a battle ---------- */
  function glassPenalty() {
    var have = glassLeft(); if (!have) return { n: 0, pct: 0 };
    var pct = 5 + Math.floor(Math.random() * 6), n = Math.max(1, Math.round(have * pct / 100));
    SAVE.sp = (SAVE.sp || 0) + n; persist(); hud(); return { n: n, pct: pct };
  }

  /* ---------- the design studio ---------- */
  function studio(who, back) {
    var ids = ['hero'].concat(SAVE.pal ? crewIds() : []);
    who = ids.indexOf(who) >= 0 ? who : 'hero';
    var L = lookOf(who), have = glassLeft();
    var nm = function (w) { return w === 'hero' ? 'You' : monName(w); };
    open('<span class="tag">🎨 Design studio</span><h2>Dress up ' + esc(who === 'hero' ? 'yourself' : monName(who)) + '</h2>' +
      '<div class="who-pick" role="radiogroup" aria-label="Who are you designing?">' + ids.map(function (w) { return '<button class="whobtn' + (w === who ? ' on' : '') + '" data-w="' + w + '" role="radio" aria-checked="' + (w === who) + '">' + lookPic(w, 'mini') + ' ' + esc(nm(w)) + '</button>'; }).join('') + '</div>' +
      '<div class="studio"><div class="preview">' + lookPic(who, 'big') + '</div><div>' +
      '<p><b>Colour</b> <span class="muted small">(you own ' + Object.keys(COLORS).filter(ownsLook).length + ' of ' + Object.keys(COLORS).length + ')</span></p><div class="swatches">' +
      '<button class="swatch' + (!L.c ? ' on' : '') + '" data-c="" title="Original">✕</button>' +
      Object.keys(COLORS).map(function (k) { var o = ownsLook(k); return '<button class="swatch' + (L.c === k ? ' on' : '') + (o ? '' : ' locked') + '" data-c="' + k + '" style="--sw:' + COLORS[k][1] + '" title="' + esc(COLORS[k][0]) + (o ? '' : ' · ' + COLOR_PRICE + ' sea glass') + '">' + (o ? '' : '🔒') + '</button>'; }).join('') + '</div>' +
      '<p><b>Hat or accessory</b></p><div class="hats">' +
      '<button class="hatbtn' + (!L.h ? ' on' : '') + '" data-h="">None</button>' +
      Object.keys(HATS).map(function (k) { var o = ownsLook(k); return '<button class="hatbtn' + (L.h === k ? ' on' : '') + (o ? '' : ' locked') + '" data-h="' + k + '">' + HATS[k][1] + ' ' + esc(HATS[k][0]) + (o ? '' : ' <small>' + HATS[k][2] + ' ◆</small>') + '</button>'; }).join('') + '</div>' +
      '<p class="muted small">You have <b class="mono">' + have + '</b> ◆ sea glass. Locked looks cost sea glass once; after that anyone in your crew can wear them.</p>' +
      '</div></div><div id="nudge"></div><div class="row"><button class="btn" id="ok">Done</button></div>');
    say('Design studio. Choose a colour and a hat.');
    var put = function (k, v) { var o = PROF.look[who] = PROF.look[who] || {}; if (v) o[k] = v; else delete o[k]; persist(); saveRun(); dressUp(scene); studio(who, back); };
    var buy = function (key, price, then) {
      if (glassLeft() < price) { $('#nudge').innerHTML = '<p class="bad">That costs ' + price + ' sea glass. You have ' + glassLeft() + '. Win battles to find more.</p>'; return; }
      SAVE.sp = (SAVE.sp || 0) + price; PROF.ward.push(key); persist(); hud(); sfx('pop'); then();
    };
    $$('.whobtn').forEach(function (b) { b.onclick = function () { studio(b.dataset.w, back); }; });
    $$('.swatch').forEach(function (b) { b.onclick = function () { var k = b.dataset.c; if (!k || ownsLook(k)) return put('c', k); buy(k, COLOR_PRICE, function () { put('c', k); }); }; });
    $$('.hatbtn').forEach(function (b) { b.onclick = function () { var k = b.dataset.h; if (!k || ownsLook(k)) return put('h', k); buy(k, HATS[k][2], function () { put('h', k); }); }; });
    $('#ok').onclick = function () { if (back) back(); else close(); };
  }

  /* ---------- Topic banks, mixed questions and research tasks (Dillon, 16 Dec 2026) ----------
     topicdex.js holds, per topic: "beyond the lesson" questions by section, and research tasks done outside the game.
     A wild battle now asks the monster's own question, one lesson question from the section asked least so far on
     this island, and one beyond-the-lesson question. Research tasks are checked at once by rules (no AI): a summary
     in your own words with the topic's science words, and an APA 7 reference for a web page. */
  function topicGroup() { var T = window.VOYAGE_TOPICS; if (!T || !island) return null; return T.groups[T.map[(V.id || '') + ':' + island.id]] || null; }
  function extBank() { return (island && island.ext) || (topicGroup() || {}).ext || []; }
  function researchTasks() { if (!island || island.research === false) return []; return island.research || (topicGroup() || {}).research || []; }
  function hasResearch() { return researchTasks().length > 0; }
  function wqSeen(q) { return !!PROF.wq[hash('w|' + q.q).slice(0, 6)]; }
  // the section asked least so far on this island, then a question from it nobody has asked this player yet
  function rotatePick(list, secOf, tag) {
    if (!list.length) return null;
    SAVE.secN = SAVE.secN || {};
    var by = {}; list.forEach(function (q) { var s = secOf(q); (by[s] = by[s] || []).push(q); });
    var key = function (s) { return island.id + '|' + tag + '|' + s; };
    var secs = shuffle(Object.keys(by)).sort(function (a, b) { return (SAVE.secN[key(a)] || 0) - (SAVE.secN[key(b)] || 0); });
    var s = secs[0], qs = by[s], fresh = qs.filter(function (q) { return !wqSeen(q); }), from = fresh.length ? fresh : qs;
    var q = from[Math.floor(Math.random() * from.length)];
    SAVE.secN[key(s)] = (SAVE.secN[key(s)] || 0) + 1; PROF.wq[hash('w|' + q.q).slice(0, 6)] = 1;
    return { sec: s, q: q };
  }
  function lessonPick() {
    var pool = [];
    areas().forEach(function (a) { a[1].fog.forEach(function (f) {
      if (f.q && f.c) pool.push({ q: f.q, c: f.c, a: f.a, hint: f.hint, fact: f.fact, topic: topicOf(f) });
      (f.more || []).forEach(function (m) { if (m.q && m.c) pool.push(Object.assign({}, m, { topic: topicOf(m) })); });
    }); });
    (island.quiz || []).forEach(function (m) { pool.push(Object.assign({}, m, { topic: topicOf(m) })); });
    pool = pool.filter(function (q) { return q.c && q.c.length > 1 && q.a != null; });
    var P = rotatePick(pool, function (q) { return q.topic; }, 'L'); if (!P) return null;
    return Object.assign({}, P.q, { qtag: '📘 Lesson · ' + P.sec });
  }
  function extPick() {
    var g = gradeOf(), band = g <= 1 ? [1] : g <= 3 ? [1, 2] : [2, 3], all = extBank();
    var list = all.filter(function (q) { return band.indexOf(q.lvl || 1) >= 0; }); if (!list.length) list = all;
    var P = rotatePick(list, function (q) { return q.sec || 'Beyond the lesson'; }, 'E'); if (!P) return null;
    return Object.assign({}, P.q, { wild: true, topic: 'Beyond · ' + P.sec, qtag: '🔭 Beyond the lesson' + (P.sec === 'Beyond the lesson' ? '' : ' · ' + P.sec) });
  }
  // a wild battle: its own question first, then a lesson question and a beyond-the-lesson question in either order
  function mixWild(picks, D) {
    var mix = [lessonPick(), extPick()].filter(Boolean); if (!mix.length) return picks;
    picks = picks.map(function (q) { return Object.assign({}, q, { qtag: '✦ ' + D.name + '’s own question' }); });
    var own = picks.slice(0, Math.max(1, picks.length - mix.length));
    return own.concat(shuffle(mix));
  }

  /* research tasks: pinned on the 🔎 board beside the Tide Station, and in the quest log */
  function resKey(t) { return island.id + ':' + t.id; }
  function resDone(t) { return !!((SAVE.res || {})[resKey(t)] || {}).ok; }
  function researchBoard() {
    var R = researchTasks(); if (!R.length) return say('Nothing is pinned on this board yet.');
    open('<span class="tag">🔎 Research board</span><h2>Research tasks</h2>' +
      '<p>These happen outside the game. Read one article, then come back and write what you understood and where it came from. The game checks it straight away and tells you what to fix.</p>' +
      '<div class="rlist">' + R.map(function (t, i) {
        return '<button class="rtask' + (resDone(t) ? ' done' : '') + '" data-i="' + i + '"><b>' + (resDone(t) ? '✓ ' : '') + esc(t.title) + '</b> <small>' + (t.ext ? '🔭 Beyond the lesson' : '📘 Lesson topic') + '</small><span class="muted small">' + esc(t.ask) + '</span></button>';
      }).join('') + '</div><div class="row"><button class="btn ghost" id="ok">Back to the island</button></div>');
    $('#ok').onclick = close;
    $$('.rtask').forEach(function (b) { b.onclick = function () { researchTask(R[+b.dataset.i]); }; });
    var sp = scene && scene.sprites && scene.sprites.rboard; if (sp) sp.setFrame(R.every(resDone) ? 1 : 0);
  }
  function words(t) { return (String(t || '').match(/[A-Za-zÀ-ɏ'’-]+|\d+(?:\.\d+)?/g) || []); }
  function checkSummary(text, t, minW) {
    var s = String(text || '').trim(), out = [], w = words(s), low = s.toLowerCase();
    var row = function (ok, msg, tip) { out.push({ ok: ok, msg: msg, tip: !!tip }); };
    if (!s) return [{ ok: false, msg: 'Write what you understood in the first box.' }];
    row(w.length >= minW, w.length >= minW ? 'Length: ' + w.length + ' words. Good.' : 'Write at least ' + minW + ' words. You have ' + w.length + '.');
    var sentences = (s.match(/[.!?](\s|$)/g) || []).length;
    row(sentences >= 2, sentences >= 2 ? 'You wrote full sentences.' : 'Write at least two full sentences, each ending with a full stop.');
    if (/https?:\/\//i.test(s)) row(false, 'Keep the link in the reference box, not in your summary.');
    var uniq = {}; w.forEach(function (x) { uniq[x.toLowerCase()] = 1; });
    if (w.length >= 12 && Object.keys(uniq).length / w.length < 0.4) row(false, 'Lots of words repeat. Write real sentences about what you read.');
    var keys = t.keys || [], hit = keys.filter(function (k) { return low.indexOf(k.toLowerCase()) >= 0; });
    var miss = keys.filter(function (k) { return hit.indexOf(k) < 0; }).slice(0, 4);
    if (!hit.length) row(false, 'Use science words from the topic, for example: ' + miss.join(', ') + '.');
    else if (hit.length === 1) row(true, 'You used the word "' + hit[0] + '". Try to add one more, like: ' + miss.slice(0, 3).join(', ') + '.', true);
    else row(true, 'Science words used: ' + hit.join(', ') + '.');
    if (!/\bbecause\b|\bso\b|\bthis means\b|\btherefore\b|\bwhich\b|\bwhen\b/i.test(s)) row(true, 'Explain how or why: try a sentence with "because" or "this means".', true);
    return out;
  }
  /* APA 7, a web page:  Author, A. A. (Year, Month Day). Title of the page. Site Name. URL
     (organization as author: NASA. (2023). …   no date: (n.d.)) */
  function checkAPA(raw) {
    var r = String(raw || '').replace(/\s+/g, ' ').trim(), out = [];
    var row = function (ok, msg, tip) { out.push({ ok: ok, msg: msg, tip: !!tip }); };
    if (!r) return [{ ok: false, msg: 'Write your source in the second box.' }];
    var urlM = /https?:\/\/[^\s]+/i.exec(r), dateM = /\((\d{4}[a-z]?(?:, [A-Za-z]+\.?(?: \d{1,2})?)?|n\.\s?d\.)\)/.exec(r);
    if (/^https?:/i.test(r)) row(false, 'Don’t start with the link. Start with the author: Surname, A. (or the organization, like NASA.).');
    // author
    var before = dateM ? r.slice(0, dateM.index).trim() : '';
    if (dateM && !before) row(false, 'Put the author first, before the date: Surname, A. (2024).');
    else if (before && !/^https?:/i.test(before)) {
      if (/^[A-Z][A-Za-z'’-]+,\s+[A-Z][a-z]{2,}/.test(before)) row(false, 'Use initials for first names: "Smith, J." not "Smith, John".');
      else if (!/\.$/.test(before)) row(false, 'Put a full stop after the author: "' + before + '." then the date.');
      else if (/^[A-Z][A-Za-z'’-]+,\s?([A-Z]\.\s?)+/.test(before)) row(true, 'Author: surname first, then initials. Good.');
      else { row(true, 'Author: ' + before); if (/^[A-Z][a-z]+ [A-Z][a-z]+\.$/.test(before)) row(true, 'If "' + before.slice(0, -1) + '" is a person, flip it: surname first, then the initial (Smith, J.). If it’s an organization, it’s fine.', true); }
    }
    // date
    if (dateM) {
      row(true, 'Date in brackets: ' + dateM[0]);
      var afterDate = r.slice(dateM.index + dateM[0].length);
      if (!/^\./.test(afterDate)) row(false, 'Put a full stop straight after the date bracket: ' + dateM[0] + '.');
    } else if (/\b(19|20)\d{2}\b/.test(r)) row(false, 'Put the date in brackets right after the author: (2024) or (2024, May 3).');
    else row(false, 'Add the date in brackets after the author. No date on the page? Write (n.d.).');
    // title and site
    if (dateM) {
      var end = urlM && urlM.index > dateM.index ? urlM.index : r.length, mid = r.slice(dateM.index + dateM[0].length, end).replace(/^\.\s*/, '').trim();
      if (/retrieved from/i.test(mid)) { row(true, 'APA 7 drops "Retrieved from". Just put the link at the end.', true); mid = mid.replace(/retrieved from/i, '').trim(); }
      var parts = mid.split(/(?<=[.?!])\s+/).map(function (x) { return x.replace(/\.$/, '').trim(); }).filter(function (x) { return x.length > 0; });
      if (!parts.length || !words(parts[0]).length) row(false, 'Add the title of the page after the date, then a full stop.');
      else {
        row(true, 'Title: ' + parts[0]);
        if (parts.length >= 2) row(true, 'Website name: ' + parts[1]);
        else row(true, 'Add the website’s name after the title (skip it only if it’s the same as the author).', true);
      }
    }
    // link
    if (!urlM) row(false, 'Add the full link at the end, copied from the address bar (it starts with https://).');
    else {
      var u = urlM[0];
      if (/google\.[a-z.]+\/search|bing\.com\/search|duckduckgo\.com\/\?/i.test(u)) row(false, 'That’s a search results link. Open the article itself and copy its link.');
      else if (dateM && urlM.index < dateM.index) row(false, 'The link goes last. Order: Author. (Date). Title. Site. Link');
      else if (r.slice(urlM.index + u.length).trim()) row(false, 'The link goes last, with nothing after it.');
      else if (/[.,]$/.test(u)) row(false, 'No full stop after the link. APA ends with the bare URL.');
      else row(true, 'Link at the end. Good.');
      if (/wikipedia\.org/i.test(u)) row(true, 'Wikipedia is a fine place to start. For school research, try the source it cites at the bottom of the page.', true);
    }
    return out;
  }
  function fbList(title, rows) {
    return '<h3>' + title + '</h3><ul class="rfb">' + rows.map(function (x) { return '<li class="' + (x.tip ? 'tip' : x.ok ? 'ok' : 'bad') + '"><span aria-hidden="true">' + (x.tip ? '💡' : x.ok ? '✓' : '✗') + '</span> ' + esc(x.msg) + '</li>'; }).join('') + '</ul>';
  }
  function researchTask(t) {
    SAVE.res = SAVE.res || {};
    var d = SAVE.res[resKey(t)] || {}, minW = gradeOf() <= 2 ? 30 : 50;
    open('<span class="tag">Research · ' + (t.ext ? '🔭 beyond the lesson' : '📘 lesson topic') + '</span><h2>' + (d.ok ? '✓ ' : '') + esc(t.title) + '</h2>' +
      '<p><b>Find out:</b> ' + esc(t.ask) + '</p>' +
      '<ol class="rsteps"><li>Open a search in a new tab: ' + (t.search || []).map(function (s) { return '<a class="rsearch" target="_blank" rel="noopener" href="https://www.google.com/search?q=' + encodeURIComponent(s) + '">' + esc(s) + ' ↗</a>'; }).join(' ') + '</li>' +
      '<li>Pick a page you can trust: an encyclopedia like Britannica, a museum, a university, BBC Bitesize, Khan Academy, NASA, or a science news site. Not a forum, a shop or a video comment.</li>' +
      '<li>Read it. Then come back to this tab: your game is still here.</li></ol>' +
      '<label for="rsum"><b>What I understood</b> <span class="muted small">(your own words, at least ' + minW + ' words)</span></label><textarea id="rsum" rows="5" maxlength="1500">' + esc(d.sum || '') + '</textarea><p class="muted small" id="rwc"></p>' +
      '<label for="rref"><b>My source, in APA 7 style</b></label><textarea id="rref" rows="2" maxlength="400" spellcheck="false" placeholder="Surname, A. (2024, May 3). Title of the page. Site Name. https://…">' + esc(d.ref || '') + '</textarea>' +
      '<details class="apahelp"><summary>How to write an APA reference for a web page</summary><p class="mono small">Author, A. (Year, Month Day). Title of the page. Site Name. URL</p>' +
      '<ul class="small"><li>A person: surname first, then initials: <b>Rivera, M.</b></li><li>No person named? Use the organization: <b>NASA.</b></li><li>No date on the page? Write <b>(n.d.)</b></li><li>Copy the full link from the address bar. No full stop after it.</li></ul>' +
      '<p class="small">Made-up example: <span class="mono">Lee, K. (2023, March 14). Why iron rusts. Science Corner. https://www.example.com/why-iron-rusts</span></p></details>' +
      '<label class="own"><input type="checkbox" id="rown"' + (d.ok ? ' checked' : '') + '> I wrote the summary in my own words. I didn’t copy and paste.</label>' +
      '<div class="row"><button class="btn" id="rcheck">Check my work</button><button class="btn ghost" id="rback">Back to the board</button></div><div id="rfb" aria-live="polite"></div>');
    var wc = function () { var n = words($('#rsum').value).length; $('#rwc').textContent = n + ' / ' + minW + ' words'; };
    $('#rsum').oninput = wc; wc();
    $('#rback').onclick = researchBoard;
    $('#rcheck').onclick = function () {
      var sum = $('#rsum').value.trim(), ref = $('#rref').value.trim(), own = $('#rown').checked;
      var A = checkSummary(sum, t, minW), B = checkAPA(ref);
      if (!own) A.push({ ok: false, msg: 'Tick the box to say you wrote it in your own words.' });
      var pass = A.concat(B).every(function (x) { return x.ok; }), first = pass && !d.ok;
      d = SAVE.res[resKey(t)] = { sum: sum.slice(0, 1500), ref: ref.slice(0, 400), ok: d.ok || pass, tries: (d.tries || 0) + 1 };
      var reward = '';
      if (first) {
        SAVE.g = (SAVE.g || 0) + 5; reward = '+5 sea glass';
        if (t.ext && ITEMS.study_lens) { invAdd('study_lens'); reward += ' and a Study Lens 🔍'; } else if (ITEMS.tonic) { invAdd('tonic', 2); reward += ' and 2 Tonics'; }
        sfx('heal');
      }
      var answer = 'Understood: ' + sum + ' || Source: ' + ref;
      if (CLOUD) logAnswer({ topic: 'Research · ' + t.title, q: t.ask, pick: answer, ok: pass });
      else if (pass) toForm('Research · ' + t.title, answer);
      saveRun(); persist(); hud();
      $('#rfb').innerHTML = '<div class="rresult ' + (pass ? 'good' : 'bad') + '"><b>' + (pass ? (first ? 'Research done! ' + reward + '.' : 'Still all correct. Nice.') : 'Almost. Fix the ✗ lines, then press Check again.') + '</b></div>' +
        fbList('Your summary', A) + fbList('Your APA reference', B) +
        (pass ? '<p class="muted small">Your teacher can read this summary and source.</p>' : '');
      say(pass ? 'Research checked. All correct.' : 'Research checked. Some lines need fixing.');
      $('#rfb').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    };
  }

  /* ---------- Tide Station (Dillon, 9 Dec 2026) ---------- */
  var CREW_PRICE = 15, POTION_PRICE = 3;
  function healCrew() {
    var ids = crewIds(), hurt = ids.filter(function (c) { return hpOf(c) < statsOf(c).hp; });
    ids.forEach(function (c) { setHp(c, statsOf(c).hp); });
    saveRun(); hud(); sfx('heal');
    var sp = scene.sprites.cure; if (sp) { sp.setFrame(1); setTimeout(function () { if (sp.active) sp.setFrame(0); }, 1500); }
    open('<span class="tag">Tide Station · clinic</span><h2>' + (hurt.length ? 'Your crew is fully healed' : 'Everyone is already healthy') + '</h2>' +
      '<p>' + (hurt.length ? 'They soak in the warm tide pool and come out sparkling.' : 'Come back after a tough fight. Health doesn’t come back by itself after a battle or a level up, only here or with a spark potion.') + '</p>' +
      ids.map(function (c) { return '<p><b>' + esc(monName(c)) + '</b> ' + hpBar(hpOf(c), statsOf(c).hp) + '</p>'; }).join('') +
      '<div class="row"><button class="btn" id="ok">Back to the island</button></div>');
    say(hurt.length ? 'Your crew is fully healed.' : 'Everyone is already healthy.');
    $('#ok').onclick = close;
  }
  // crewmates you missed: the ✊ of any island you have cleared (this course, or PROF.missed from any course) that isn't yours yet
  function forSale() {
    var out = {}; Object.keys(PROF.missed || {}).forEach(function (k) { out[k] = 1; });
    V.islands.forEach(function (isl) {
      if (!((SAVE.d[isl.id] || 0) > 0)) return;
      [isl, isl.inside].concat(isl.rooms ? Object.keys(isl.rooms).map(function (k) { return isl.rooms[k]; }) : []).forEach(function (a) { if (a) [].concat(a.challenge || [], a.challenges || []).forEach(function (c) { out[c.sp] = 1; }); });
    });
    return Object.keys(out).filter(function (sp) { return SPECIES[sp] && sp !== 'fizz' && !owned(sp); });
  }
  /* The Tide Mart (RPG v3, Dillon 16 Dec 2026): the old crew shop grown into four corners, all paid in sea glass.
     Supplies (potions and use items), Gear (held items for your crewmates), Style (colours and hats, then the design
     studio) and Crew (✊ crewmates you missed). */
  function crewShop(msg, tab) {
    tab = tab || 'supplies';
    var have = glassLeft(), list = forSale(), lvl = Math.max(1, Math.round(statsOf(fighter()).lvl * 0.7));
    var row = function (pic, title, sub, blurb, price, cls, data) {
      return '<div class="shoprow">' + pic + '<div><b>' + title + '</b> <span class="muted small">' + sub + '</span><p class="muted small">' + esc(blurb) + '</p></div>' +
        '<button class="btn small ' + cls + '" ' + data + (have < price ? ' disabled' : '') + '>' + price + ' ◆</button></div>';
    };
    var tabs = [['supplies', '⚗ Supplies'], ['gear', '🎒 Gear'], ['style', '🎨 Style'], ['crew', '✊ Crew']];
    var body = '';
    if (tab === 'supplies') {
      body = row('<span class="potion-ic" aria-hidden="true">⚗</span>', 'Spark potion', 'you have ' + (st.potions || 0), 'Heals 30% of your fighter’s health, even mid-battle. Kept for this island.', POTION_PRICE, 'buyPotion', '') +
        ['tonic', 'smoke', 'heartshell'].map(function (k) { var I = ITEMS[k]; return row('<span class="potion-ic" aria-hidden="true">' + I.i + '</span>', esc(I.n), 'you have ' + invN(k), I.blurb, I.price, 'buyItem', 'data-it="' + k + '"'); }).join('');
    } else if (tab === 'gear') {
      var crewEl = crewIds().map(function (c) { return spOf(c).elem; });
      var rank = function (k) { var I = ITEMS[k]; return I.charm ? (crewEl.indexOf(I.charm) >= 0 ? 0 : 2) : 1; };
      body = '<p class="muted small">Held items: give one to each crewmate in your backpack (B). Charms for your crew’s types are at the top.</p>' +
        Object.keys(ITEMS).filter(function (k) { return ITEMS[k].kind === 'held'; }).sort(function (a, b) { return rank(a) - rank(b); })
          .map(function (k) { var I = ITEMS[k]; return row('<span class="potion-ic" aria-hidden="true">' + I.i + '</span>', esc(I.n), 'you have ' + invN(k), I.blurb, I.price, 'buyItem', 'data-it="' + k + '"'); }).join('');
    } else if (tab === 'style') {
      body = '<p>' + lookPic('hero', 'mini') + (SAVE.pal ? lookPic(fighter(), 'mini') : '') + ' Colours and hats for you and your crew. Buy a look once, then put it on anyone in the design studio.</p>' +
        '<p><button class="btn" id="openStudio">🎨 Open the design studio</button></p>' +
        Object.keys(HATS).filter(function (k) { return !ownsLook(k); }).map(function (k) { return row('<span class="potion-ic" aria-hidden="true">' + HATS[k][1] + '</span>', esc(HATS[k][0]), 'hat or accessory', 'Shows on the map and in battles.', HATS[k][2], 'buyLook', 'data-lk="' + k + '"'); }).join('') +
        Object.keys(COLORS).filter(function (k) { return !ownsLook(k); }).map(function (k) { return row('<span class="potion-ic swatch-ic" style="--sw:' + COLORS[k][1] + '" aria-hidden="true"></span>', esc(COLORS[k][0]), 'colour', 'Tints you or a crewmate.', COLOR_PRICE, 'buyLook', 'data-lk="' + k + '"'); }).join('');
    } else {
      body = list.length ? list.map(function (sp) {
        var S = SPECIES[sp];
        return row('<img alt="" src="' + ART.portrait(S.kind || sp) + '">', esc(S.forms[0]), esc(S.type) + ' style · ' + ELEM[S.elem].i + ' ' + ELEM[S.elem].n + ' · joins at Lv ' + lvl, S.blurb, CREW_PRICE, 'buycrew', 'data-sp="' + sp + '"');
      }).join('') : '<p class="muted">Nobody yet. A ✊ crewmate you don’t beat on an island turns up here once that island is cleared.</p>';
    }
    open('<span class="tag">Tide Station · Tide Mart</span><h2>Spend your sea glass</h2>' +
      '<p>You have <b class="mono">' + have + '</b> ◆ sea glass.' + (msg ? ' <span class="good">' + esc(msg) + '</span>' : '') + '</p>' +
      '<div class="marttabs" role="tablist">' + tabs.map(function (t) { return '<button class="marttab' + (t[0] === tab ? ' on' : '') + '" role="tab" aria-selected="' + (t[0] === tab) + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="martbody">' + body + '</div>' +
      '<div class="row"><button class="btn ghost" id="ok">Leave the shop</button></div>');
    say('Tide Mart. You have ' + have + ' sea glass.');
    var pay = function (n) { if (glassLeft() < n) return false; SAVE.sp = (SAVE.sp || 0) + n; return true; };
    $('#ok').onclick = close;
    $$('.marttab').forEach(function (b) { b.onclick = function () { crewShop(null, b.dataset.t); }; });
    if ($('.buyPotion')) $('.buyPotion').onclick = function () { if (!pay(POTION_PRICE)) return; st.potions = (st.potions || 0) + 1; persist(); saveRun(); hud(); sfx('pop'); crewShop('Bought a spark potion.', tab); };
    $$('.buyItem').forEach(function (b) { b.onclick = function () { var k = b.dataset.it; if (!pay(ITEMS[k].price)) return; invAdd(k); saveRun(); hud(); sfx('pop'); crewShop('Bought ' + ITEMS[k].n + '.' + (ITEMS[k].kind === 'held' ? ' Give it to a crewmate in your backpack (B).' : ''), tab); }; });
    $$('.buyLook').forEach(function (b) { b.onclick = function () { var k = b.dataset.lk, price = HATS[k] ? HATS[k][2] : COLOR_PRICE; if (ownsLook(k) || !pay(price)) return; PROF.ward.push(k); persist(); saveRun(); hud(); sfx('pop'); crewShop('Bought ' + (HATS[k] ? HATS[k][0] : COLORS[k][0]) + '. Put it on in the design studio.', tab); }; });
    if ($('#openStudio')) $('#openStudio').onclick = function () { studio('hero', function () { crewShop(null, 'style'); }); };
    $$('.buycrew').forEach(function (b) {
      b.onclick = function () {
        var sp = b.dataset.sp; if (owned(sp) || !pay(CREW_PRICE)) return;
        var m = PROF.crew[sp] = blankMon(sp, lvl); m.own = true; knownOf(sp);
        here().challenges.forEach(function (c, i) { if (c.sp === sp && ge.hasCharacter('ch' + i)) { ge.removeCharacter('ch' + i); if (scene.sprites['ch' + i]) scene.sprites['ch' + i].destroy(); } });
        if (SPECIES[sp].swim) swimOn();
        persist(); saveRun(); hud(); cloudPush(true); sfx('win');
        open('<span class="tag">✊ New crewmate</span><h2>' + esc(SPECIES[sp].forms[0]) + ' joins your crew!</h2>' +
          '<p><img alt="" class="joinpic" src="' + ART.portrait(kindOf(sp)) + '"> It hops off the shelf and looks up at you.</p>' + nameBox(sp) +
          '<div class="row"><button class="btn" id="useNew">Make it my leader</button><button class="btn ghost" id="ok">Back to the shop</button></div>');
        $('#useNew').onclick = function () { takeName(sp); setLead(sp); close(); toast(monName(sp) + ' leads now: it follows you and fights first.'); };
        $('#ok').onclick = function () { takeName(sp); persist(); crewShop(monName(sp) + ' joined your crew.', 'crew'); };
      };
    });
  }
  function heartFight(id, foe, isBoss) {
    var max = foeHp(foe, isBoss);
    var B = st.battle = { boss: !!isBoss, hp: max, max: max, queue: [foe].concat(battlePool(foe)), turn: 0, log: (foe.more ? 'Battle! ' + foe.name + ' attacks.' : foe.story) || (isBoss ? 'The boss rises out of the fog!' : 'A wild ' + foe.name + ' blocks your way!') };
    music(true);
    var foePic = isBoss || !foe.kind || foe.kind === 'fog' ? ART.fogSvg(isBoss) : '<img alt="" src="' + ART.portrait(foe.kind) + '">';
    function render() {
      var q = B.queue[B.turn % B.queue.length], pal = !!SAVE.pal;
      var mePic = pal ? '<img alt="" class="hop" src="' + ART.portrait('fizz') + '">' : '<span style="font-size:48px;line-height:72px;width:72px;text-align:center" aria-hidden="true">♥</span>';
      open('<div class="arena">' +
        '<div class="side" id="foeSide">' + foePic + '<div class="who"><span class="tag">' + (isBoss ? 'Boss' : foe.kind && foe.kind !== 'fog' ? 'Monster' : 'Fog creature') + '</span><h2>' + esc(foe.name) + '</h2>' + hpBar(B.hp, B.max) + '</div></div>' +
        '<div class="side me" id="meSide">' + mePic + '<div class="who"><span class="tag">' + (pal ? 'Your crewmate' : 'You') + '</span><h2>' + (pal ? 'Fizz <small>Lv ' + fizzLevel() + '</small>' : 'Your hearts') + '</h2>' + (pal ? hpBar(st.fizz, fizzMax()) : hpBar(st.hearts, V.hearts || 3)) + '</div></div>' +
        '</div><p class="battle-log" id="blog" aria-live="polite">' + esc(B.log) + '</p>' +
        '<p class="q-text">' + esc(q.q) + '</p>' + choicesHtml(q.c) + '<div id="nudge"></div>' +
        (st.potions ? '<div class="row"><button class="btn ghost small" id="bdrink">♥ Spark potion (' + st.potions + ')</button></div>' : ''));
      say(B.log + ' ' + q.q);
      if ($('#bdrink')) $('#bdrink').onclick = function () { B.log = drink(); render(); };
      $$('.choice').forEach(function (b) {
        b.onclick = function () {
          tally(q, +b.dataset.k === q.a, +b.dataset.k);
          if (+b.dataset.k === q.a) {
            b.classList.add('right'); $$('.choice').forEach(function (x) { x.disabled = true; });
            B.hp--; if (foe.more && B.turn >= B.queue.length - 1) B.hp = 0; sfx('hit');
            var fs = $('#foeSide'); FX.hit(); fs.querySelector('.hp').outerHTML = hpBar(B.hp, B.max);
            if (B.hp <= 0) {
              toForm((isBoss ? 'Boss · ' : 'Monster · ') + foe.name + ': ' + foe.q, 'beaten' + (B.wrong ? ', ' + B.wrong + ' wrong ' + (B.wrong > 1 ? 'tries' : 'try') : ', no mistakes'));
              var gain = foeXp(foe, isBoss); st.xp += gain;
              var grow = SAVE.pal ? fizzGain(gain) : '';
              $('#blog').textContent = foe.name + ' is beaten! Plus ' + gain + ' XP.' + grow;
              say('Right. ' + foe.name + ' is beaten. Plus ' + gain + ' XP.' + grow); sfx('win');
              setTimeout(function () { close(); defeat(id, isBoss); if (!isBoss) { loot(foe); saveRun(); } }, calm ? 600 : (grow.indexOf('grew') >= 0 ? 2200 : 1100));
            } else {
              $('#blog').textContent = 'Correct! ' + foe.name + ' takes a hit.';
              setTimeout(function () { B.turn++; B.log = foe.name + ' is still standing. Next question!'; render(); }, calm ? 600 : 1000);
            }
            return;
          }
          b.classList.add('wrong'); b.disabled = true; B.wrong = (B.wrong || 0) + 1;
          var hint = q.hint || foe.hint, who = q.crew || foe.crew || 'pip';
          if (SAVE.pal && st.fizz > 0) {
            st.fizz--; sfx('ouch');
            var ms = $('#meSide'); ms.classList.remove('hurt'); void ms.offsetWidth; ms.classList.add('hurt'); ms.querySelector('.hp').outerHTML = hpBar(st.fizz, fizzMax());
            $('#blog').textContent = st.fizz > 0 ? 'Ouch! Fizz takes the hit.' : 'Fizz is worn out! Wrong answers now cost your hearts. A spark potion would help.';
            $('#nudge').innerHTML = nudge(who, hint); say('Not quite. Fizz takes the hit. ' + hint);
          } else {
            var dead = loseHeart(b, who, hint);
            if (!dead && $('#meSide') && !SAVE.pal) $('#meSide').querySelector('.hp').outerHTML = hpBar(st.hearts, V.hearts || 3);
            if (!dead) $('#blog').textContent = 'Ouch! You lose a heart.';
          }
        };
      });
    }
    render();
  }

  function defeat(id, isBoss) {
    st.cool[id] = Infinity;            // gone for good, even while it fades out
    var s = scene.sprites[id] || ge.getSprite(id);
    var gone = function () { if (ge.hasCharacter(id)) ge.removeCharacter(id); if (s) s.destroy(); };
    if (calm || !s) gone(); else scene.tweens.add({ targets: s, alpha: 0, scale: 1.6, duration: 300, onComplete: gone });
    if (isBoss) return cleared();
    st.beaten[st.where + id.slice(3)] = true;
    var fz = here().fog[+id.slice(3)]; if (!(fz && fz.bonus)) st.left--;
    scene.tweens.add({ targets: scene.fog, alpha: 0.1 + 0.22 * (st.left / Math.max(1, allFog())), duration: 600 });
    hud();
    checkBoss();
  }

  // every monster drops sea glass; some carry an element you need (fog: drops: 'Fe')
  function loot(foe) {
    var g = foe.glass != null ? foe.glass : 1; st.glass += g;
    var msg = foe.name + ' dropped ' + g + ' sea glass';
    holds(foe).forEach(function (p) { if (st.bag.indexOf(p.id) < 0) st.bag.push(p.id); msg += ' and ' + (/^(a|an|the|some)\s/i.test(p.name) ? '' : 'a ') + p.name + ' (' + (p.charge != null ? ion(p) : p.label) + ')'; });
    toast(msg + '.'); hud();
  }

  function addBoss(fadeIn) {
    var b = island.boss.at, h = ge.getPosition('hero');
    var at = (h.x === b[0] && h.y === b[1]) ? { x: b[0], y: b[1] - 1 } : { x: b[0], y: b[1] };
    var s = scene.add.sprite(0, 0, 'boss', 1);
    scene.sprites.boss = s;
    ge.addCharacter({ id: 'boss', sprite: s, walkingAnimationMapping: ART.mapping, startPosition: at, facingDirection: 'up' });
    if (fadeIn && !calm) { s.setAlpha(0); scene.tweens.add({ targets: s, alpha: 1, duration: 700 }); }
  }
  function checkBoss(quiet) {
    if (st.boss || st.left > 0 || st.finished) return;
    if (tasksDone() < tasks().length) {
      if (!st.warned && !quiet) { st.warned = true; toast('The fog’s gone, but something is still hiding. Finish the quest log (Q).'); }
      return;
    }
    st.boss = true;
    var there = bossArea() === st.where;
    if (there) addBoss(true);
    hud();
    var where = bossArea() === 'i' ? (there ? 'It’s in the last room.' : 'It’s waiting deep in ' + island.inside.name + '.') : '';
    toast('The last of the fog pulls together… ' + island.boss.name + ' is waiting. ' + where);
    setTimeout(function () { if (!st.modal) talk('pip', ['Look! The fog is pulling itself into one shape.', island.boss.name + ' is the last thing between us and the next island. ' + where], null); }, 200);
  }

  /* ---------- missions ---------- */
  function mission(n) {
    var m = here().missions[n];
    if (needsReading()) return;
    if (st.done['m:' + m.id]) return missionDone(n, true);
    if (m.requires && !has(m.requires)) return talk(m.crew || 'pip', m.locked || ['Not yet. Come back once you have the ' + m.requires + '.']);
    if (m.kind === 'spring') return springMission(n, m);
    if (m.kind === 'forge') return forgeMission(n, m);
    if (m.kind === 'dragcross') return dragCross(n, m);
    if (m.kind === 'punnett' && m.crosses) return crossMission(n, m);
    if (m.kind === 'punnett') return punnettMission(n, m);
    if (m.kind === 'vocab') return vocabMission(n, m);
    if (m.kind === 'key') return keyMission(n, m);
    if (m.kind === 'raystand') return rayStand(n, m);
    if (m.kind === 'rays') return rayCannon(n, m);
    if (m.kind === 'evidence') return evidenceMission(n, m);
    return assemble(n, m);
  }

  function missionDone(n, already) {
    var m = here().missions[n];
    if (!already) {
      st.done['m:' + m.id] = true; st.xp += 20; sfx('win'); saveRun();
      if (m.makes && !hasItem(m.makes)) SAVE.items.push(m.makes);
      persist();
      scene.sprites['m' + n].setFrame(1);
      if (!calm) scene.tweens.add({ targets: scene.sprites['m' + n], scale: 1.25, duration: 200, yoyo: true });
    }
    var said = already ? 'We already did this one. Nice work.' : (m.doneLine ? esc(m.doneLine) + ' +20 renown.' : 'That’s it! You made: <b>' + esc(m.makes || 'it') + '</b>. +20 renown.');
    open('<span class="tag">Mission complete</span><h2>' + esc(m.title) + '</h2>' +
      '<div class="nudge good-nudge">' + face(m.crew || 'pip', 'happy') + '<p><b>' + esc(crewName(m.crew || 'pip')) + ':</b> ' + said + '</p></div>' +
      '<div class="row"><button class="btn" id="ok" data-close>Continue</button></div>');
    $('#ok').onclick = function () {
      close(); hud(); checkBoss();
      if (m.breaks && !already) blastDoor(m.breaks);
      var a = here(), woke = m.makes && [].concat(a.fog, a.stops).some(function (x) { return x.requires === m.makes; });
      if (woke && !already) {
        var h = ge.getPosition('hero'); st.spawn = [h.x, h.y];
        toast('Something stirs… new monsters and logbook stones have appeared!');
        if (calm) scene.scene.restart(); else { scene.cameras.main.fadeOut(250); scene.time.delayedCall(270, function () { scene.scene.restart(); }); }
      }
    };
    say('Mission complete: ' + m.title + '.');
  }

  /* ---------- Glowstone Isle (MYP 5 lessons 6-7, 14 Dec 2026): the ray stands and the ray cannon ----------
     raystand: a Geiger–Müller absorber test, then questions. m.ray { name, sym, col, look: 'blobs'|'dots'|'wave' },
       m.counts { none, paper, aluminium, lead } in counts per minute (background included), m.absorbers [[id, label], …],
       m.qs [{ q, c, a, hint }] asked one after another. Every absorber must be tried before the questions start.
     rays: the ray cannon. m.rays [{ id, name, sym, col, look, core, ion, range (cm in air), stoppedBy: ['paper', …] }],
       m.targets [{ name, cm, shield: 'none'|'paper'|'aluminium', shieldName }]. A lock shatters when it's hit by the most
       strongly ionising ray that can reach it. m.breaks = the id of the door that blows open when all locks are gone. */
  function rayDraw(cv, o) {
    // o: { ray, stopAt (0-1 along the beam, or 1), fade (0-1 strength after the absorber), absorber, absorberCol, label, t }
    var x = cv.getContext('2d'), W = cv.width, H = cv.height, y = H / 2, x0 = 70, x1 = W - 90, ax = (x0 + x1) / 2;
    x.clearRect(0, 0, W, H);
    x.fillStyle = '#10182e'; x.fillRect(0, 0, W, H);
    // source in a lead box, the Geiger–Müller tube on the right
    x.fillStyle = '#5d5670'; x.fillRect(14, y - 22, 48, 44); x.fillStyle = o.ray.col; x.beginPath(); x.arc(52, y, 9, 0, 7); x.fill();
    x.fillStyle = '#f6eedd'; x.font = 'bold 12px sans-serif'; x.fillText('source', 16, y + 38);
    x.fillStyle = '#cfd6e6'; x.fillRect(x1 + 6, y - 10, 58, 20); x.fillStyle = '#3a3550'; x.fillRect(x1 + 2, y - 13, 8, 26);
    x.fillStyle = '#f6eedd'; x.fillText('G–M tube', x1 + 4, y + 30);
    if (o.absorber && o.absorber !== 'none') { x.fillStyle = o.absorberCol || '#e9e4d2'; x.fillRect(ax - (o.absorber === 'lead' ? 9 : o.absorber === 'aluminium' ? 5 : 2), y - 44, o.absorber === 'lead' ? 18 : o.absorber === 'aluminium' ? 10 : 4, 88); x.fillStyle = '#f6eedd'; x.fillText(o.label || '', ax - 30, y - 50); }
    var stopX = x0 + (x1 - x0) * (o.stopAt == null ? 1 : o.stopAt), t = o.t || 0, look = o.ray.look;
    for (var i = 0; i < 14; i++) {
      var px = x0 + ((t * (look === 'blobs' ? 90 : look === 'dots' ? 260 : 340) + i * (x1 - x0) / 14) % (x1 - x0));
      if (px > stopX) continue;
      var after = px > ax && o.fade != null, a = after ? o.fade : 1; if (a <= 0.02) continue;
      x.globalAlpha = a; x.fillStyle = o.ray.col;
      if (look === 'blobs') { x.beginPath(); x.arc(px, y + Math.sin(i) * 6, 7, 0, 7); x.fill(); }
      else if (look === 'dots') { x.beginPath(); x.arc(px, y + Math.sin(i * 2.3) * 12, 3, 0, 7); x.fill(); }
    }
    if (look === 'wave') { x.strokeStyle = o.ray.col; x.lineWidth = 3; x.beginPath(); for (var w = x0; w < stopX; w += 3) { x.globalAlpha = w > ax && o.fade != null ? o.fade : 1; x.lineTo(w, y + Math.sin(w / 7 - t * 20) * 9); } x.stroke(); }
    x.globalAlpha = 1;
    if (o.stopAt != null && o.stopAt < 1) { x.fillStyle = o.ray.col; for (var k = 0; k < 6; k++) { var an = t * 6 + k; x.globalAlpha = 0.6; x.beginPath(); x.arc(stopX - 4 + Math.cos(an) * 6, y + Math.sin(an * 1.7) * 14, 2.5, 0, 7); x.fill(); } x.globalAlpha = 1; }
  }
  function rayStand(n, m) {
    var tried = {}, raf = null, ab = m.absorbers || [['none', 'No absorber'], ['paper', 'A sheet of paper'], ['aluminium', '3 mm aluminum'], ['lead', '2 cm lead']];
    var cols = { paper: '#f6eedd', aluminium: '#b9c3d1', lead: '#6e6a84' }, bg = m.background || 20;
    open('<span class="tag">Ray stand · Geiger–Müller test</span><h2>' + esc(m.title) + '</h2>' +
      '<p class="q-text">' + esc(m.prompt) + '</p>' +
      '<canvas id="gm" width="560" height="150" style="width:100%;border-radius:10px;border:2px solid var(--line)"></canvas>' +
      '<p id="gmRead" class="q-text" aria-live="polite" style="font-family:var(--font-mono)">Pick an absorber to put between the source and the tube.</p>' +
      '<div class="choices" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))">' + ab.map(function (a) { return '<button class="choice gmab" data-a="' + a[0] + '">' + esc(a[1]) + '</button>'; }).join('') + '</div>' +
      '<table class="mini" id="gmTab" style="width:100%;margin-top:10px"></table>' +
      '<div id="nudge"></div><div class="row"><button class="btn" id="gmNext" disabled>Next: questions</button><button class="btn ghost" id="ok" data-close>Later</button></div>');
    var cv = $('#gm'), t0 = performance.now(), cur = { ray: m.ray, absorber: 'none' };
    function frame(now) { if (!document.body.contains(cv)) return; cur.t = (now - t0) / 1000; rayDraw(cv, cur); raf = requestAnimationFrame(frame); }
    if (calm) rayDraw(cv, cur); else raf = requestAnimationFrame(frame);
    function table() {
      $('#gmTab').innerHTML = '<tr><th style="text-align:left">Absorber</th><th style="text-align:right">Counts per minute</th></tr>' + ab.filter(function (a) { return tried[a[0]] != null; }).map(function (a) { return '<tr><td>' + esc(a[1]) + '</td><td style="text-align:right">' + tried[a[0]] + '</td></tr>'; }).join('');
    }
    $$('.gmab').forEach(function (b) {
      b.onclick = function () {
        var a = b.dataset.a, c = m.counts[a], full = m.counts.none, strength = Math.max(0, (c - bg) / (full - bg));
        $$('.gmab').forEach(function (x) { x.classList.remove('right'); }); b.classList.add('right');
        cur = { ray: m.ray, absorber: a, absorberCol: cols[a], label: b.textContent, stopAt: strength < 0.03 ? 0.5 : null, fade: strength, t: cur.t };
        if (calm) rayDraw(cv, cur);
        var shown = 0, steps = calm ? 1 : 12, k = 0, iv = setInterval(function () {
          k++; shown = Math.round(c * k / steps); $('#gmRead').textContent = 'Count rate: ' + shown + ' counts per minute' + (k < steps ? '…' : (strength < 0.03 ? '  (about the background count: nothing gets through)' : ''));
          if (k % 3 === 0 && strength > 0.03) sfx('pop');
          if (k >= steps) { clearInterval(iv); tried[a] = c; table(); if (ab.every(function (q) { return tried[q[0]] != null; })) $('#gmNext').disabled = false; }
        }, 90);
      };
    });
    $('#ok').onclick = function () { if (raf) cancelAnimationFrame(raf); close(); };
    $('#gmNext').onclick = function () { if (raf) cancelAnimationFrame(raf); ask(0); };
    function ask(i) {
      var Q = m.qs[i]; if (!Q) return missionDone(n);
      Q.topic = Q.topic || m.topic;
      open('<span class="tag">Ray stand · question ' + (i + 1) + ' of ' + m.qs.length + '</span><h2>' + esc(m.title) + '</h2>' +
        '<table class="mini" style="width:100%;margin-bottom:8px"><tr><th style="text-align:left">Absorber</th><th style="text-align:right">Counts per minute</th></tr>' + ab.map(function (a) { return '<tr><td>' + esc(a[1]) + '</td><td style="text-align:right">' + m.counts[a[0]] + '</td></tr>'; }).join('') + '</table>' +
        '<p class="q-text">' + esc(Q.q) + '</p>' + choicesHtml(Q.c) + '<div id="nudge"></div>');
      wireChoices(Q, m.crew, function () { setTimeout(function () { ask(i + 1); }, calm ? 300 : 700); });
    }
  }

  function rayCannon(n, m) {
    var gone = {}, raf = null, pick = null, anim = null;
    var rays = m.rays.filter(function (r) { return has(r.core) || st.bag.indexOf(r.core) >= 0; });
    function lane(i) { return 40 + i * 62; }
    function outcome(r, tg) {
      if (tg.cm > r.range) return 'range';   // it never gets as far as the shield
      if (tg.shield !== 'none' && r.stoppedBy.indexOf(tg.shield) >= 0) return 'shield';
      return 'ok';
    }
    function best(tg) { return m.rays.filter(function (r) { return outcome(r, tg) === 'ok'; }).sort(function (a, b) { return b.ion - a.ion; })[0]; }
    open('<span class="tag">Mission · the ray cannon</span><h2>' + esc(m.title) + '</h2>' +
      '<p class="q-text">' + esc(m.prompt) + '</p>' +
      '<canvas id="rc" width="600" height="210" style="width:100%;border-radius:10px;border:2px solid var(--line);cursor:pointer"></canvas>' +
      '<div id="nudge"></div><p class="muted small">' + esc(m.rule) + '</p>' +
      '<p><b>1. Pick a lock</b></p><div class="choices" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">' + m.targets.map(function (tg, i) { return '<button class="choice rclock" data-i="' + i + '">' + esc(tg.name) + '<br><span class="muted small">' + esc(tg.where) + '</span></button>'; }).join('') + '</div>' +
      '<p><b>2. Fire a ray</b></p><div class="row" id="rcRays">' + m.rays.map(function (r) { var ok = rays.indexOf(r) >= 0; return '<button class="btn' + (ok ? '' : ' ghost') + ' rcray" data-id="' + r.id + '"' + (ok ? '' : ' disabled') + ' style="' + (ok ? 'background:' + r.col + ';color:#1a1630' : '') + '">' + esc(r.sym + ' ' + r.name) + (ok ? '' : ' (no core yet)') + '</button>'; }).join('') + '</div>' +
      '<div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
    var cv = $('#rc'), cx = cv.getContext('2d'), t0 = performance.now();
    function draw(now) {
      if (!document.body.contains(cv)) return;
      var t = (now - t0) / 1000, W = cv.width; cx.clearRect(0, 0, W, cv.height); cx.fillStyle = '#10182e'; cx.fillRect(0, 0, W, cv.height);
      m.targets.forEach(function (tg, i) {
        var y = lane(i), lockX = W - 60, shX = W - 130;
        cx.fillStyle = pick === i ? 'rgba(255,200,69,.16)' : 'rgba(255,255,255,.04)'; cx.fillRect(0, y - 26, W, 52);
        cx.fillStyle = '#8c8aa3'; cx.fillRect(10, y - 10, 34, 20); cx.fillStyle = '#ffc845'; cx.fillRect(42, y - 4, 10, 8);   // the cannon
        cx.fillStyle = '#f6eedd'; cx.font = 'bold 12px sans-serif'; cx.fillText(tg.name + ' · ' + tg.where, 62, y - 13);
        if (tg.shield !== 'none') { cx.fillStyle = tg.shield === 'paper' ? '#f6eedd' : '#b9c3d1'; cx.fillRect(shX, y - 20, tg.shield === 'paper' ? 3 : 9, 40); }
        if (!gone[i]) { cx.fillStyle = ['#ff6f61', '#5aa9ff', '#ffd35c'][i % 3]; cx.beginPath(); cx.moveTo(lockX, y - 16); cx.lineTo(lockX + 12, y); cx.lineTo(lockX, y + 16); cx.lineTo(lockX - 12, y); cx.closePath(); cx.fill(); cx.strokeStyle = '#1a1630'; cx.lineWidth = 2; cx.stroke(); }
        else { cx.fillStyle = 'rgba(255,255,255,.25)'; cx.fillText('shattered', lockX - 26, y + 4); }
      });
      if (anim) {
        var a = anim, y2 = lane(a.i), p = Math.min(1, (now - a.at) / 900), endX = a.endX, x2 = 54 + (endX - 54) * p;
        if (a.r.look === 'wave') { cx.strokeStyle = a.r.col; cx.lineWidth = 3; cx.beginPath(); for (var w = 54; w < x2; w += 3) cx.lineTo(w, y2 + Math.sin(w / 6 - t * 20) * 7); cx.stroke(); }
        else for (var k = 0; k < 8; k++) { var px = x2 - k * (a.r.look === 'blobs' ? 18 : 12); if (px < 54) break; cx.fillStyle = a.r.col; cx.beginPath(); cx.arc(px, y2 + Math.sin(k * 1.7) * 6, a.r.look === 'blobs' ? 7 : 3, 0, 7); cx.fill(); }
        if (p >= 1 && a.res === 'win') { var q = Math.min(1, (now - a.at - 900) / 700); for (var f = 0; f < 10; f++) { cx.fillStyle = ['#ff6f61', '#5aa9ff', '#ffd35c'][a.i % 3]; cx.globalAlpha = 1 - q; cx.fillRect(W - 60 + Math.cos(f) * q * 60, y2 + Math.sin(f * 2.1) * q * 40, 6, 6); } cx.globalAlpha = 1; }
        if (p >= 1 && a.res !== 'win') { cx.fillStyle = a.r.col; for (var s2 = 0; s2 < 6; s2++) { cx.globalAlpha = 0.5; cx.beginPath(); cx.arc(endX + Math.cos(t * 7 + s2) * 8, y2 + Math.sin(t * 9 + s2) * 10, 3, 0, 7); cx.fill(); } cx.globalAlpha = 1; }
      }
      raf = requestAnimationFrame(draw);
    }
    raf = requestAnimationFrame(draw);
    cv.onclick = function (e) { var r = cv.getBoundingClientRect(), y = (e.clientY - r.top) * cv.height / r.height; m.targets.forEach(function (tg, i) { if (Math.abs(y - lane(i)) < 28 && !gone[i]) selectLock(i); }); };
    function selectLock(i) { pick = i; $$('.rclock').forEach(function (b) { b.classList.toggle('right', +b.dataset.i === i); }); }
    $$('.rclock').forEach(function (b) { if (gone[+b.dataset.i]) b.disabled = true; b.onclick = function () { selectLock(+b.dataset.i); }; });
    $$('.rcray').forEach(function (b) {
      b.onclick = function () {
        if (pick == null) { $('#nudge').innerHTML = nudge(m.crew || 'pip', 'Pick a lock first: tap one of the three, then fire.'); return; }
        if (anim && performance.now() - anim.at < 1100) return;
        var i = pick, tg = m.targets[i], r = m.rays.filter(function (x) { return x.id === b.dataset.id; })[0], res = outcome(r, tg), top = best(tg), W = cv.width;
        var win = res === 'ok' && top === r;
        anim = { i: i, r: r, at: performance.now(), res: win ? 'win' : res, endX: res === 'shield' ? W - 132 : res === 'range' ? 54 + 40 : W - 70 };
        sfx(win ? 'boom' : 'zap');
        var Q = { q: 'Ray cannon: ' + tg.name + ' (' + tg.where + ')', c: m.rays.map(function (x) { return x.name; }), a: m.rays.indexOf(top), topic: m.topic };
        tally(Q, win, m.rays.indexOf(r));
        var why = res === 'shield' ? r.name + ' can’t get through ' + tg.shieldName + '. ' + r.stopLine
          : res === 'range' ? r.name + ' runs out of energy before it gets there. ' + r.rangeLine + (tg.shield !== 'none' && r.stoppedBy.indexOf(tg.shield) >= 0 ? ' And even up close, ' + tg.shieldName + ' would stop it.' : '')
          : !win ? r.name + ' reaches the lock, but it ionizes less strongly than another ray that also gets there. The crystal only fizzes.' : '';
        setTimeout(function () {
          if (!document.body.contains(cv)) return;
          if (!win) { loseHeart(b, m.crew, why); return; }
          gone[i] = true; pick = null; sfx('win');
          $('#nudge').innerHTML = '<div class="nudge good-nudge">' + face(m.crew || 'pip', 'happy') + '<p><b>' + esc(crewName(m.crew || 'pip')) + ':</b> ' + esc(tg.win) + '</p></div>';
          $$('.rclock').forEach(function (x) { x.classList.remove('right'); if (gone[+x.dataset.i]) x.disabled = true; });
          if (Object.keys(gone).length === m.targets.length) setTimeout(finale, calm ? 400 : 1600);
        }, calm ? 200 : 1000);
      };
    });
    $('#ok').onclick = function () { if (raf) cancelAnimationFrame(raf); close(); };
    function finale() {
      if (raf) cancelAnimationFrame(raf);
      open('<span class="tag">Mission · the ray cannon</span><h2>The door gives way!</h2>' +
        '<canvas id="boom" width="600" height="260" style="width:100%;border-radius:10px;border:2px solid var(--line)"></canvas>' +
        '<p class="q-text" id="boomTxt">All three locks are gone. Stand back…</p><div id="boomQ"></div>');
      var c2 = $('#boom'), x = c2.getContext('2d'), start = performance.now(), bits = [];
      for (var r0 = 0; r0 < 5; r0++) for (var c0 = 0; c0 < 4; c0++) bits.push({ x: 240 + c0 * 30, y: 60 + r0 * 34, vx: (c0 - 1.5) * (1 + Math.random()), vy: -2 - Math.random() * 3, rot: 0, vr: (Math.random() - 0.5) * 0.2 });
      sfx('boom');
      function frame2(now) {
        if (!document.body.contains(c2)) return;
        var t = (now - start) / 1000; x.clearRect(0, 0, 600, 260); x.fillStyle = '#10182e'; x.fillRect(0, 0, 600, 260);
        x.fillStyle = '#b9b6c9'; x.fillRect(150, 30, 300, 230); x.fillStyle = '#eef1f8'; x.beginPath(); x.arc(300, 40, 150, Math.PI, 0); x.fill();
        x.fillStyle = '#1a1630'; x.beginPath(); x.moveTo(236, 260); x.lineTo(236, 80); x.quadraticCurveTo(300, 40, 364, 80); x.lineTo(364, 260); x.closePath(); x.fill();
        x.fillStyle = 'rgba(255,240,190,' + Math.min(0.7, t * 0.4) + ')'; x.fillRect(250, 90, 100, 170);
        bits.forEach(function (b2) {
          if (t > 0.5 && !calm) { b2.x += b2.vx; b2.y += b2.vy; b2.vy += 0.25; b2.rot += b2.vr; }
          x.save(); x.translate(b2.x + 15, b2.y + 17); x.rotate(b2.rot); x.fillStyle = '#6e6a84'; x.fillRect(-15, -17, 29, 33); x.strokeStyle = '#1a1630'; x.lineWidth = 2; x.strokeRect(-15, -17, 29, 33); x.restore();
        });
        if (t < 0.5 && !calm) { x.strokeStyle = '#ffd35c'; x.lineWidth = 2; for (var k = 0; k < 6; k++) { x.beginPath(); x.moveTo(300, 140); x.lineTo(300 + Math.cos(k * 1.1) * 90 * t * 2, 140 + Math.sin(k * 1.1) * 110 * t * 2); x.stroke(); } }
        if (t < 2.6 && !calm) requestAnimationFrame(frame2);
        else { $('#boomTxt').textContent = m.doneText || 'The way into the observatory is open.'; showQ(); }
      }
      requestAnimationFrame(frame2);
      function showQ() {
        if ($('#boomQ').innerHTML) return;
        if (!m.then) { $('#boomQ').innerHTML = '<div class="row"><button class="btn" id="go">Continue</button></div>'; $('#go').onclick = function () { missionDone(n); }; return; }
        m.then.topic = m.then.topic || m.topic;
        $('#boomQ').innerHTML = '<p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>';
        wireChoices(m.then, m.crew, function () { setTimeout(function () { missionDone(n); }, calm ? 300 : 700); });
      }
    }
  }
  // the door on the map blows open: shake, flash, rubble flying, and its picture swaps to the open doorway
  function blastDoor(id) {
    var i = here().doors.map(function (d) { return d.id; }).indexOf(id); if (i < 0 || !scene) return;
    var s = scene.sprites['d' + i]; if (!s) return;
    sfx('boom'); s.setFrame(1);
    if (calm) return;
    var cam = scene.cameras.main; cam.shake(700, 0.02); cam.flash(400, 255, 230, 160);
    for (var k = 0; k < 14; k++) {
      var r = scene.add.rectangle(s.x, s.y, 6, 6, [0x6e6a84, 0xff6f61, 0x5aa9ff, 0xffd35c][k % 4]).setDepth(1002);
      scene.tweens.add({ targets: r, x: s.x + Math.cos(k) * (40 + k * 4), y: s.y + Math.sin(k * 1.9) * 40 + 30, angle: 360, alpha: 0, duration: 900 + k * 30, ease: 'Cubic.easeOut', onComplete: function () { this.targets[0].destroy(); } });
    }
  }

  /* assemble: put collected pieces in the slots, ordered or any order, then answer a follow-up */
  function pouchBag() { return st.bag.filter(function (id) { return !findPieceAny(id).tool; }); }   // tools (the water flask) don't go in slots
  /* m.cards [{ id, label, name }]: the pieces come with the mission (shuffled), nothing to collect first.
     Used for ordering puzzles: the half-life tunnel, the longest ruler, the spectrum dial (Glowstone Isle). */
  function assemble(n, m) {
    var slots = [];
    var deck = m.cards ? m.cards.map(function (c) { return c.id; }).sort(function () { return Math.random() - 0.5; }) : null;
    if (deck && deck.join() === m.need.join()) deck.reverse();
    function findPiece(id) { if (m.cards) { var c = m.cards.filter(function (x) { return x.id === id; })[0]; if (c) return c; } return findPieceAny(id); }
    var mixed = null;   // RPG v3: ordered puzzles show your collected pieces shuffled, never in the answer order
    function pouch() {
      if (deck || !m.ordered) return deck || pouchBag();
      var b = pouchBag();
      if (!mixed || mixed.length !== b.length || b.some(function (x) { return mixed.indexOf(x) < 0; })) { mixed = shuffle(b); if (mixed.length > 1 && mixed.join() === m.need.slice(0, mixed.length).join()) mixed.reverse(); }
      return mixed;
    }
    function draw() {
      var spare = pouch().filter(function (id) { return slots.indexOf(id) < 0; });
      open('<span class="tag">Mission</span><h2>' + esc(m.title) + '</h2>' +
        '<p class="q-text">' + esc(m.prompt) + '</p>' +
        '<div class="slots' + (m.ordered ? ' ordered' : '') + (m.cards ? ' cards' : '') + '">' + m.need.map(function (x, i) {
          return '<button class="slot' + (slots[i] ? ' full' : '') + '" data-i="' + i + '" aria-label="Slot ' + (i + 1) + (slots[i] ? ': ' + esc(findPiece(slots[i]).name) + '. Tap to take it out' : ', empty') + '">' + (slots[i] ? esc(findPiece(slots[i]).label) : (m.ordered ? (i + 1) : '?')) + '</button>';
        }).join(m.ordered ? '<span class="arrow" aria-hidden="true">→</span>' : '') + '</div>' +
        (m.ordered ? '<p class="muted small">' + esc(m.orderHint || 'In order, left to right.') + ' Tap a slot to take a piece back out.</p>' : '') +
        '<p><b>Your pieces</b></p><div class="pieces">' + (spare.length ? spare.map(function (id) { return '<button class="piece" data-id="' + esc(id) + '"><b>' + esc(findPiece(id).label) + '</b> ' + esc(findPiece(id).name) + '</button>'; }).join('') : '<span class="muted">' + (pouch().length ? 'All in the slots.' : 'You haven’t found any pieces yet.') + '</span>') + '</div>' +
        (!m.cards && pouch().length < m.need.length ? '<p class="muted">You need ' + m.need.length + ' pieces and you’re carrying ' + pouch().length + '. Look for glowing orbs around the island.</p>' : '') +
        '<div id="nudge"></div><div class="row"><button class="btn" id="check"' + (slots.filter(Boolean).length === m.need.length ? '' : ' disabled') + '>Check</button><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $$('.piece').forEach(function (b) { b.onclick = function () { var i = 0; while (slots[i]) i++; if (i < m.need.length) { slots[i] = b.dataset.id; draw(); } }; });
      $$('.slot').forEach(function (b) { b.onclick = function () { slots[+b.dataset.i] = null; draw(); }; });
      $('#ok').onclick = close;
      $('#check').onclick = function () {
        var right = m.ordered ? slots.join() === m.need.join() : slots.slice().sort().join() === m.need.slice().sort().join();
        if (!right) { slots = []; draw(); loseHeart($('.slots'), m.crew, m.hint); return; }
        if (!m.then) return missionDone(n);
        open('<span class="tag">Mission · last step</span><h2>' + esc(m.title) + '</h2><p class="good">Yes, that works.</p><p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>');
        wireChoices(m.then, m.crew, function () { setTimeout(function () { missionDone(n); }, calm ? 300 : 700); });
      };
    }
    draw();
  }

  /* punnett: fill in a grid by tapping the boxes.
       m.p1, m.p2   the parents' genotypes, e.g. 'Bb' and 'bb'
       m.gametes    true = only fill in the gametes each parent can make (meiosis splits the pair)
       m.given      box numbers (0-3) filled in already, as a worked example
       m.key        { B: 'purple', b: 'white' } shown under the grid. m.then = a follow-up question */
  /* vocab: match each word to its meaning. m.pairs [[word, meaning], …]. Tap a word, then its meaning. */
  function vocabMission(n, m) {
    var left = shuffle(m.pairs.map(function (p, i) { return i; })), right = shuffle(m.pairs.map(function (p, i) { return i; })), got = {}, pick = null;
    function draw(note) {
      open('<span class="tag">Mission · ' + Object.keys(got).length + ' of ' + m.pairs.length + ' matched</span><h2>' + esc(m.title) + '</h2><p class="q-text">' + esc(m.prompt) + '</p>' +
        '<div class="vmatch"><div class="vcol">' + left.map(function (i) { return '<button class="choice vword' + (got[i] ? ' right' : pick === i ? ' picked' : '') + '" data-i="' + i + '"' + (got[i] ? ' disabled' : '') + '>' + esc(m.pairs[i][0]) + '</button>'; }).join('') + '</div>' +
        '<div class="vcol">' + right.map(function (i) { return '<button class="choice vmean' + (got[i] ? ' right' : '') + '" data-i="' + i + '"' + (got[i] ? ' disabled' : '') + '>' + esc(m.pairs[i][1]) + '</button>'; }).join('') + '</div></div>' +
        '<div id="nudge">' + (note || '') + '</div><div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $('#ok').onclick = close;
      $$('.vword:not([disabled])').forEach(function (b) { b.onclick = function () { pick = +b.dataset.i; sfx('pop'); draw(); }; });
      $$('.vmean:not([disabled])').forEach(function (b) {
        b.onclick = function () {
          if (pick == null) return draw('<p class="muted">Tap a word on the left first.</p>');
          var i = +b.dataset.i, w = m.pairs[pick][0];
          tally({ q: m.title + ': ' + w, topic: m.topic || 'Vocabulary', pick: m.pairs[i][1] }, i === pick);
          if (i !== pick) { var keep = pick; pick = null; draw(); loseHeart($('#nudge'), m.crew, 'Not “' + w + '”. ' + (m.hint || 'Read both again: which meaning fits that word exactly?')); return; }
          got[i] = true; pick = null; sfx('pop');
          if (Object.keys(got).length < m.pairs.length) return draw('<p class="good">Yes: ' + esc(w) + '.</p>');
          toForm(m.title, 'all ' + m.pairs.length + ' matched');
          if (!m.then) return missionDone(n);
          open('<span class="tag">Mission · last step</span><h2>' + esc(m.title) + '</h2><p class="good">All matched.</p><p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>');
          wireChoices(m.then, m.crew, function () { setTimeout(function () { missionDone(n); }, calm ? 300 : 700); });
        };
      });
    }
    draw();
  }
  /* a run of Punnett crosses (m.crosses [{ p1, p2 }, …]): fill every box, then one question about what the square
     shows. The questions are worked out from the square itself, so new crosses need no new text. m.key (e.g.
     { P: 'purple', p: 'white' }) adds questions about what the offspring look like. */
  function crossMission(n, m) {
    var N = m.crosses.length;
    function step(i) {
      if (i >= N) return missionDone(n);
      var c = m.crosses[i], A = c.p1.split(''), Pp = c.p2.split('');
      var big = A.concat(Pp).filter(function (x) { return x === x.toUpperCase(); })[0] || A[0].toUpperCase(), small = big.toLowerCase();
      var grid = [[A[0], Pp[0]], [A[1], Pp[0]], [A[0], Pp[1]], [A[1], Pp[1]]].map(function (g) { return g[0] === g[1] ? g[0] + g[1] : big + small; });
      var count = function (f) { return grid.filter(f).length; }, opts = ['0 of 4', '1 of 4', '2 of 4', '3 of 4', '4 of 4'];
      var kinds = m.key ? ['look', 'het', 'hom'] : ['het', 'hom', 'small'], k = kinds[i % kinds.length], q, ans;
      if (k === 'het') { q = 'How many of the 4 boxes are heterozygous (' + big + small + ')?'; ans = count(function (g) { return g === big + small; }); }
      else if (k === 'hom') { q = 'How many of the 4 boxes are homozygous (' + big + big + ' or ' + small + small + ')?'; ans = count(function (g) { return g !== big + small; }); }
      else if (k === 'small') { q = 'How many of the 4 boxes are ' + small + small + '?'; ans = count(function (g) { return g === small + small; }); }
      else { q = 'How many of the 4 offspring could have ' + m.key[big] + ' flowers?'; ans = count(function (g) { return g.indexOf(big) >= 0; }); }
      var then = { q: q, c: opts.slice(), a: ans, hint: 'Count the boxes in your square, one by one.', topic: m.topic || 'Punnett squares' };
      punnettMission(n, Object.assign({}, m, c, { crosses: null, given: [], title: m.title + ' · cross ' + (i + 1) + ' of ' + N, prompt: (c.prompt || 'Parent 1 is ' + c.p1 + ', parent 2 is ' + c.p2 + '. Fill in all four boxes.'), then: then }), function () { step(i + 1); });
    }
    step(0);
  }
  function punnettMission(n, m, onDone) {
    var fin = function () { if (onDone) onDone(); else missionDone(n); };
    var A = m.p1.split(''), P = m.p2.split('');
    var big = A.concat(P).filter(function (c) { return c === c.toUpperCase(); })[0] || A[0].toUpperCase(), small = big.toLowerCase();
    var geno = function (a, b) { return a === b ? a + b : big + small; };
    var answer = m.gametes ? A.concat(P) : [geno(A[0], P[0]), geno(A[1], P[0]), geno(A[0], P[1]), geno(A[1], P[1])];
    var opts = m.gametes ? [big, small] : [big + big, big + small, small + small];
    var given = m.given || [];
    var fresh = function () { return answer.map(function (v, i) { return given.indexOf(i) >= 0 ? v : ''; }); };
    var boxes = fresh();
    function cell(i) {
      var fixed = given.indexOf(i) >= 0;
      return '<button class="pcell' + (fixed ? ' fixed' : '') + '" data-i="' + i + '"' + (fixed ? ' disabled' : '') + ' aria-label="Box ' + (i + 1) + ': ' + (boxes[i] || 'empty') + (fixed ? ', filled in for you' : '. Tap to change') + '">' + esc(boxes[i] || '?') + '</button>';
    }
    function draw() {
      var grid = m.gametes
        ? '<div class="pgam"><div><b>Parent 1 · ' + esc(m.p1) + '</b><div class="prow">' + cell(0) + cell(1) + '</div></div><div><b>Parent 2 · ' + esc(m.p2) + '</b><div class="prow">' + cell(2) + cell(3) + '</div></div></div>'
        : '<table class="punnett"><tr><th></th><th>' + esc(A[0]) + '</th><th>' + esc(A[1]) + '</th></tr><tr><th>' + esc(P[0]) + '</th><td>' + cell(0) + '</td><td>' + cell(1) + '</td></tr><tr><th>' + esc(P[1]) + '</th><td>' + cell(2) + '</td><td>' + cell(3) + '</td></tr></table>' +
          '<p class="muted small">Parent 1 (' + esc(m.p1) + ') across the top, parent 2 (' + esc(m.p2) + ') down the side.</p>';
      open('<span class="tag">Mission</span><h2>' + esc(m.title) + '</h2><p class="q-text">' + esc(m.prompt) + '</p>' + grid +
        (m.key ? '<p class="muted small">' + Object.keys(m.key).map(function (k) { return '<b>' + esc(k) + '</b> = ' + esc(m.key[k]); }).join(' · ') + '</p>' : '') +
        '<p class="muted small">Tap a box to change it.</p><div id="nudge"></div>' +
        '<div class="row"><button class="btn" id="check"' + (boxes.every(Boolean) ? '' : ' disabled') + '>Check</button><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $$('.pcell').forEach(function (b) { b.onclick = function () { var i = +b.dataset.i; boxes[i] = opts[(opts.indexOf(boxes[i]) + 1) % opts.length]; sfx('pop'); draw(); var nb = $('.pcell[data-i="' + i + '"]'); if (nb) nb.focus(); }; });
      $('#ok').onclick = close;
      $('#check').onclick = function () {
        var sorted = function (a) { return a.slice().sort().join(); };
        var right = m.gametes ? sorted(boxes.slice(0, 2)) === sorted(A) && sorted(boxes.slice(2)) === sorted(P) : boxes.join() === answer.join();
        if (!right) { boxes = fresh(); draw(); loseHeart($('#nudge'), m.crew, m.hint); return; }
        toForm(m.title, (m.gametes ? 'gametes: ' : 'grid: ') + boxes.join(' '));
        if (!m.then) return fin();
        open('<span class="tag">Mission · last step</span><h2>' + esc(m.title) + '</h2><p class="good">Yes, that’s right: ' + esc(boxes.join(', ')) + '.</p><p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>');
        wireChoices(m.then, m.crew, function () { setTimeout(fin, calm ? 300 : 700); });
      };
    }
    draw();
  }

  /* dragcross: a Punnett square you build by dragging (Dillon, 11 Dec 2026: "pick up and drop objects in the
     correct place, 4 places for the genotypes, and percentages"). Step 1: drag a seed tile into each of the 4 boxes.
     Step 2: drag percentage tags onto each genotype and each phenotype. Tap a tile, then a box, also works (no mouse).
       m.p1, m.p2   the parents, e.g. 'Pp' and 'Pp'
       m.key        { P: 'purple', p: 'white' }: the dominant letter's phenotype first
       m.extra      decoy tiles for step 1 (default: the single letters)
       m.then       optional follow-up question */
  function dragCross(n, m) {
    var A = m.p1.split(''), P = m.p2.split('');
    var big = A.concat(P).filter(function (c) { return c === c.toUpperCase(); })[0] || A[0].toUpperCase(), small = big.toLowerCase();
    var geno = function (a, b) { return a === b ? a + b : big + small; };
    var answer = [geno(A[0], P[0]), geno(A[1], P[0]), geno(A[0], P[1]), geno(A[1], P[1])];
    var kinds = [big + big, big + small, small + small];
    var pct = function (g) { return answer.filter(function (x) { return x === g; }).length * 25; };
    var dom = (m.key && m.key[big]) || 'dominant', rec = (m.key && m.key[small]) || 'recessive';
    var phen = [[dom, answer.filter(function (x) { return x.indexOf(big) >= 0; }).length * 25], [rec, pct(small + small)]];
    var step = 1, put = {}, sel = null;
    var tiles1 = shuffle(kinds.concat(m.extra || [big, small]));   // seed stamps: each one can be used as often as needed, plus decoys
    var tags = ['0%', '25%', '50%', '75%', '100%'];
    var zones = function () { return step === 1 ? [0, 1, 2, 3] : kinds.map(function (g) { return 'g' + g; }).concat(['p0', 'p1']); };
    var want = function (z) { return step === 1 ? answer[z] : z.charAt(0) === 'g' ? pct(z.slice(1)) + '%' : phen[+z.slice(1)][1] + '%'; };
    function dz(z, label) { var v = put[z]; return '<button class="dz' + (v != null ? ' full' : '') + '" data-z="' + z + '" aria-label="' + esc(label) + (v != null ? ': ' + esc(v) + '. Tap to take it out' : ', empty') + '">' + esc(v != null ? v : '?') + '</button>'; }
    function tray() {
      var list = step === 1 ? tiles1 : tags;
      return '<div class="tray">' + list.map(function (t, i) {
        return '<button class="chip' + (step === 1 ? ' seed' : ' tagchip') + (sel === t ? ' sel' : '') + '" data-t="' + esc(t) + '" data-k="' + i + '">' + esc(t) + '</button>';
      }).join('') + '</div>';
    }
    function draw() {
      var body = step === 1
        ? '<table class="punnett"><tr><th></th><th>' + esc(A[0]) + '</th><th>' + esc(A[1]) + '</th></tr><tr><th>' + esc(P[0]) + '</th><td>' + dz(0, 'Box 1') + '</td><td>' + dz(1, 'Box 2') + '</td></tr><tr><th>' + esc(P[1]) + '</th><td>' + dz(2, 'Box 3') + '</td><td>' + dz(3, 'Box 4') + '</td></tr></table>' +
          '<p class="muted small">Parent 1 (' + esc(m.p1) + ') across the top, parent 2 (' + esc(m.p2) + ') down the side. Drag a seed tile into each box (or tap a tile, then a box). A tile can be used more than once.</p>'
        : '<table class="punnett mini"><tr><td>' + answer.slice(0, 2).map(esc).join('</td><td>') + '</td></tr><tr><td>' + answer.slice(2).map(esc).join('</td><td>') + '</td></tr></table>' +
          '<div class="pctrows"><p><b>Genotypes</b></p>' + kinds.map(function (g) { return '<div class="pctrow"><span>' + esc(g) + '</span>' + dz('g' + g, g + ' percentage') + '</div>'; }).join('') +
          '<p><b>Phenotypes</b></p>' + phen.map(function (p, i) { return '<div class="pctrow"><span>' + esc(p[0]) + '</span>' + dz('p' + i, p[0] + ' percentage') + '</div>'; }).join('') + '</div>' +
          '<p class="muted small">Drag a percentage tag onto each line (or tap a tag, then a box). A tag can be used more than once.</p>';
      open('<span class="tag">Mission · step ' + step + ' of 2</span><h2>' + esc(m.title) + '</h2><p class="q-text">' + esc(step === 1 ? m.prompt : (m.prompt2 || 'Now the odds. What percentage of the offspring should have each genotype, and each phenotype?')) + '</p>' + body +
        (m.key ? '<p class="muted small">' + Object.keys(m.key).map(function (k) { return '<b>' + esc(k) + '</b> = ' + esc(m.key[k]); }).join(' · ') + '</p>' : '') +
        tray() + '<div id="nudge"></div><div class="row"><button class="btn" id="check"' + (zones().every(function (z) { return put[z] != null; }) ? '' : ' disabled') + '>Check</button><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $('#ok').onclick = close;
      $$('.dz').forEach(function (b) { b.onclick = function () { var z = b.dataset.z; if (sel != null) { drop(z, sel); } else if (put[z] != null) { put[z] = null; draw(); } }; });
      $$('.chip').forEach(function (c) {
        c.onclick = function () { sel = sel === c.dataset.t ? null : c.dataset.t; draw(); };
        c.addEventListener('pointerdown', function (e) { drag(e, c); });
      });
      $('#check').onclick = check;
    }
    function drop(z, t) { if (z == null) return; put[z] = t; sel = null; sfx('pop'); draw(); }
    // pointer drag (mouse, finger or pen): a ghost tile follows the pointer; let go over a box to drop it there
    function drag(e, c) {
      if (e.button) return; var sx = e.clientX, sy = e.clientY, g = null, t = c.dataset.t;
      var move = function (ev) {
        if (!g && Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) < 6) return;
        if (!g) { g = c.cloneNode(true); g.classList.add('ghost'); document.body.appendChild(g); c.classList.add('lifted'); }
        g.style.left = ev.clientX + 'px'; g.style.top = ev.clientY + 'px';
        $$('.dz').forEach(function (d) { d.classList.remove('over'); }); var o = under(ev); if (o) o.classList.add('over');
      };
      var up = function (ev) {
        document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
        if (!g) return; g.remove(); c.classList.remove('lifted'); var o = under(ev); c.onclick = null;
        setTimeout(function () { if (o) drop(o.dataset.z, t); else draw(); }, 0);
      };
      document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
    }
    function under(ev) { var el = document.elementFromPoint(ev.clientX, ev.clientY); return el && el.closest ? el.closest('.dz') : null; }
    function check() {
      var wrong = zones().filter(function (z) { return String(put[z]) !== String(want(z)); });
      if (wrong.length) {
        wrong.forEach(function (z) { put[z] = null; }); draw();
        loseHeart($('#nudge'), m.crew, step === 1 ? (m.hint || 'Each box takes the allele above it and the allele beside it. Dominant letter first.') : (m.hint2 || 'Each box is 25%. Count the boxes for each genotype, then add up every box with at least one ' + big + '.'));
        return;
      }
      if (step === 1) { toForm(m.title, 'grid: ' + answer.join(' ')); step = 2; put = {}; sel = null; sfx('pop'); return draw(); }
      toForm(m.title + ' (percentages)', zones().map(function (z) { return (z.charAt(0) === 'g' ? z.slice(1) : phen[+z.slice(1)][0]) + ' ' + put[z]; }).join(', '));
      if (!m.then) return missionDone(n);
      open('<span class="tag">Mission · last step</span><h2>' + esc(m.title) + '</h2><p class="good">Spot on: ' + phen.map(function (p) { return p[1] + '% ' + esc(p[0]); }).join(', ') + '.</p><p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>');
      wireChoices(m.then, m.crew, function () { setTimeout(function () { missionDone(n); }, calm ? 300 : 700); });
    }
    draw();
  }

  /* key: identify mystery organisms with a dichotomous key, one two-way choice at a time.
       m.key        { start: 'k1', k1: [['Has feathers', '=Pavo muticus'], ['No feathers', 'k2']], k2: … }
                    each step is two choices; a choice leads to another step id, or to an answer starting with '='
       m.creatures  [{ name: 'Creature A', desc: 'what it looks like', is: 'Panthera tigris' }]
       m.then       a follow-up question once every creature is identified */
  function keyMission(n, m) {
    var c = 0, at = m.key.start, trail = [];
    function leads(node, target) { if (node.charAt(0) === '=') return node.slice(1) === target; return m.key[node].some(function (o) { return leads(o[1], target); }); }
    function draw(note) {
      var cr = m.creatures[c], opts = m.key[at], num = Object.keys(m.key).filter(function (k) { return k !== 'start'; }).indexOf(at) + 1;
      open('<span class="tag">Mission · creature ' + (c + 1) + ' of ' + m.creatures.length + '</span><h2>' + esc(m.title) + '</h2>' +
        '<div class="kcard"><b>' + esc(cr.name) + '</b><p>' + esc(cr.desc) + '</p></div>' +
        (trail.length ? '<p class="muted small">So far: ' + trail.map(esc).join(' → ') + '</p>' : '') +
        '<p class="q-text">Step ' + num + ' of the key. Which is true?</p><div class="choices">' +
        opts.map(function (o, i) { return '<button class="choice kopt" data-i="' + i + '"' + (leads(o[1], cr.is) ? ' data-right="1"' : '') + '>' + num + (i ? 'b' : 'a') + '. ' + esc(o[0]) + '</button>'; }).join('') + '</div>' +
        '<div id="nudge">' + (note || '') + '</div><div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $('#ok').onclick = close;
      $$('.kopt').forEach(function (b) {
        b.onclick = function () {
          var o = opts[+b.dataset.i];
          if (!b.dataset.right) { b.classList.add('wrong'); b.disabled = true; loseHeart(b, m.crew, m.hint || 'Read the description again. Which half of the step matches it?'); return; }
          trail.push(o[0]); sfx('pop');
          if (o[1].charAt(0) !== '=') { at = o[1]; return draw(); }
          toForm(m.title + ' · ' + cr.name, 'identified as ' + cr.is + ' via ' + trail.join(' → '));
          var done = cr.name + ' is ' + cr.is + '.';
          c++; at = m.key.start; trail = [];
          if (c < m.creatures.length) return draw('<p class="good">Identified: ' + esc(done) + ' Next creature.</p>');
          if (!m.then) return missionDone(n);
          open('<span class="tag">Mission · last step</span><h2>' + esc(m.title) + '</h2><p class="good">All ' + m.creatures.length + ' identified. ' + esc(done) + '</p><p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>');
          wireChoices(m.then, m.crew, function () { setTimeout(function () { missionDone(n); }, calm ? 300 : 700); });
        };
      });
    }
    draw();
  }

  /* evidence (Forensic Point, 16 Dec 2026): look at the evidence, then answer its questions one by one.
     m.gel = { rows: 8, lanes: [{ label, bands: [row numbers, 1 = largest piece] }] } draws a DNA gel (wells at the
     negative end, small pieces furthest down); m.table = { head, rows } shows a table; both stay on screen for
     every question. m.qs = [{ q, c, a, hint }]. Works with neither, as a plain run of case questions. */
  function gelSvg(g) {
    var L = g.lanes, rows = g.rows || 8, lw = 64, gap = 14, left = 76, top = 34, rh = 22, W = left + L.length * (lw + gap) + 10, H = top + rows * rh + 30;
    var o = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;max-width:' + W + 'px;display:block;margin:6px auto" role="img" aria-label="DNA gel: ' + esc(L.map(function (l) { return l.label + ' bands ' + l.bands.join(', '); }).join('; ')) + '">';
    o += '<rect x="' + (left - 8) + '" y="' + (top - 14) + '" width="' + (W - left) + '" height="' + (rows * rh + 24) + '" rx="8" fill="#1d2b4f" stroke="#1a1630" stroke-width="2"/>';
    o += '<text x="' + (left - 14) + '" y="' + (top - 2) + '" font-size="13" font-weight="bold" fill="#ff6f61" text-anchor="end">−</text><text x="' + (left - 14) + '" y="' + (top + rows * rh + 4) + '" font-size="13" font-weight="bold" fill="#5aa9ff" text-anchor="end">+</text>';
    for (var r = 1; r <= rows; r++) o += '<text x="' + (left - 26) + '" y="' + (top + (r - 1) * rh + 15) + '" font-size="10" fill="#6b6788" text-anchor="end">' + r + (r === 1 ? ' big' : r === rows ? ' small' : '') + '</text>';
    L.forEach(function (l, i) {
      var x = left + i * (lw + gap);
      o += '<rect x="' + (x + 6) + '" y="' + (top - 10) + '" width="' + (lw - 12) + '" height="6" fill="#0b1226"/>';
      l.bands.forEach(function (b) { o += '<rect x="' + (x + 4) + '" y="' + (top + (b - 1) * rh + 5) + '" width="' + (lw - 8) + '" height="9" rx="3" fill="' + (l.col || (i ? '#7fe0f0' : '#ffd35c')) + '"/>'; });
      o += '<text x="' + (x + lw / 2) + '" y="' + (H - 4) + '" font-size="11" font-weight="bold" fill="currentColor" text-anchor="middle">' + esc(l.label) + '</text>';
    });
    return o + '</svg>';
  }
  function evidenceMission(n, m) {
    var show = function () { return (m.gel ? gelSvg(m.gel) : '') + (m.table ? tableHtml(m.table) : ''); };
    open('<span class="tag">Mission · ' + esc(m.topic || 'evidence') + '</span><h2>' + esc(m.title) + '</h2>' +
      '<p class="q-text">' + esc(m.prompt) + '</p>' + show() + (m.note ? '<p class="muted small">' + esc(m.note) + '</p>' : '') +
      '<div class="row"><button class="btn" id="evGo">' + esc(m.go || 'I’ve looked: questions') + '</button><button class="btn ghost" id="ok" data-close>Later</button></div>');
    $('#ok').onclick = close;
    $('#evGo').onclick = function () { ask(0); };
    function ask(i) {
      var Q = m.qs[i]; if (!Q) return missionDone(n);
      Q.topic = Q.topic || m.topic;
      open('<span class="tag">Mission · question ' + (i + 1) + ' of ' + m.qs.length + '</span><h2>' + esc(m.title) + '</h2>' + show() +
        '<p class="q-text">' + esc(Q.q) + '</p>' + choicesHtml(Q.c) + '<div id="nudge"></div><div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $('#ok').onclick = close;
      wireChoices(Q, m.crew, function () { if (Q.fact) $('#nudge').innerHTML = '<p class="good">' + esc(Q.fact) + '</p>'; setTimeout(function () { ask(i + 1); }, calm ? 300 : Q.fact ? 1800 : 700); });
    }
  }

  /* forge: build an ionic compound atom by atom from the elements you've found. The charges have to cancel.
     Any balanced metal + non-metal pair works and goes in your backpack; the mission wants the compounds on its order list. */
  function forgeMission(n, m) {
    var tray = [], msg = '', msgCls = '';
    function counts() { var c = {}; tray.forEach(function (id) { c[id] = (c[id] || 0) + 1; }); return c; }
    function formula(c, ids) { return ids.map(function (id) { return id + (c[id] > 1 ? SUB[c[id]] || c[id] : ''); }).join(''); }
    function orderDone(o) { return SAVE.items.some(function (i) { return i.indexOf('(' + o.formula + ')') >= 0; }); }
    function draw() {
      var c = counts(), ids = Object.keys(c).sort(function (a, b) { return (findPiece(b).charge || 0) - (findPiece(a).charge || 0); });
      var els = st.bag.map(findPiece).filter(function (p) { return p.charge != null; });
      open('<span class="tag">Forge</span><h2>' + esc(m.title) + '</h2><p>' + esc(m.prompt) + '</p>' +
        '<ul class="orders">' + m.orders.map(function (o) { return '<li class="' + (orderDone(o) ? 'done' : '') + '"><b>' + esc(o.name) + '</b> <span class="muted">' + esc(o.use) + '</span></li>'; }).join('') + '</ul>' +
        '<div class="forge">' +
        '<div class="tray" aria-label="Atoms in the forge">' + (tray.length ? tray.map(function (id, i) { var p = findPiece(id); return '<button class="atom ' + (p.charge > 0 ? 'pos' : 'neg') + '" data-i="' + i + '" aria-label="' + esc(p.name) + ', tap to take out">' + esc(ion(p)) + '</button>'; }).join('') : '<span class="muted">Tap elements below to drop atoms in.</span>') + '</div>' +
        '<p class="preview">' + (tray.length ? 'In the forge: <b>' + esc(formula(c, ids)) + '</b> · total charge <b>' + (function () { var q = 0; tray.forEach(function (id) { q += findPiece(id).charge || 0; }); return (q > 0 ? '+' : '') + q; })() + '</b>' : '') + '</p>' +
        '</div>' +
        '<p><b>Your element pouch</b></p><div class="pieces">' + (els.length ? els.map(function (p) { return '<button class="piece el" data-id="' + esc(p.id) + '"' + (tray.length >= 5 ? ' disabled' : '') + '><b>' + esc(ion(p)) + '</b> ' + esc(p.name) + '<small>' + esc(p.info || '') + '</small></button>'; }).join('') : '<span class="muted">Empty. Find glowing element orbs around the island.</span>') + '</div>' +
        '<p id="forgeMsg" class="' + msgCls + '" aria-live="polite">' + msg + '</p><div id="nudge"></div>' +
        '<div class="row"><button class="btn" id="fire"' + (tray.length ? '' : ' disabled') + '>🔥 Fire the forge</button><button class="btn ghost" id="clear"' + (tray.length ? '' : ' disabled') + '>Empty</button><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $$('.el').forEach(function (b) { b.onclick = function () { if (tray.length < 5) { tray.push(b.dataset.id); msg = ''; draw(); } }; });
      $$('.atom').forEach(function (b) { b.onclick = function () { tray.splice(+b.dataset.i, 1); msg = ''; draw(); }; });
      $('#clear').onclick = function () { tray = []; msg = ''; draw(); };
      $('#ok').onclick = close;
      $('#fire').onclick = function () { fire(c, ids); };
    }
    function fail(text, heart, hint) {
      msg = esc(text); msgCls = 'bad'; tray = []; draw();
      if (heart) loseHeart($('.forge'), m.crew, hint || m.hint);
    }
    function fire(c, ids) {
      var ps = ids.map(findPiece);
      if (ids.length < 2) return fail('One element on its own has nothing to bond with. Add a second element.', false);
      if (ids.length > 2) return fail('Keep it to two elements: one metal and one non-metal.', false);
      var metals = ps.filter(function (p) { return p.metal; });
      if (metals.length === 2) return fail('Two metals don’t make an ionic compound.', true, 'Metal with metal mixes into an alloy held by metallic bonding. An ionic bond needs one atom to give electrons and the other to take them.');
      var nc = (ps.filter(function (p) { return !p.charge; })[0] || {}).name;
      if (nc) return fail('It fizzles. ' + nc.charAt(0).toUpperCase() + nc.slice(1) + ' won’t form a simple ion here.', true, 'Carbon would have to gain or lose four electrons. It shares them instead, which is covalent bonding. Pick a non-metal that forms an ion.');
      if (metals.length === 0) return fail('Two non-metals: they’d share electrons, not swap them.', true, 'Sharing electrons is covalent bonding. The forge needs a metal to hand electrons over.');
      var q = 0; ids.forEach(function (id) { q += findPiece(id).charge * c[id]; });
      if (q !== 0) return fail('The charges don’t cancel: total ' + (q > 0 ? '+' : '') + q + '. The forge spits it out.', true, 'Add up the charges. Each positive ion needs enough negative ions to balance it, so the total is zero.');
      var g = function (a, b) { return b ? g(b, a % b) : a; }, k = g(c[ids[0]], c[ids[1]]);
      if (k > 1) return fail('It balances, but compounds use the smallest whole-number ratio. Try with fewer atoms.', false);
      var metal = metals[0], non = ps.filter(function (p) { return !p.metal; })[0];
      var f = formula(c, ids), name = metal.name.charAt(0).toUpperCase() + metal.name.slice(1) + ' ' + non.ide + ' (' + f + ')';
      tray = [];
      if (hasItem(name)) { msg = 'You already made ' + esc(name) + '. It’s in your backpack.'; msgCls = 'muted'; return draw(); }
      SAVE.items.push(name); persist(); st.xp += 5; hud();
      if (!calm) scene.cameras.main.flash(250, 255, 200, 69);
      var wanted = m.orders.filter(function (o) { return o.formula === f; })[0];
      toast('Forged ' + name + '. Into your backpack!');
      msg = '✓ Forged <b>' + esc(name) + '</b>' + (wanted ? '. That’s on the order list!' : '. Not on the order, but it’s a real compound, so it goes in your backpack.'); msgCls = 'good';
      if (m.orders.every(orderDone)) {
        if (!m.then) return missionDone(n);
        open('<span class="tag">Forge · last step</span><h2>' + esc(m.title) + '</h2><p class="good">Every order is forged.</p><p class="q-text">' + esc(m.then.q) + '</p>' + choicesHtml(m.then.c) + '<div id="nudge"></div>');
        return wireChoices(m.then, m.crew, function () { setTimeout(function () { missionDone(n); }, calm ? 300 : 700); });
      }
      draw();
    }
    draw();
  }

  /* spring: Hooke's law. Pick a mass; the platform drops by x = mg/k. Past the elastic limit the spring is ruined. */
  function springMission(n, m) {
    var P = 300, TOP = 20, L0 = 70, maxX = 0.26;   // P = pixels per metre in the drawing
    var ledgeY = TOP + L0 + m.target * P;
    function coil(len) { var d = 'M120 ' + TOP + ' L120 ' + (TOP + 6); var turns = 10; for (var i = 0; i < turns; i++) d += ' L' + (i % 2 ? 104 : 136) + ' ' + (TOP + 6 + (len - 12) * (i + 0.5) / turns); return d + ' L120 ' + (TOP + len - 6) + ' L120 ' + (TOP + len); }
    function svg() {
      return '<svg class="spring-rig" viewBox="0 0 320 210" role="img" aria-label="A spring hanging from a frame, with a platform under it and a ledge to the right">' +
        '<rect x="60" y="8" width="130" height="12" rx="3" fill="#7a4e2d"/>' +
        '<rect x="196" y="' + (ledgeY + 8) + '" width="124" height="80" fill="#8c8aa3"/><rect x="196" y="' + (ledgeY + 8) + '" width="124" height="5" fill="#b3b1c8"/>' +
        '<g><rect x="232" y="' + (ledgeY - 18) + '" width="26" height="26" rx="2" fill="#b98b2e" stroke="#1a1630" stroke-width="2"/><rect x="262" y="' + (ledgeY - 18) + '" width="26" height="26" rx="2" fill="#b98b2e" stroke="#1a1630" stroke-width="2"/></g>' +
        '<text x="258" y="' + (ledgeY + 34) + '" text-anchor="middle" font-size="12" fill="#1a1630" font-family="Readable">ledge</text>' +
        '<line x1="70" x2="196" y1="' + (ledgeY + 8) + '" y2="' + (ledgeY + 8) + '" stroke="#ffc845" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<path id="coil" d="' + coil(L0) + '" fill="none" stroke="#d7dbe6" stroke-width="3" stroke-linejoin="round"/>' +
        '<g id="plat"><rect x="72" y="' + (TOP + L0) + '" width="96" height="8" rx="2" fill="#9a6a3c" stroke="#1a1630" stroke-width="2"/><g id="mass"></g></g>' +
        '</svg>';
    }
    function show(mass, after) {
      var x = mass * m.g / m.k, over = x > m.limit, dx = Math.min(x, maxX) * P;
      var coilEl = $('#coil'), plat = $('#plat');
      coilEl.setAttribute('d', coil(L0 + dx)); coilEl.setAttribute('stroke', over ? '#ff6f61' : '#d7dbe6');
      plat.style.transform = 'translateY(' + dx + 'px)';
      $('#mass').innerHTML = '<rect x="100" y="' + (TOP + L0 - 26) + '" width="40" height="26" rx="3" fill="#3a3550" stroke="#1a1630" stroke-width="2"/><text x="120" y="' + (TOP + L0 - 9) + '" text-anchor="middle" font-size="11" fill="#fff" font-family="Readable">' + mass + ' kg</text>';
      setTimeout(after, calm ? 50 : 850);
    }
    function draw() {
      open('<span class="tag">Mission</span><h2>' + esc(m.title) + '</h2><p class="q-text">' + esc(m.prompt) + '</p>' + svg() +
        '<div class="masses">' + m.masses.map(function (x) { return '<button class="btn ghost mass" data-m="' + x + '">' + x + ' kg</button>'; }).join('') + '</div>' +
        '<p id="readout" class="readout" aria-live="polite"></p><div id="nudge"></div>' +
        '<div class="row"><button class="btn ghost" id="ok" data-close>Later</button></div>');
      $('#ok').onclick = close;
      $$('.mass').forEach(function (b) {
        b.onclick = function () {
          var mass = +b.dataset.m, F = Math.round(mass * m.g * 1000) / 1000, x = Math.round(F / m.k * 1000) / 1000;
          $$('.mass').forEach(function (q) { q.disabled = true; });
          show(mass, function () {
            var gap = Math.round((m.target - x) * 100);
            if (x > m.limit) {
              $('#readout').innerHTML = '<b>' + mass + ' kg</b> → weight ' + F + ' N → stretch ' + x + ' m. That’s past the elastic limit (' + m.limit + ' m). The coils are bent for good.';
              if (!loseHeart($('.spring-rig'), m.crew, 'Past the elastic limit the change is plastic: it won’t spring back. ' + m.hint)) {
                setTimeout(function () { var keep = $('#nudge').innerHTML; draw(); $('#nudge').innerHTML = keep; $('#readout').textContent = crewName(m.crew) + ' fits a spare spring. Try again.'; }, calm ? 600 : 1800);
              }
            } else if (Math.abs(x - m.target) > 1e-6) {
              $('#readout').innerHTML = '<b>' + mass + ' kg</b> → weight ' + F + ' N → stretch ' + x + ' m. The platform stops ' + Math.abs(gap) + ' cm ' + (gap > 0 ? 'above' : 'below') + ' the ledge.';
              if (!loseHeart(null, m.crew, m.hint)) $$('.mass').forEach(function (q) { q.disabled = false; });
            } else {
              $('#readout').innerHTML = '<b>' + mass + ' kg</b> → weight ' + F + ' N → stretch ' + x + ' m. Level with the ledge! The crates roll on.';
              $('#readout').className = 'readout good';
              setTimeout(function () { missionDone(n); }, calm ? 400 : 1300);
            }
          });
        };
      });
    }
    draw();
  }

  /* ---------- logbook stops: the game pauses for a real-world task (reading, process journal, a link) ---------- */
  // nothing with questions opens until the island's reading is done (the briefing crewmate hands it to you)
  function needsReading(foe) {
    if ((!island.reading || st.read) && !areaRead()) {
      var b2 = here().people.filter(function (p) { return p.briefing; })[0], who2 = b2 ? crewName(b2.crew) : 'the crew';
      talk('pip', foe ? ['Hold on! This is a whole new lesson in here.', 'Talk to ' + who2 + ' first and read what they hand you (the gold ! over their head).'] : ['I can’t read this yet. It’s about the new lesson in here.', 'Talk to ' + who2 + ' first. Look for the gold ! over their head.'], null);
      return true;
    }
    if (!island.reading || st.read) return false;
    var b = island.people.filter(function (p) { return p.briefing; })[0], who = b ? crewName(b.crew) : 'the crew';
    if (foe) talk('pip', ['Whoa, easy! Why would you want to hurt ' + (foe.kind && foe.kind !== 'fog' ? 'this poor defenceless ' + ({ mite: 'rust mite', crab: 'crab', bat: 'bat' }[foe.kind] || 'monster') : 'this poor defenceless fog') + '?', 'We don’t even know what we’re here for yet. Talk to ' + who + ' first' + (b ? ' (the gold ! over their head).' : '.')], null);
    else talk('pip', ['I can’t read this yet. None of it makes sense without the reading.', 'Talk to ' + who + ' first. ' + (b ? 'Look for the gold ! over their head.' : '')], null);
    return true;
  }
  function logStop(n) {
    if (needsReading()) return;
    var s = here().stops[n], done = st.done['s:' + s.id];
    // a question stays open for at least 30 seconds (V.stopSeconds) the first time: no Later button until then
    var left = done ? 0 : (quick ? 3 : Math.max(s.minSeconds || 0, s.ask ? (V.stopSeconds || 30) : 0));
    open('<span class="tag">Logbook stop' + (done ? ' · done' : '') + '</span><h2>' + esc(s.title) + '</h2>' +
      '<div class="task"><p>' + esc(s.task) + '</p></div>' + (s.tables || []).map(tableHtml).join('') +
      (s.link ? '<p><a class="btn ghost" href="' + esc(s.link) + '" target="_blank" rel="noopener">' + esc(s.linkLabel || 'Open the worksheet') + ' ↗</a></p>' : '') +
      (s.ask ? '<label for="ans"><b>' + esc(s.ask) + '</b></label>' + (s.frame ? '<p class="muted small">Start like this: ' + esc(s.frame) + '</p>' : '') + '<textarea id="ans" rows="4" maxlength="600">' + esc(SAVE.notes[s.id] || '') + '</textarea>' : '') +
      nameField() + '<p id="timer" class="muted" aria-live="polite"></p>' +
      '<div class="row"><button class="btn" id="done" disabled>' + (done ? 'Save' : 'Done') + '</button><button class="btn ghost" id="ok"' + (left > 0 ? ' hidden' : ' data-close') + '>Later</button></div>');
    var ans = $('#ans');
    function ready() {
      var t = $('#timer'); if (!t) return;
      var short = (s.ask && (!ans || ans.value.trim().length < (s.minChars || 5))) || ($('#who') && $('#who').value.trim().length < 2);
      t.textContent = left > 0 ? 'Take your time. You can finish or leave in ' + mmss(left) + '.' : (short ? 'Type your answer to finish.' : 'Done when you’re ready.');
      $('#done').disabled = left > 0 || short;
      if (left <= 0 && $('#ok').hidden) { $('#ok').hidden = false; $('#ok').setAttribute('data-close', ''); }
    }
    ready();
    if (left > 0) st.timer = setInterval(function () { left--; ready(); if (left <= 0) { clearInterval(st.timer); st.timer = null; } }, 1000);
    if (ans) ans.oninput = ready;
    if ($('#who')) $('#who').oninput = ready;
    $('#ok').onclick = close;
    $('#done').onclick = function () {
      if ($('#who')) SAVE.name = $('#who').value.trim().slice(0, 40);
      if (ans) { SAVE.notes[s.id] = ans.value.trim().slice(0, 600); toForm(s.title + ': ' + s.ask, SAVE.notes[s.id]); }
      var first = !st.done['s:' + s.id];
      st.done['s:' + s.id] = true; persist();
      scene.sprites['s' + n].setFrame(1);
      close();
      if (first) { st.xp += 10; toast('Logbook stop done. +10 renown.'); }
      hud(); checkBoss();
    };
  }

  /* ---------- Google Form: each answer also goes to the teacher's form, when the course names one (VOYAGE.form) ----------
     form: { action: 'https://docs.google.com/forms/d/e/…/formResponse', name: 'entry.1', island: 'entry.2', question: 'entry.3', answer: 'entry.4' }
     Sent quietly in the background; if it fails (offline, school filter) the answer is still in the result code. */
  function toForm(question, answer) {
    if (CLOUD) return logAnswer({ topic: 'Written / result', q: question, pick: answer, ok: null });   // game PIN players only; others save nothing
    var F = V.form; if (!F || !F.action || !window.fetch) return;
    var body = new URLSearchParams();
    body.append(F.name, SAVE.name || '?'); body.append(F.island, (V.grade ? 'MYP' + V.grade + ' · ' : '') + (island ? island.name + ' (lesson ' + island.lessons + ')' : '')); body.append(F.question, question); body.append(F.answer, answer);
    try { fetch(F.action, { method: 'POST', mode: 'no-cors', body: body }).catch(function () {}); } catch (e) {}
  }
  function nameField() { return !CLOUD && V.form && !SAVE.name ? '<label for="who"><b>Your class nickname</b> (the nickname your teacher gave your class, so your teacher can see this work)</label><input id="who" name="crewname" type="text" autocomplete="nickname" autocorrect="off" spellcheck="false" maxlength="40" placeholder="Class nickname">' : ''; }

  /* ---------- play-test feedback ---------- */
  function feedback() {
    open('<span class="tag">Play-test</span><h2>Tell us what you think</h2><p class="muted">Your answers travel inside your result code, so your teacher reads them with your work.</p>' +
      (V.feedback || []).map(function (f) {
        var v = SAVE.fb[f.id] || '';
        if (f.scale) {
          var r = ''; for (var i = 1; i <= f.scale; i++) r += '<label class="scale-btn"><input type="radio" name="' + esc(f.id) + '" value="' + i + '"' + (String(v) === String(i) ? ' checked' : '') + '><span>' + i + '</span></label>';
          return '<fieldset class="fb"><legend>' + esc(f.q) + '</legend><div class="scale">' + r + '</div></fieldset>';
        }
        return '<label class="fb" for="fb-' + esc(f.id) + '"><b>' + esc(f.q) + '</b></label><textarea id="fb-' + esc(f.id) + '" rows="2" maxlength="280">' + esc(v) + '</textarea>';
      }).join('') + nameField() +
      '<div class="row"><button class="btn" id="send">Save my feedback</button><button class="btn ghost" id="ok" data-close>Not now</button></div><div id="codeHere"></div>');
    $('#ok').onclick = close;
    $('#send').onclick = function () {
      (V.feedback || []).forEach(function (f) {
        if (f.scale) { var c = document.querySelector('input[name="' + f.id + '"]:checked'); if (c) SAVE.fb[f.id] = +c.value; }
        else { var t = $('#fb-' + f.id); if (t && t.value.trim()) SAVE.fb[f.id] = t.value.trim().slice(0, 280); }
      });
      if ($('#who') && $('#who').value.trim()) SAVE.name = $('#who').value.trim().slice(0, 40);
      persist();
      (V.feedback || []).forEach(function (f) { if (SAVE.fb[f.id] != null) toForm('Feedback: ' + f.q, String(SAVE.fb[f.id])); });
      $('#send').textContent = 'Saved. Thank you!';
      $('#codeHere').innerHTML = '<p>Now copy your result code and hand it in:</p>' + codeBox(); wireCopy();
    };
  }

  function toast(t) {
    $$('.toast').forEach(function (x) { x.remove(); });
    var d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d);
    say(t); setTimeout(function () { d.remove(); }, 4000);
  }

  /* Out of hearts: nothing is lost. Every monster you beat stays beaten, everything collected and made is kept,
     hearts and Fizz are full again, and you start again at the pier (Dillon, 7 Dec 2026). */
  function lost() {
    st.battle = null; saveRun();
    open('<span class="tag">Out of hearts</span><h2>' + (st.where === 'o' ? 'Back to the pier' : 'Back to the entrance') + '</h2><p>Nothing is lost. Every monster you beat stays beaten, and you keep your elements, sea glass, the things you made and your finished missions. Your hearts' + (SAVE.pal ? ' and Fizz are' : ' are') + ' full again.</p><p>Have another look at the reading, then carry on where you left off.</p>' +
      '<div class="row"><button class="btn" id="again">' + (st.where === 'o' ? 'Back to the pier' : 'Back to the entrance') + '</button>' + (island.reading ? '<button class="btn ghost" id="rd">Reading</button>' : '') + '</div>');
    $('#again').onclick = function () { restart(true); };
    if ($('#rd')) $('#rd').onclick = function () { reading(); $('#readDone').onclick = function () { restart(true); }; };
  }

  /* Last chance (Dillon, 8 Dec 2026): at zero hearts, one challenge question from this island. Right = back on your
     feet with one heart, right where you are. Wrong = back to the checkpoint (the pier, or the entrance of the room).
     One last chance per life, so it can't be used forever. */
  function lastChance() {
    if (st.rescued) return lost();
    var pool = [];
    areas().forEach(function (a) { a[1].fog.forEach(function (f) { if (f.q) pool.push(f); (f.more || []).forEach(function (m) { pool.push(m); }); }); });
    pool = pool.concat(island.quiz || [], (island.boss && island.boss.more) || []).filter(function (q) { return q.c && q.c.length > 1 && q.a != null; });
    if (!pool.length) return lost();
    var q = shuffle(pool)[0];
    st.battle = null;
    open('<span class="tag">Last chance</span><h2>Out of hearts! One question to stay on your feet</h2>' +
      '<p class="muted">Get it right and you keep going from here with one heart. Get it wrong and you go back to ' + (st.where === 'o' ? 'the pier' : 'this room’s entrance') + '. You won’t lose anything either way.</p>' +
      '<p class="q-text">' + esc(q.q) + '</p>' + choicesHtml(q.c) + '<div id="nudge"></div>');
    say('Out of hearts. Last chance: ' + q.q);
    $$('.choice').forEach(function (b) {
      b.onclick = function () {
        $$('.choice').forEach(function (x) { x.disabled = true; });
        tally(q, +b.dataset.k === q.a, +b.dataset.k);
        if (+b.dataset.k === q.a) {
          b.classList.add('right'); sfx('win');
          st.rescued = true; st.hearts = 1; hud(); saveRun();
          setTimeout(function () { close(); toast('Saved! You’re back on your feet with one heart. Next time you run out, it’s back to the checkpoint.'); }, calm ? 500 : 1000);
        } else {
          b.classList.add('wrong'); sfx('ouch');
          if (q.hint) $('#nudge').innerHTML = nudge(q.crew || 'pip', q.hint);
          setTimeout(lost, calm ? 1200 : 2200);
        }
      };
    });
  }

  function cleared() {
    st.finished = true; sfx('win');
    scene.tweens.add({ targets: [scene.fog].concat(scene.wisps), alpha: 0, duration: calm ? 300 : 1600 });
    var stars = st.lost === 0 ? 3 : st.lost <= 2 ? 2 : 1;
    SAVE.d[island.id] = Math.max(SAVE.d[island.id] || 0, stars);
    SAVE.x = (SAVE.x || 0) + st.xp; SAVE.g = (SAVE.g || 0) + st.glass;
    var gained = st.xp, glass = st.glass; st.xp = 0; st.glass = 0;
    delete SAVE.run[island.id];
    PROF.missed = PROF.missed || {}; areas().forEach(function (a) { a[1].challenges.forEach(function (c) { if (!owned(c.sp)) PROF.missed[c.sp] = true; }); });   // shows up in the crew shop
    var saved = persist(); cloudPush(true);   // a cleared island goes online straight away
    var acc = accuracy(island.id), A = SAVE.acc && SAVE.acc[island.id] || {};
    var byTopic = Object.keys(A).map(function (t) { var c = A[t]; return { t: t, pct: Math.round(100 * c[0] / (c[0] + c[1])), n: c[0] + c[1] }; }).sort(function (a, b) { return a.pct - b.pct; });
    toForm('ACCURACY · ' + island.name, (acc.pct == null ? 'no answers' : acc.pct + '% (' + acc.r + ' right, ' + acc.w + ' wrong)') + (byTopic.length ? ' · ' + byTopic.map(function (x) { return x.t + ' ' + x.pct + '%'; }).join(' · ') : ''));
    if (feedbackFor(island)) toForm('FEEDBACK · ' + island.name, feedbackFor(island));
    toForm('RESULT CODE · ' + island.name + ' cleared, ' + stars + ' star' + (stars > 1 ? 's' : ''), makeCode());   // the teacher gets it even if the student forgets to copy it
    var last = V.islands.every(function (i) { return SAVE.d[i.id]; });
    var next = idx + 1 < V.islands.length ? V.islands[idx + 1] : null;
    var starHtml = ''; for (var i = 0; i < 3; i++) starHtml += '<span class="star' + (i < stars ? ' on' : '') + '">★</span>';
    var ask = V.playtest && !Object.keys(SAVE.fb).length;
    setTimeout(function () {
      open('<span class="tag">Island cleared</span><h2>The fog lifts over ' + esc(island.name) + '</h2>' +
        '<div class="stars" role="img" aria-label="' + stars + ' of 3 stars">' + starHtml + '</div>' +
        '<p>' + (st.lost ? 'You lost ' + st.lost + ' heart' + (st.lost > 1 ? 's' : '') + '. Three stars means no hearts lost.' : 'Not a single heart lost.') + ' +' + gained + ' renown, +' + glass + ' sea glass.</p>' +
        (acc.pct != null ? '<p><b>Accuracy ' + acc.pct + '%</b>: ' + acc.r + ' right, ' + acc.w + ' wrong.' + (byTopic.length > 1 && byTopic[0].pct < 70 ? ' Worth another look: <b>' + esc(byTopic[0].t) + '</b> (' + byTopic[0].pct + '%).' : '') + '</p>' : '') +
        (feedbackFor(island) ? '<div class="nudge good-nudge">' + face('pip', 'happy') + '<p><b>Pip’s feedback:</b> ' + esc(feedbackFor(island)) + '</p></div>' : '') +
        (saved ? '' : '<p class="bad">This browser wouldn’t save. Keep the code below.</p>') +
        (ask ? '<div class="nudge good-nudge">' + face('pip', 'happy') + '<p><b>Pip:</b> You’re one of the first crews to sail this. Tell us what to fix and what to add. It takes two minutes.</p></div>' : '') +
        codeBox() +
        '<div class="row">' + (ask ? '<button class="btn" id="tell3">💬 Give feedback</button>' : '') +
        (next ? '<button class="btn' + (ask ? ' ghost' : '') + '" id="sail">Sail to ' + esc(next.name) + ' ▸</button>' : '') +
        '<button class="btn ghost" id="toChart">🗺 Sea chart</button><button class="btn ghost" id="again">Play again</button>' + trialButton(idx) + '</div>');
      wireCopy();
      if ($('#trial')) $('#trial').onclick = function () { starTrial(idx, chart); };
      if ($('#tell3')) $('#tell3').onclick = feedback;
      if ($('#sail')) $('#sail').onclick = function () { go(idx + 1); };
      $('#toChart').onclick = chart;
      $('#again').onclick = function () { restart(false); };
      hud();
    }, calm ? 300 : 1400);
  }

  // restart(true) = back to the pier after running out of hearts: monsters stay beaten. restart(false) = play the island again from scratch.
/* ---------- Star Trial + feedback (Dillon, 9 Dec 2026) ----------
     Stars: 3 = cleared with no hearts lost, 2 = lost 1 or 2, 1 = lost more. A cleared island with fewer than 3 stars
     can win one star back per Star Trial: 5 questions, the ones this student got wrong on this island first, the rest
     from the island's own questions and its extra bank (island.quiz). 4 of 5 right first try = +1 star. Every pick is
     counted like any other answer, so the class spreadsheet sees it. A missed question answered right in a trial
     stops counting as "still missed". */
  function qKey(q) { return hash('q|' + q.q).slice(0, 6); }
  function allQs(isl) {
    var out = [], seen = {};
    (function walk(x) { if (!x || typeof x !== 'object') return; if (Array.isArray(x)) return x.forEach(walk);
      if (typeof x.q === 'string' && Array.isArray(x.c) && typeof x.a === 'number' && !seen[x.q]) { seen[x.q] = 1; out.push(x); }
      Object.keys(x).forEach(function (k) { if (k !== 'reading') walk(x[k]); }); })(isl);
    return out;
  }
  function stillMissed(isl) { var qm = SAVE.qm || {}, qf = SAVE.qf || {}; return allQs(isl).filter(function (q) { var k = qKey(q); return qm[k] && !qf[k]; }); }
  function feedbackFor(isl) {
    var A = SAVE.acc && SAVE.acc[isl.id] || {}, T = Object.keys(A).map(function (t) { var c = A[t]; return { t: t, pct: Math.round(100 * c[0] / Math.max(1, c[0] + c[1])), n: c[0] + c[1] }; }).filter(function (x) { return x.n >= 2; });
    if (!T.length) return '';
    T.sort(function (a, b) { return b.pct - a.pct; });
    var best = T[0], weak = T.filter(function (x) { return x.pct < 75; }).sort(function (a, b) { return a.pct - b.pct; }), miss = stillMissed(isl).length;
    var lines = ['Strongest: ' + best.t + ' (' + best.pct + '%).'];
    if (weak.length && weak[0].t !== best.t) lines.push('Practise next: ' + weak.slice(0, 2).map(function (x) { return x.t + ' (' + x.pct + '%)'; }).join(' and ') + '.' + (isl.pages ? ' Read ' + isl.pages + ' again.' : ''));
    else lines.push('No weak spots on this island. Great work.');
    if (miss) lines.push(miss + ' question' + (miss > 1 ? 's' : '') + ' still to fix in a Star Trial.');
    return lines.join(' ');
  }
  function starTrial(n, back) {
    var isl = V.islands[n], keep = island; island = isl;
    var miss = shuffle(stillMissed(isl)), rest = shuffle(allQs(isl).filter(function (q) { return miss.indexOf(q) < 0; }));
    var Q = miss.slice(0, 5).concat(rest).slice(0, 5), i = 0, firstRight = 0, tried = false;
    var done = function () { island = keep; if (back) back(); };
    if (Q.length < 3) { done(); return toast('This island doesn’t have enough questions for a Star Trial yet.'); }
    function ask() {
      var q = Q[i]; tried = false;
      open('<span class="tag">⭐ Star Trial · ' + esc(isl.name) + '</span><h2>Question ' + (i + 1) + ' of ' + Q.length + '</h2>' +
        '<p class="muted small">Get 4 of 5 right first try to win a star back.' + (miss.indexOf(q) >= 0 ? ' <b>You missed this one before.</b>' : '') + '</p>' +
        '<p class="q-text">' + esc(q.q) + '</p>' + choicesHtml(q.c) + '<div id="nudge"></div>' +
        '<div class="row"><button class="btn ghost" id="quitTrial">Stop the trial</button></div>');
      $('#quitTrial').onclick = function () { close(); done(); };
      $$('.choice').forEach(function (b) {
        b.onclick = function () {
          var k = +b.dataset.k, right = k === q.a; tally(q, right, k);
          if (!right) { tried = true; b.classList.add('wrong'); b.disabled = true; sfx('ouch'); $('#nudge').innerHTML = '<p class="bad">Not quite. ' + esc(q.hint || 'Have another look.') + '</p>'; return; }
          b.classList.add('right'); $$('.choice').forEach(function (x) { x.disabled = true; }); sfx('pop');
          if (!tried) { firstRight++; SAVE.qf = SAVE.qf || {}; SAVE.qf[qKey(q)] = 1; persist(); }
          setTimeout(function () { i++; if (i < Q.length) ask(); else finish(); }, calm ? 300 : 700);
        };
      });
    }
    function finish() {
      var had = SAVE.d[isl.id] || 0, win = firstRight >= Math.min(4, Q.length - 1), now = win ? Math.min(3, had + 1) : had;
      SAVE.d[isl.id] = now; SAVE.trials = SAVE.trials || {}; SAVE.trials[isl.id] = (SAVE.trials[isl.id] || 0) + 1;
      persist(); cloudPush(true);
      toForm('STAR TRIAL · ' + isl.name, firstRight + ' of ' + Q.length + ' first try · stars ' + had + ' → ' + now);
      var starHtml = ''; for (var j = 0; j < 3; j++) starHtml += '<span class="star' + (j < now ? ' on' : '') + '">★</span>';
      open('<span class="tag">⭐ Star Trial</span><h2>' + (win && now > had ? 'You won a star back!' : win ? 'Perfect, and you already had 3 stars' : 'Not this time') + '</h2>' +
        '<div class="stars" role="img" aria-label="' + now + ' of 3 stars">' + starHtml + '</div>' +
        '<p>' + firstRight + ' of ' + Q.length + ' right first try.' + (win ? '' : ' You need 4. Every try is new questions, so have another go.') + '</p>' +
        (feedbackFor(isl) ? '<p class="muted">' + esc(feedbackFor(isl)) + '</p>' : '') +
        '<div class="row">' + (now < 3 ? '<button class="btn" id="again2">Try another Star Trial</button>' : '') + '<button class="btn ghost" id="ok">Done</button></div>');
      if (win && now > had) sfx('win');
      if ($('#again2')) $('#again2').onclick = function () { island = keep; starTrial(n, back); };
      $('#ok').onclick = function () { close(); done(); };
    }
    ask();
  }
  function trialButton(n) { var isl = V.islands[n], s = SAVE.d[isl.id] || 0; return s > 0 && s < 3 ? '<button class="btn" id="trial">⭐ Star Trial: win a star back</button>' : ''; }

  function restart(keep) {
    var k = keep ? st : null; if (!keep && island) { delete SAVE.run[island.id]; persist(); }
    $('#panel').hidden = true; st = keep ? resumeRun({ xp: k.xp, glass: k.glass, got: k.got, bag: k.bag, done: k.done, met: k.met, read: k.read, talked: k.talked, readLeft: k.readLeft, beaten: k.beaten, potions: k.potions, where: k.where }) : fresh();
    st.resumed = false; saveRun(); scene.scene.restart();
  }

  /* ---------- page wiring ---------- */
  var mode = params.get('mode') || (function () { try { return localStorage.getItem('tides:mode'); } catch (e) { return null; } })();
  if (mode === 'projector') root.classList.add('projector');
  function modeLabel() { $('#modeBtn span').textContent = root.classList.contains('projector') ? 'Night' : 'Projector'; }
  function toggleMode() { root.classList.toggle('projector'); try { localStorage.setItem('tides:mode', root.classList.contains('projector') ? 'projector' : 'night'); } catch (e) {} modeLabel(); }
  $('#modeBtn').onclick = toggleMode; modeLabel();
  function soundLabel() {
    $('#soundBtn').firstChild.textContent = muted ? '\u{1F507} ' : musicOff ? '\u{1F509} ' : '\u{1F3B5} ';
    $('#soundBtn span').textContent = muted ? 'Sound off' : musicOff ? 'No music' : 'Music on';
    $('#soundBtn').setAttribute('aria-label', muted ? 'Sound off. Press for music and sound.' : musicOff ? 'Sound effects only. Press to turn sound off.' : 'Music and sound on. Press for sound effects only.');
  }
  // one button, three settings: music and sound → sound effects only → off
  $('#soundBtn').onclick = function () {
    if (muted) { muted = false; musicOff = false; } else if (!musicOff) musicOff = true; else muted = true;
    try { localStorage.setItem('tides:mute', muted ? '1' : '0'); localStorage.setItem('tides:music', musicOff ? '0' : '1'); } catch (e) {}
    soundLabel(); music(true); if (!muted) sfx('pop');
  }; soundLabel();
  // browsers only allow sound after the first click or key press
  ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { music(true); }, { once: true }); });
  var free = function () { return island && scene && !st.modal && $('#panel').hidden && $('#talk').hidden; };
  $('#logBtn').onclick = function () { if (free()) questLog(); };
  $('#bagBtn').onclick = function () { if (free()) bag(); };
  $('#chartBtn').onclick = function () { if (free()) chart(); };
  if (V.playtest) { $('#tellBtn').hidden = false; $('#tellBtn').onclick = function () { if (free()) feedback(); }; }
  document.addEventListener('keydown', function (e) {
    var tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'p' || e.key === 'P') toggleMode();
    if (free()) {
      if (e.key === 'q' || e.key === 'Q' || e.key === 'l' || e.key === 'L') questLog();
      if (e.key === 'b' || e.key === 'B') bag();
      if (e.key === 'm' || e.key === 'M') chart();
      if ((e.key === 'r' || e.key === 'R') && ((island.reading && st.read) || (areaReading() && areaRead()))) reading();
    }
    if (e.key === 'Escape' && !$('#panel').hidden && $('#sheet [data-close]')) $('#sheet [data-close]').click();
    if ((e.key === ' ' || e.key === 'Enter') && !$('#talk').hidden && document.activeElement !== $('#talkNext')) { e.preventDefault(); $('#talkNext').click(); }
  });
  // a top-bar button keeps focus after a click, so Space would press it again instead of talking: hand focus back
  $$('header button, .topbar button, #soundBtn, #modeBtn, #logBtn, #bagBtn, #chartBtn, #tellBtn').forEach(function (b) { b.addEventListener('click', function () { setTimeout(function () { if (document.activeElement === b) b.blur(); }, 0); }); });
  window.addEventListener('blur', function () { st.held = null; if (scene) scene.input.keyboard.resetKeys(); });
  $$('.d').forEach(function (b) {
    var on = function (e) { e.preventDefault(); st.held = b.dataset.dir; b.classList.add('on'); };
    var off = function () { if (st.held === b.dataset.dir) st.held = null; b.classList.remove('on'); };
    b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
  });
  $('#actBtn').addEventListener('click', function () { if (!$('#talk').hidden) $('#talkNext').click(); else interact(); });

  function start() {
    game = new Phaser.Game({
      type: Phaser.AUTO, parent: 'game', pixelArt: true, banner: false, backgroundColor: '#1b5f8c',
      scale: { mode: Phaser.Scale.RESIZE, width: $('#game').clientWidth, height: $('#game').clientHeight },
      plugins: { scene: [{ key: 'gridEngine', plugin: GridEngine, mapping: 'gridEngine' }] },
      scene: Island
    });
  }
  // ?island=L02 is the teacher's link for one lesson: it opens that island even if earlier ones aren't cleared
  var want = -1; V.islands.forEach(function (i, n) { if (i.id === params.get('island')) want = n; });
  function welcomeBack(n) {
    var i = V.islands[n], s = SAVE.d[i.id], stars = ''; for (var k = 0; k < 3; k++) stars += '<span class="star' + (k < s ? ' on' : '') + '">★</span>';
    open('<span class="tag">Welcome back</span><h2>You already cleared ' + esc(i.name) + '</h2><div class="stars">' + stars + '</div>' +
      (feedbackFor(i) ? '<p><b>Pip’s feedback:</b> ' + esc(feedbackFor(i)) + '</p>' : '') +
      '<p>Your answers are saved in this browser. If you haven’t handed in your code yet, copy it now.</p>' + codeBox() +
      '<div class="row"><button class="btn" id="again">Play it again</button>' + trialButton(n) + '<button class="btn ghost" id="toChart">🗺 Sea chart</button></div>');
    wireCopy(); if ($('#trial')) $('#trial').onclick = function () { starTrial(n, function () { welcomeBack(n); }); }; $('#again').onclick = function () { go(n); }; $('#toChart').onclick = chart;
  }
  var target = want >= 0 ? want : V.islands.length === 1 ? 0 : -1;
  var begin = function () {
    if (CLOUD && !WHO && !sessionStorage.getItem('tides-skip-login')) return signIn(function () { try { sessionStorage.setItem('tides-skip-login', '1'); } catch (e) {} begin(); });
    if (CLOUD && WHO && !begin.synced) {
      begin.synced = true; cloudMark('loading…');
      return cloudCall('load').then(function (r) { if (r && r.ok) { if (r.save || r.profile) mergeIn(r.save, r.profile); cloudMark('saved'); } else cloudMark(r && (r.err === 'spin' || r.err === 'gpin') ? 'PIN changed: sign in again' : 'offline'); begin(); }, function () { cloudMark('offline'); begin(); });
    }
    cloudMark(cloudState || (WHO ? 'saved' : ''));
    if (!persist()) toast('This browser won’t save your game (private window?). Copy your result code before you close it.');
    if (target >= 0 && SAVE.d[V.islands[target].id] && !SAVE.run[V.islands[target].id]) welcomeBack(target);
    else if (target >= 0) go(target); else chart();
  };
  // the pixel-art pack loads first (if it fails, the drawn tiles are used), then the fonts, then the game
  var go2 = function () { if (document.fonts && document.fonts.load) document.fonts.load('700 16px Readable').then(begin, begin); else begin(); };
  if (params.get('skin') === 'off') go2();
  else {
    var waiting = 2, one = function () { if (--waiting === 0) go2(); };
    var skin = new Image(); skin.onload = function () { ART.useSkin(skin); one(); }; skin.onerror = one; skin.src = 'kenney/tiny-town.png';
    var dun = new Image(); dun.onload = function () { ART.useDungeon(dun); one(); }; dun.onerror = one; dun.src = 'kenney/tiny-dungeon.png';
  }
  window.__voyage = { state: function () { return st; }, ge: function () { return ge; }, save: function () { return SAVE; }, island: function () { return island; }, code: makeCode, hash: hash, saveCode: makeSaveCode, loadCode: loadSaveCode, loseHeart: loseHeart,
    scene: function () { return scene; }, push: function () { cloudPush(true); }, station: function () { return scene && scene.stationAt; }, board: function () { return scene && scene.boardAt; }, research: function () { researchBoard(); }, apa: function (r) { return checkAPA(r); }, mkWild: function (id) { return makeWild(id); }, heal: function () { healCrew(); }, shop: function () { crewShop(); }, nameIt: function (id) { nameIt(id); }, glass: function () { return glassLeft(); }, xpFor: xpFor, battleXp: battleXp, who: function () { return WHO; }, prof: function () { return PROF; },
    challenge: function (n) { st.modal = false; fight('ch' + (n || 0), Object.assign({}, here().challenges[n || 0], { challenge: true, tier: 3 }), false); }, swim: function () { return canSwim(); }, travel: function (k) { travel(k); }, door: function (n) { door(n); },
    mission: function (n) { st.modal = false; mission(n); },
    mus: function () { return { on: !!mus.timer, bpm: mus.tune && mus.tune.bpm, step: mus.step }; },
    wild: function (id) { st.modal = false; var f = makeWild(id); if (f) battle('wild', f, false); return f; }, wildStep: function (x, y) { wildStep(x, y); }, studio: function (w) { studio(w || 'hero'); }, bag: function () { bag(); }, lead: function (id) { setLead(id); },
    fight: function (n, boss) { st.modal = false; if (boss) fight('boss', island.boss, true); else fight('fog' + (n || 0), here().fog[n || 0], false); } };   // handy for testing
})();
