/* Room template: inside the observatory dome (Glowstone Isle). 18 × 12 tiles of plank floor, windows all round
   the top, the door out at [8, 11]. The big telescope is a prop ('bigscope', 3 × 3) the course places at [7, 1].
   Start at [8, 10]. Same letters as maps/room.js: _ plank floor, V wood wall, U wall with a window. */
window.MAPS = window.MAPS || {};
window.MAPS.dome = {
  width: 18, height: 12, indoor: true,
  rows: [
    'VVUVVUVVUUVVUVVUVV',
    'V________________V',
    'V________________V',
    'V________________V',
    'U________________U',
    'V________________V',
    'V________________V',
    'U________________U',
    'V________________V',
    'V________________V',
    'V________________V',
    'VVVVVVVV_VVVVVVVVV'
  ]
};
