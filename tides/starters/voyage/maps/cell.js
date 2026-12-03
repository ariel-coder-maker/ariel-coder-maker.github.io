/* Dungeon template: inside a cell (theme cell). Cytoplasm around a nucleus, membrane walls, mitochondria (*) and ribosome clusters (K). 30 × 20. The way back to the lab sits on the bottom wall at [2, 19], start [2, 18]. */
window.MAPS = window.MAPS || {};
window.MAPS.cell = {
  width: 30, height: 20, indoor: true,
  rows: [
    'WWWWWWYWWWWWWWWWWWWWWWWYWWWWWW',
    'W::::::::::::::::::::::::::::W',
    'W:::::::::::::KK:::::::::::::W',
    'W::*:::::::::::::::::::::::::W',
    'W:::::::::::::::::::::::::*::W',
    'W::::::::::::::::::::::::::::W',
    'W:::::::::YYYYYYYYYY:::::::::W',
    'W:::::::::YWWWWWWWWY:::::::::W',
    'W:::::::::YWWWWWWWWY:::::::::W',
    'W:::::::::YWWWWWWWWY:::::::::W',
    'W:::::::::YWWWWWWWWY:::::::::W',
    'W:::::::::YWWWWWWWWY:::::::::W',
    'W:::::::::YWWWWWWWWY:::::::::W',
    'W:::::::::YYYYYYYYYY:::::::::W',
    'W::::::::::::::::::::::::::::W',
    'W:::*::::::::::::::::::::::::W',
    'W::::::::::::::::::::::::*:::W',
    'W::::::::::::K::K::::::::::::W',
    'W::::::::::::::::::::::::::::W',
    'WWWWWWYWWWWWWWWWWWWWWWWYWWWWWW'
  ]
};
