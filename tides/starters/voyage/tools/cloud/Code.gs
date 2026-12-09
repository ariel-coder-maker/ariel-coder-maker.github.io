/* Tides of Inquiry: class saves with a GAME PIN (Dillon, 9 Dec 2026).
   Students type the game PIN their teacher gives the class, plus their class nickname. Everything they do goes to
   that class's own spreadsheet: their save point (carried to every new island and term), every answer they pick,
   right or wrong, and a one-row summary per student. Players with no game PIN save nothing online.

   Setup (steps with pictures in SETUP.md):
     1. Make a Google Sheet called "Tides control", Extensions → Apps Script, paste this file, Save.
     2. Run makeClassSheets once (pick it in the function box, press Run, allow it). It makes one spreadsheet per
        class (MYP 1 to MYP 5) and lists them with their game PINs in the "classes" tab of the control sheet.
        Rename classes, change a PIN (6 digits) or add a row for another class there any time.
     3. Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone. Send the /exec URL to Claude.

   In each class spreadsheet:
     students: nickname | course | last played | islands cleared | accuracy % | right | wrong | renown | sea glass | crew | save data…
     answers:  time | nickname | course | island | topic | question | answer picked | correct?
   Only class nicknames are stored, never real names or emails. */

var CHUNK = 45000;   // a cell holds 50,000 characters; long saves spill into the next columns
var CLASSES = ['MYP 1', 'MYP 2', 'MYP 3', 'MYP 4', 'MYP 5'];

function onOpen() { SpreadsheetApp.getUi().createMenu('Tides').addItem('Make class spreadsheets', 'makeClassSheets').addToUi(); }

/* Run once. Safe to run again: classes that already have a spreadsheet are left alone. */
function makeClassSheets() {
  var sh = classesTab(), have = {}, v = sh.getDataRange().getValues(), pins = {};
  for (var r = 1; r < v.length; r++) { have[v[r][0]] = true; pins[v[r][1]] = true; }
  CLASSES.forEach(function (c) {
    if (have[c]) return;
    var pin; do { pin = String(100000 + Math.floor(Math.random() * 900000)); } while (pins[pin]); pins[pin] = true;
    var ss = SpreadsheetApp.create('Tides · ' + c);
    sheetIn(ss, 'students', STUDENT_HEAD); sheetIn(ss, 'answers', ANSWER_HEAD);
    var first = ss.getSheetByName('Sheet1'); if (first) ss.deleteSheet(first);
    sh.appendRow([c, pin, ss.getUrl(), ss.getId()]);
  });
  sh.getRange('B:B').setNumberFormat('@');
  CacheService.getScriptCache().remove('classes');
}

var STUDENT_HEAD = ['nickname', 'course', 'last played', 'islands cleared (stars)', 'accuracy %', 'right', 'wrong', 'renown', 'sea glass', 'crew', 'save data'];
var ANSWER_HEAD = ['time', 'nickname', 'course', 'island', 'topic', 'question', 'answer picked', 'correct?'];

function classesTab() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('classes');
  if (!sh) { sh = ss.insertSheet('classes'); sh.appendRow(['class', 'game PIN', 'spreadsheet', 'id (don’t edit)']); sh.setFrozenRows(1); }
  return sh;
}
function sheetIn(ss, name, head) {
  var sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return sh;
}
function classFor(pin) {
  var cache = CacheService.getScriptCache(), map = null, c = cache.get('classes');
  if (c) map = JSON.parse(c);
  else {
    map = {}; var v = classesTab().getDataRange().getValues();
    for (var r = 1; r < v.length; r++) if (v[r][1] && v[r][3]) map[String(v[r][1]).trim()] = { name: v[r][0], id: v[r][3] };
    cache.put('classes', JSON.stringify(map), 300);
  }
  return map[String(pin || '').trim()] || null;
}

function doGet() { return out({ ok: true, hello: 'Tides class saves are running.' }); }
function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(20000); return out(handle(JSON.parse(e.postData.contents))); }
  catch (err) { return out({ ok: false, err: String(err) }); }
  finally { try { lock.releaseLock(); } catch (x) {} }
}
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40); }

function findRow(sh, test) {
  var v = sh.getDataRange().getValues();
  for (var r = 1; r < v.length; r++) if (test(v[r])) return { row: r + 1, values: v[r] };
  return null;
}
var DATA_COL = STUDENT_HEAD.length;   // save data starts in this column (1-based)
function readSave(sh, name, course) {
  var f = findRow(sh, function (v) { return v[0] === name && v[1] === course; });
  if (!f) return null;
  var s = f.values.slice(DATA_COL - 1).join('');
  try { return s ? JSON.parse(s) : null; } catch (e) { return null; }
}
function lvl(xp) { var l = 1; while (l < 100 && xp >= 5 * (l + 1) * l) l++; return l; }
function summary(course, d, prof) {
  if (course === '_profile') {
    var crew = Object.keys((d && d.crew) || {}).filter(function (k) { return k === 'fizz' ? d.pal : d.crew[k].own; })
      .map(function (k) { var m = d.crew[k]; return (m.nick || k) + ' Lv ' + lvl(m.xp || 0); }).join(', ');
    return ['', '', '', '', '', '', crew];
  }
  var cleared = Object.keys(d.d || {}).filter(function (k) { return d.d[k] > 0; }).map(function (k) { return k + ' ' + d.d[k] + '★'; }).join(', ');
  var r = 0, w = 0; Object.keys(d.acc || {}).forEach(function (i) { for (var t in d.acc[i]) { r += d.acc[i][t][0]; w += d.acc[i][t][1]; } });
  return [cleared, r + w ? Math.round(100 * r / (r + w)) : '', r, w, d.x || 0, Math.max(0, (d.g || 0) - (d.sp || 0)), ''];
}
function writeSave(sh, name, course, data) {
  if (data == null) return;
  var s = JSON.stringify(data), parts = [];
  for (var i = 0; i < s.length; i += CHUNK) parts.push(s.slice(i, i + CHUNK));
  var row = [name, course, new Date()].concat(summary(course, data)).concat(parts);
  var f = findRow(sh, function (v) { return v[0] === name && v[1] === course; });
  if (f) { var width = Math.max(row.length, f.values.length); while (row.length < width) row.push(''); sh.getRange(f.row, 1, 1, width).setValues([row]); }
  else sh.appendRow(row);
}

function handle(b) {
  var cls = classFor(b.gpin);
  if (!cls) return { ok: false, err: 'gpin' };
  var name = clean(b.name);
  if (name.length < 2) return { ok: false, err: 'name' };
  var ss = SpreadsheetApp.openById(cls.id), st = sheetIn(ss, 'students', STUDENT_HEAD), course = String(b.course || '').slice(0, 30);
  if (b.a === 'join') return { ok: true, cls: cls.name };
  if (b.a === 'load') {
    var isNew = !findRow(st, function (v) { return v[0] === name; });
    return { ok: true, cls: cls.name, isNew: isNew, save: course ? readSave(st, name, course) : null, profile: readSave(st, name, '_profile') };
  }
  if (b.a === 'save') {
    if (course) writeSave(st, name, course, b.save);
    writeSave(st, name, '_profile', b.profile);
    var A = (b.answers || []).slice(0, 500);
    if (A.length) {
      var an = sheetIn(ss, 'answers', ANSWER_HEAD);
      an.getRange(an.getLastRow() + 1, 1, A.length, ANSWER_HEAD.length).setValues(A.map(function (x) {
        return [x.t ? new Date(x.t) : new Date(), name, course, String(x.island || '').slice(0, 80), String(x.topic || '').slice(0, 80),
          String(x.q || '').slice(0, 500), String(x.pick || '').slice(0, 600), x.ok === true ? 'yes' : x.ok === false ? 'no' : ''];
      }));
    }
    return { ok: true, cls: cls.name, got: A.length };
  }
  return { ok: false, err: 'action' };
}
