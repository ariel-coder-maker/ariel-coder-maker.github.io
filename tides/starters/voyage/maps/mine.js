/* Dungeon template: salt mine. Three rooms in a row joined by one-tile gaps (put lock doors there: [10, 9] and [20, 9]).
   Ladder out sits at the bottom of room 1. 30 × 20 tiles.
     :  stone floor   W rock wall   Y wall torch   K lab bench   * salt crystals
   Walls, torches, benches and crystals block walking. */
window.MAPS = window.MAPS || {};
window.MAPS.mine = {
  width: 30, height: 20, indoor: true,
  rows: [
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WWYWWWWYWWWWWYWWWWYWWWWWYWWYWW',
    'W:::::::::W:::::::::W::::::::W',
    'W:*:::::::W::KK:::::W::::::::W',
    'W:::::::::W:::::::*:W:*::::*:W',
    'W::::K::::W:::::::::W::::::::W',
    'W::::K::::W:::*:::::W::::::::W',
    'W:::::::*:W:::::::::W::::::::W',
    'W:::::::::W:::::::::W::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W:::::::::W:::::::::W::::::::W',
    'W:*:::::::W::::K::::W::::::::W',
    'W:::::::::W::::K::::W:*::::*:W',
    'W::::*::::W:::::::::W::::::::W',
    'W:::::::::W*::::::::W::::::::W',
    'W:::::::::W::::::*::W::::::::W',
    'W:::::::::W:::::::::W::::::::W',
    'W:::::::::WWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWWWWWWWWWWWWWW'
  ]
};
