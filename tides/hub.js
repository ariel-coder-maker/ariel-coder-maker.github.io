/* Grade entry page for Tides of Inquiry. Each tides/mypN/index.html sets window.TIDES_COURSE and loads the course file,
   then this lists that course's islands in lesson order with a Start link for each (the link opens that island directly). */
(function () {
  var V = window.VOYAGE, key = window.TIDES_COURSE, box = document.getElementById('isles');
  function e(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  if (!V || !box) { if (box) box.textContent = 'The islands could not load. Try reloading the page.'; return; }
  document.getElementById('world').textContent = V.world || '';
  var first = function (i) { return parseInt(String(i.lessons || i.id).replace(/\D+/, ' '), 10) || 0; };
  var list = V.islands.slice().sort(function (a, b) { return first(a) - first(b); });
  var game = '../starters/voyage/index.html?course=' + encodeURIComponent(key) + '&island=';
  box.innerHTML = list.map(function (i) {
    var nm = i.name.charAt(0).toUpperCase() + i.name.slice(1);
    return '<div class="isle"><div class="les">Lesson' + (/[–,-]/.test(i.lessons) ? 's ' : ' ') + e(i.lessons) + '</div><h2>' + e(nm) + '</h2>' +
      (i.brief ? '<p>' + e(i.brief.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.')) + '</p>' : '') +
      '<div class="acts"><a class="btn go" href="' + game + encodeURIComponent(i.id) + '">Start ' + e(nm) + '</a></div></div>';
  }).join('');
})();
