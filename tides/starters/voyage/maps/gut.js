/* Dungeon template: the small intestine (theme body). One long corridor, two tiles wide, that zig-zags down the room between walls of finger-like folds (*). 30 × 20. In at [0, 2] (top left), out at [0, 18] (bottom left). */
window.MAPS = window.MAPS || {};
window.MAPS.gut = {
  width: 30, height: 20, indoor: true,
  rows: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'W****************************W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W**************************::W',
    'W**************************::W',
    'W**************************::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W::**************************W',
    'W::**************************W',
    'W::**************************W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W**************************::W',
    'W**************************::W',
    'W**************************::W',
    'W::::::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
  ]
};
