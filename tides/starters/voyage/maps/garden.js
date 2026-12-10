/* Island template: garden. 28 × 18 tiles. A small round island that is mostly vegetable beds:
   pea rows go on as props (kind 'peas'), a path cross in the middle, a gardener's shed in the north-west
   (walls only, no door) and a dock in the south (land at [15, 14]). Same letter key as maps/harbour.js. */
window.MAPS = window.MAPS || {};
window.MAPS.garden = {
  width: 28, height: 18,
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~----------~~~~~~~~~~',
    '~~~~~----..,,,,,,..----~~~~~',
    '~~~---..,,,,TT,,,,,,,..---~~',
    '~~--..,RRRR,,,,,,,,,F,,,..-~',
    '~--..,,HHHH,,,,,,,,,,,,,,.-~',
    '~-..T,,,,,,,,,,=,,,,,,,T,.-~',
    '~-.,,,,,,,,,,,,=,,,,,,,,,.-~',
    '~-.,F,,,,,=============,,.-~',
    '~-.,,,,,,,,,,,,=,,,,,,,,,.-~',
    '~-..,,,,,,,,,,,=,,,,,,,F..-~',
    '~~-.,T,,,,,,,,,=,,,,,,,,.-~~',
    '~~-..,,,F,,,,,,=,,,,,T,..-~~',
    '~~~-..,,,,,,,,,=,,,,,,..-~~~',
    '~~~~-....L.....==..L....-~~~',
    '~~~~~--------B-##-B-----~~~~',
    '~~~~~~~~~~~~~~~##~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~##~~~~~~~~~~~'
  ]
};
