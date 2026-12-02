/* The crew of the Lantern, as code-drawn portraits (Tier A, ART_DIRECTION.md §1).
   When illustrated portraits exist, list them in art/manifest.js and CREW.portrait() uses them instead.
   Portrait files: art/crew/<id>-<mood>.png, 1024 × 1024, transparent (ART_DIRECTION.md §9). */
(function () {
  var ink = '#1a1630';
  var CREW = {
    mira:   { n: 'Mira', r: 'Navigator', c1: '#6fc3ff', c2: '#2b3a6b', hair: '#2a1d3a', skin: '#e9b98f', prop: 'compass' },
    tavi:   { n: 'Tavi', r: 'Engineer', c1: '#ff6f61', c2: '#b98b2e', hair: '#6b2f1f', skin: '#c98a5e', prop: 'goggles' },
    kenji:  { n: 'Kenji', r: 'Ship’s doctor', c1: '#7fe0a8', c2: '#eef1f8', hair: '#151515', skin: '#f0c9a0', prop: 'satchel' },
    oldsaw: { n: 'Old Saw', r: 'Cook', c1: '#ffc845', c2: '#7a4e2d', hair: '#cfcfcf', skin: '#a8714a', prop: 'apron' },
    pip:    { n: 'Pip', r: 'Lookout', c1: '#1fb5a8', c2: '#a8a3c7', hair: '#3b2417', skin: '#8d5a3b', prop: 'scarf' }
  };

  function bust(m, mood) {
    var extra = '';
    if (m.prop === 'compass') extra = '<circle cx="130" cy="150" r="12" fill="#ffc845" stroke="' + ink + '" stroke-width="3"/><path d="M130 142 l4 8 -4 8 -4 -8z" fill="' + ink + '"/>';
    if (m.prop === 'goggles') extra = '<rect x="72" y="52" width="56" height="16" rx="8" fill="#b98b2e" stroke="' + ink + '" stroke-width="3"/><circle cx="88" cy="60" r="7" fill="#6fc3ff"/><circle cx="112" cy="60" r="7" fill="#6fc3ff"/>';
    if (m.prop === 'satchel') extra = '<path d="M64 120 L136 178" stroke="#7a4e2d" stroke-width="7"/><rect x="118" y="160" width="36" height="28" rx="5" fill="#7fe0a8" stroke="' + ink + '" stroke-width="3"/><path d="M136 168 v12 M130 174 h12" stroke="#fff" stroke-width="3"/>';
    if (m.prop === 'apron') extra = '<path d="M78 140 h44 v60 h-44z" fill="#f6eedd" stroke="' + ink + '" stroke-width="3"/><path d="M84 132 q16 -10 32 0" stroke="#f6eedd" stroke-width="5" fill="none"/>';
    if (m.prop === 'scarf') extra = '<path d="M66 118 q34 18 68 0 l-4 16 q-30 14 -60 0z" fill="' + m.c1 + '" stroke="' + ink + '" stroke-width="3"/><path d="M118 130 l10 36 -14 -4z" fill="' + m.c1 + '" stroke="' + ink + '" stroke-width="3"/>';
    var mouth = mood === 'happy' ? '<path d="M90 101 q10 10 20 0" stroke="' + ink + '" stroke-width="3" fill="#ff8f86" stroke-linecap="round"/>'
      : mood === 'worried' ? '<path d="M92 106 q8 -5 16 0" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : '<path d="M93 104 q7 5 14 0" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    var brows = mood === 'worried' ? '<path d="M80 74 l12 4 M120 74 l-12 4" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>' : '';
    var tall = m.n === 'Pip' ? 14 : m.n === 'Old Saw' ? -4 : 0;
    return '<svg viewBox="0 0 200 200" role="img" aria-label="' + m.n + '"><g transform="translate(0 ' + tall + ')">' +
      '<path d="M40 200 q0 -78 60 -82 q60 4 60 82z" fill="' + m.c2 + '" stroke="' + ink + '" stroke-width="3"/>' +
      '<path d="M58 200 q4 -60 42 -66 q38 6 42 66z" fill="' + m.c1 + '" opacity=".9"/>' +
      '<ellipse cx="100" cy="82" rx="34" ry="38" fill="' + m.skin + '" stroke="' + ink + '" stroke-width="3"/>' +
      '<path d="M64 80 q-2 -44 36 -46 q40 0 38 46 q-10 -24 -38 -22 q-26 0 -36 22z" fill="' + m.hair + '" stroke="' + ink + '" stroke-width="3"/>' +
      '<ellipse cx="87" cy="88" rx="5" ry="7" fill="' + ink + '"/><ellipse cx="113" cy="88" rx="5" ry="7" fill="' + ink + '"/>' +
      '<circle cx="89" cy="85" r="1.8" fill="#fff"/><circle cx="115" cy="85" r="1.8" fill="#fff"/>' + brows + mouth + extra + '</g></svg>';
  }

  window.CREW = {
    list: CREW,
    /* HTML for a portrait: the illustrated file if art/manifest.js lists it, otherwise the code-drawn bust. */
    portrait: function (id, mood, base) {
      var m = CREW[id]; if (!m) return '';
      var man = (window.ART_MANIFEST && window.ART_MANIFEST.portraits) || {};
      var file = man[id + '-' + (mood || 'neutral')] || man[id + '-neutral'];
      if (file) return '<img src="' + (base || '') + file + '" alt="' + m.n + '">';
      return bust(m, mood);
    }
  };
})();
