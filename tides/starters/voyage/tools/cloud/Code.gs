/* Tides of Inquiry: online saves (nickname + 4-digit PIN).
   Paste this into Extensions → Apps Script of a Google Sheet in the teacher's account, then
   Deploy → New deployment → Web app, Execute as: Me, Who has access: Anyone. Copy the /exec URL into
   courses/_shared.js (window.VOYAGE_CLOUD). Steps with pictures: SETUP.md next to this file.

   Two tabs are made on first use:
     accounts: nickname | pin hash | created | last seen      (delete a row to reset that student's PIN)
     saves:    nickname | course | updated | data...          (one row per student per course; _profile = the character)
   Only class nicknames are stored, never real names or emails. PINs are stored hashed. */

var CHUNK = 45000;   // a cell holds 50,000 characters; long saves spill into the next columns

function doGet() { return out({ ok: true, hello: 'Tides saves are running.' }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    return out(handle(JSON.parse(e.postData.contents)));
  } catch (err) {
    return out({ ok: false, err: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function tab(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
function clean(n) { return String(n || '').trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 40); }
function pinHash(name, pin) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'tides|' + name + '|' + pin)
    .map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function findRow(sh, test) {
  var v = sh.getDataRange().getValues();
  for (var r = 1; r < v.length; r++) if (test(v[r])) return { row: r + 1, values: v[r] };
  return null;
}
function readSave(name, course) {
  var f = findRow(tab('saves', ['nickname', 'course', 'updated', 'data']), function (v) { return v[0] === name && v[1] === course; });
  if (!f) return null;
  var s = f.values.slice(3).join('');
  try { return s ? JSON.parse(s) : null; } catch (e) { return null; }
}
function writeSave(name, course, data) {
  if (data == null) return;
  var sh = tab('saves', ['nickname', 'course', 'updated', 'data']), s = JSON.stringify(data), parts = [];
  for (var i = 0; i < s.length; i += CHUNK) parts.push(s.slice(i, i + CHUNK));
  var row = [name, course, new Date()].concat(parts);
  var f = findRow(sh, function (v) { return v[0] === name && v[1] === course; });
  if (f) {
    var width = Math.max(row.length, f.values.length);
    while (row.length < width) row.push('');
    sh.getRange(f.row, 1, 1, width).setValues([row]);
  } else sh.appendRow(row);
}

function handle(b) {
  var name = clean(b.name), pin = String(b.pin || '');
  if (name.length < 2) return { ok: false, err: 'name' };
  if (!/^\d{4}$/.test(pin)) return { ok: false, err: 'pin-format' };
  var acc = tab('accounts', ['nickname', 'pin hash', 'created', 'last seen']), h = pinHash(name, pin), isNew = false;
  var f = findRow(acc, function (v) { return v[0] === name; });
  if (!f) { acc.appendRow([name, h, new Date(), new Date()]); isNew = true; }
  else if (!f.values[1]) acc.getRange(f.row, 2, 1, 3).setValues([[h, f.values[2] || new Date(), new Date()]]);   // teacher cleared the PIN: the next one sets it
  else if (f.values[1] !== h) return { ok: false, err: 'pin' };
  else acc.getRange(f.row, 4).setValue(new Date());
  var course = String(b.course || '').slice(0, 30);
  if (b.a === 'load') return { ok: true, isNew: isNew, save: course ? readSave(name, course) : null, profile: readSave(name, '_profile') };
  if (b.a === 'save') { if (course) writeSave(name, course, b.save); writeSave(name, '_profile', b.profile); return { ok: true }; }
  return { ok: false, err: 'action' };
}
