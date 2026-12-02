/* Island template: harbour village. 30 × 20 tiles of 32 px.
   One character per tile. Rows shorter than 30 are padded with deep water.
     ~ deep water   - shallow water   . sand    , grass    = path    # dock planks
     H house wall   R roof            D door    T tree     o rock    F flowers
     B crates       L lantern post
   Walls, roofs, doors, trees, rocks, crates, posts and water block walking.
   A painted Tiled map can replace this later (ENGINE_PLAN.md §6); the letters keep the first islands quick to make. */
window.MAPS = window.MAPS || {};
window.MAPS.harbour = {
  width: 30, height: 20,
  rows: [
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
    '~~~~------------------------~~',
    '~~~--..,,,,TT,,,,,,,TT,,,..-~~',
    '~~--..,RRRRR,,,T,,RRRRR,,,.--~',
    '~~-..,,HHDHH,,,,,,HHDHH,,,,.-~',
    '~~-.,,,,,=,,,,,F,,,,=,,,,,,.-~',
    '~-..,T,,,=========,====,,T,..-',
    '~-.,,,,,,=,,,,,,,=,,,,,,,,,,.-',
    '~-.,F,,,,=,,,,,,,=,,,,,F,,,,.-',
    '~-.,,,,,,=,,,o,,,=,,,,,,,,,T.-',
    '~-..,T,,,=,,,,,,,=,,,,,,,,,..-',
    '~~-..,,,,======,,=,,,,,,TT,..-',
    '~~-o..,,,,,,,,=,,=,,,,,,,,..o-',
    '~~~-...o......=..=......o...-~',
    '~~~~--....L...====...L....--~~',
    '~~~~~~-------B-##-B-------~~~~',
    '~~~~~~~~~~~~~~-##-~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~##~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~##~~~~~~~~~~~~~'
  ]
};
