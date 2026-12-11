#!/usr/bin/env node
/* Checks a course file before any student sees it. Run from the voyage folder:
     node tools/check_course.js MYP4_T2          one course
     node tools/check_course.js --all            every course file in courses/
   It loads the real map templates and art keys, so "walkable" means exactly what the game thinks it means.
   Errors stop an island working; warnings are things a teacher would want to know. Exit code 1 if any error. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');

// A browser just big enough to load art.js and the maps: canvases that swallow every drawing call.
const sink = new Proxy(function () {}, { get: (t, k) => (k === 'canvas' ? {} : sink), apply: () => sink, set: () => true });
const ctx = { window: {}, document: { createElement: () => ({ getContext: () => sink, width: 0, height: 0 }) }, console };
ctx.window.document = ctx.document; vm.createContext(ctx);
const load = (f) => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
ctx.window.window = ctx.window; vm.runInContext('var window = this.window;', ctx);
load(path.join(ROOT, 'art.js'));
fs.readdirSync(path.join(ROOT, 'maps')).filter((f) => f.endsWith('.js')).forEach((f) => load(path.join(ROOT, 'maps', f)));
const ART = ctx.window.VoyageArt, MAPS = ctx.window.MAPS;
const CREW = ['mira', 'tavi', 'kenji', 'oldsaw', 'pip'];
const KINDS = (ART.CRITTERS || []).filter((k) => k !== 'fizz').concat(['fog', undefined]);

// area.size / area.stamp (swim-only islets) change the map the same way world.js does
function grid(mapName, props, area) {
  const M0 = MAPS[mapName]; if (!M0) return null;
  const sz = (area && area.size) || [], M = Object.assign({}, M0, { width: sz[0] || M0.width, height: sz[1] || M0.height });
  const rows = []; for (let r = 0; r < M.height; r++) rows.push((M0.rows[r] || '').padEnd(M.width, M0.indoor ? 'W' : '~').slice(0, M.width).split(''));
  ((area && area.stamp) || []).forEach((s) => s.rows.forEach((line, dy) => { const rw = rows[s.at[1] + dy]; if (rw) line.split('').forEach((ch, dx) => { if (ch !== ' ' && s.at[0] + dx < M.width) rw[s.at[0] + dx] = ch; }); }));
  M.rows = rows.map((r) => r.join(''));
  const solid = [];
  for (let r = 0; r < M.height; r++) {
    const row = M.rows[r];
    solid.push(row.split('').slice(0, M.width).map((ch) => ART.BLOCK.indexOf(ART.KEYS[ch] != null ? ART.KEYS[ch] : 0) >= 0));
  }
  (M.props || []).concat(props || []).forEach((p) => {
    const P = ART.PROPS[p.kind]; if (!P) return;
    const cells = []; if (P.block === 'all') { for (let y = 0; y < P.h; y++) for (let x = 0; x < P.w; x++) cells.push([x, y]); } else cells.push(...P.block);
    cells.forEach(([x, y]) => { if (solid[p.at[1] + y]) solid[p.at[1] + y][p.at[0] + x] = true; });
  });
  return { M, solid, walk: (at) => Array.isArray(at) && at[1] >= 0 && at[1] < M.height && at[0] >= 0 && at[0] < M.width && !solid[at[1]][at[0]] };
}

function checkCourse(key) {
  const file = path.join(ROOT, 'courses', key + '.js');
  const errs = [], warns = [];
  if (!fs.existsSync(file)) return { errs: ['no file courses/' + key + '.js'], warns };
  const src = fs.readFileSync(file, 'utf8');
  const c2 = { window: {} }; vm.createContext(c2);
  try { vm.runInContext(src, c2, { filename: file }); } catch (e) { return { errs: ['the file does not load: ' + e.message], warns }; }
  const V = c2.window.VOYAGE; if (!V) return { errs: ['the file does not set window.VOYAGE'], warns };
  if (!V.id) errs.push('course has no id (the save key)');
  if (!Array.isArray(V.islands) || !V.islands.length) errs.push('course has no islands');
  const ids = {};
  (V.islands || []).forEach((I) => {
    const tag = (I.id || '?') + ' ' + (I.name || '');
    const E = (m) => errs.push(tag + ': ' + m), W = (m) => warns.push(tag + ': ' + m);
    if (ids[I.id]) E('island id used twice'); ids[I.id] = 1;
    if (!I.name) E('no name');
    if (I.theme && ART.THEMES && !ART.THEMES[I.theme]) E('unknown theme "' + I.theme + '" (use ' + Object.keys(ART.THEMES).join(', ') + ')');
    if (!I.lessons && !I.lesson) W('no lessons range (the sea chart shows it)');
    if (!I.reading) W('no reading (Dillon’s rule: every island has a mandatory reading)');
    else {
      if (!(I.reading.paras || []).length) E('reading has no paragraphs');
      if (!I.people || !I.people.some((p) => p.briefing)) E('reading but no briefing crewmate to open it');
    }
    if (!I.boss || !I.boss.q) E('no boss question');
    const pieces = {}, drops = [], asked = {};
    const areas = [['outside', I, I.map]];
    if (I.inside) areas.push(['dungeon', I.inside, I.inside.map]);
    Object.keys(I.rooms || {}).forEach((k) => areas.push(['room ' + k, I.rooms[k], I.rooms[k].map]));
    let stopCount = 0;
    areas.forEach(([where, A, mapName]) => {
      const G = grid(mapName, A.props, A); if (!G) { E(where + ': map template "' + mapName + '" not found in maps/'); return; }
      const taken = {};
      const spot = (what, at, mustWalk = true) => {
        if (!at) return;
        if (mustWalk && !G.walk(at)) E(where + ': ' + what + ' at [' + at + '] is on a tile you can’t walk on');
        if (taken[at]) E(where + ': ' + what + ' at [' + at + '] is on the same tile as ' + taken[at]); taken[at] = what;
      };
      if (!G.walk(A.start)) E(where + ': start [' + A.start + '] is not walkable');
      (A.people || []).forEach((p) => { if (CREW.indexOf(p.crew) < 0) E(where + ': unknown crew "' + p.crew + '" (use ' + CREW.join(', ') + ')'); spot(p.crew, p.at); });
      (A.missions || []).forEach((m) => { spot('mission ' + m.id, m.at); (m.need || []).forEach((n) => drops.push(['mission ' + m.id + ' needs', n])); });
      (A.stops || []).forEach((s) => { stopCount++; spot('stop ' + s.id, s.at); });
      (A.doors || []).forEach((d) => { spot('door ' + d.id, d.at, false); if (d.code && (!/^[0-9a-z]{4,8}$/.test(d.code))) E(where + ': door ' + d.id + ' code "' + d.code + '" looks like a plain code. Put the hash from teacher.html, never the code itself'); if (d.enter && typeof d.enter === 'string' && !(I.rooms || {})[d.enter]) E(where + ': door ' + d.id + ' enters room "' + d.enter + '" that doesn’t exist'); if (d.enter === true && !I.inside) E(where + ': door ' + d.id + ' enters a dungeon but the island has no inside'); });
      (A.glass || []).forEach((g, i) => spot('sea glass ' + i, g));
      (A.pieces || []).forEach((p) => { pieces[p.id] = p; if (p.at) spot('piece ' + p.id, p.at); });
      (A.fog || []).forEach((f) => {
        spot('monster ' + f.name, f.at);
        if (KINDS.indexOf(f.kind) < 0) E(where + ': monster ' + f.name + ' has unknown kind "' + f.kind + '"');
        if (!Array.isArray(f.c) || f.c.length < 2) E(where + ': monster ' + f.name + ' needs at least two choices');
        else if (!(f.a >= 0 && f.a < f.c.length)) E(where + ': monster ' + f.name + ' answer index ' + f.a + ' is out of range');
        if (!f.hint) W(where + ': monster ' + f.name + ' has no hint');
        [].concat(f.drops || []).forEach((id) => drops.push(['monster ' + f.name + ' drops', id]));
        if (f.tier != null && [1, 2, 3].indexOf(f.tier) < 0) E(where + ': monster ' + f.name + ' tier must be 1, 2 or 3');
        const own = [f].concat(f.more || []), hp = f.hp || (f.tier || 1) + 1;
        (f.more || []).forEach((q, k) => { if (!q.q || !Array.isArray(q.c) || !(q.a >= 0 && q.a < q.c.length)) E(where + ': monster ' + f.name + ' question ' + (k + 2) + ' is malformed'); if (!q.hint) W(where + ': monster ' + f.name + ' question ' + (k + 2) + ' has no hint'); });
        if (f.more && own.length < hp) W(where + ': monster ' + f.name + ' has ' + hp + ' HP but only ' + own.length + ' questions, so some repeat');
        own.forEach((q) => { const t = String(q.q).trim().toLowerCase(); if (asked[t]) E(where + ': question "' + q.q.slice(0, 50) + '" is asked by both ' + asked[t] + ' and ' + f.name); asked[t] = f.name; });
      });
      if (A.pal) spot('the fizz', A.pal);
    });
    const allFog = areas.reduce((n, a) => n + ((a[1].fog || []).length), 0);
    if (allFog < 3) W('only ' + allFog + ' monster question(s); 3–5 is the usual');
    if (!stopCount) W('no logbook stop (Dillon’s rule: worksheet questions become typed answers at stops)');
    if (I.boss && I.boss.c && !(I.boss.a >= 0 && I.boss.a < I.boss.c.length)) E('boss answer index out of range');
    if (I.boss && I.boss.inside && !I.inside) E('boss.inside but the island has no dungeon');
    drops.forEach(([who, id]) => { if (!pieces[id]) E(who + ' "' + id + '", which isn’t in any pieces list'); });
    Object.values(pieces).forEach((p) => { if (!p.at && !drops.some((d) => d[1] === p.id && d[0].indexOf('monster') === 0)) E('piece ' + p.id + ' has no place and no monster carries it, so nobody can get it'); });
    if (/TODO/.test(JSON.stringify(I))) W('still has TODO text');
  });
  return { errs, warns, V };
}

if (require.main === module) {
  const arg = process.argv[2];
  if (!arg) { console.log('usage: node tools/check_course.js MYP4_T2 | --all'); process.exit(2); }
  const keys = arg === '--all' ? fs.readdirSync(path.join(ROOT, 'courses')).filter((f) => /^MYP\d_T\d\.js$/.test(f)).map((f) => f.slice(0, -3)) : [arg];
  let bad = 0;
  keys.forEach((k) => {
    const r = checkCourse(k); bad += r.errs.length;
    console.log((r.errs.length ? '✗ ' : '✓ ') + k + (r.V ? ' (' + r.V.islands.length + ' islands)' : '') + ': ' + r.errs.length + ' error(s), ' + r.warns.length + ' warning(s)');
    r.errs.forEach((e) => console.log('   error   ' + e));
    r.warns.forEach((w) => console.log('   warning ' + w));
  });
  process.exit(bad ? 1 : 0);
}
module.exports = { checkCourse, grid };
