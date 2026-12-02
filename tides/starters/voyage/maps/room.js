/* Room template: inside a house. 14 × 10 tiles of plank floor, wood walls with windows on top, the door out at [6, 9].
   Furniture comes from the island's props, so one template makes many different rooms. Start at [6, 8].
     _ plank floor   V wood wall   U wall with a window */
window.MAPS = window.MAPS || {};
window.MAPS.room = {
  width: 14, height: 10, indoor: true,
  rows: [
    'VVVUVVVVVVUVVV',
    'V____________V',
    'V____________V',
    'V____________V',
    'V____________V',
    'V____________V',
    'V____________V',
    'V____________V',
    'V____________V',
    'VVVVVV_VVVVVVV'
  ]
};
