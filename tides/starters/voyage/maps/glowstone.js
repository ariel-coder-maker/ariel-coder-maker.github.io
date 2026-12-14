/* Island template: Glowstone Isle (MYP 5 Term 2, lessons 6–7). 30 × 22 tiles.
   A hill island with a domed observatory at the top (prop 'observatory' at [13, 2], 5 × 5; its door at [15, 6]),
   a plaza in front of it for the ray cannon, and three ray stands spread across the middle (west, centre, east).
   Dock in the south: land at [15, 18]. Same letter key as maps/harbour.js. The rows under the observatory are
   plain grass because the prop blocks its own footprint. */
window.MAPS = window.MAPS || {};
window.MAPS.glowstone = {
  width: 30, height: 22,
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~----------~~~~~~~~~~~',
    '~~~~~~----..,,,,,,..----~~~~~~',
    '~~~~---..,,T,,,,,,,T,,..---~~~',
    '~~~--..,,,,,,,,,,,,,,,,,,..--~',
    '~~--..,F,,,,,,,,,,,,,,,F,,..-~',
    '~~-..,,,,,,,,,,,,,,,,,,,,,,.-~',
    '~-..,T,,,,,,,===,,,,,,,,T,,..-',
    '~-.,,,,,,,,,,===,,,,,,,,,,,,.-',
    '~-.,,o,,,,,,,,=,,,,,,,,,o,,,.-',
    '~-.,,,,,,,,,,,=,,,,,,,,,,,,,.-',
    '~-..,,========.========,,,,..-',
    '~~-.,,=,,,,,,,=,,,,,,,=,,,,.-~',
    '~~-.,,=,,,F,,,=,,,F,,,=,,,..-~',
    '~~-..,,,,,,,,,=,,,,,,,,,,,.-~~',
    '~~~-..T,,,,,,,=,,,,,,,,T,..-~~',
    '~~~~-..,,,,,,,=,,,,,,,,,..-~~~',
    '~~~~~--...L...==..L.....--~~~~',
    '~~~~~~~------B-##-B-------~~~~',
    '~~~~~~~~~~~~~~-##-~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~##~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~##~~~~~~~~~~~~~'
  ]
};
