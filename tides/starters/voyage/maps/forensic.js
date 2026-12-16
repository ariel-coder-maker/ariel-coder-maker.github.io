/* Forensic Point (MYP 2 Term 2, lesson 6: DNA as evidence), 16 Dec 2026. Three maps in one file.
   forensic: the island, 30 × 22. Three buildings are props from art_forensic.js, each with its door in the
     middle of its bottom row: Pearl & Co., the crime scene ('crimescene' at [2, 4], door [5, 8]), the DNA lab
     ('dnalab' at [12, 1], door [15, 6]) and the police station ('police' at [21, 4], door [24, 8]). Paths from the
     dock in the south reach every door. The tiles under the props are grass because the props block them.
     Same letters as maps/harbour.js.
   forensiclab: inside the DNA lab, 16 × 11, door out at [7, 10]. Start [7, 9].
   policestation: inside the police station, 18 × 12, door out at [8, 11]. Start [8, 10].
   Indoor letters as maps/room.js: _ plank floor, V wall, U wall with a window. */
window.MAPS = window.MAPS || {};
window.MAPS.forensic = {
  width: 30, height: 22,
  rows: [
    '~~~~~~~~~~~--------~~~~~~~~~~~',
    '~~~~~~~~--..,,,,,,..--~~~~~~~~',
    '~~~~~~-..,,,,,,,,,,,,..-~~~~~~',
    '~~~~-..,,,,,,,,,,,,T,,,..-~~~~',
    '~~,,,,,,,,T,,,,,,,,,,,,,,,,,~~',
    '~~,,,,,,,,,,,,,,,,,,,,,,,,,,~~',
    '~-,,,,,,,,,,,,,,,,,,,,,,,,,,-~',
    '~-,,,,,,,,,,,,,=,,,,,,,,,,,,-~',
    '~-,,,,,,,,F,,,,=,,,F,,,,,,,,-~',
    '-.,,,=,,,,,,,,,=,,,,,,,,=,,,.-',
    '-.o,,=,,,,,,,,,=,,,,,,,,=,,o.-',
    '~-,,,====================,,,-~',
    '~-.T,,,,,,,,,,==,,,,,,,,,,T.-~',
    '~-.,,,,,,,,,L,==,L,,,,,F,,,.-~',
    '~~-.,,,F,T,,,,==,,,,,,,,,,.-~~',
    '~~~-.,,,,,,,,,==,,,,,T,,,.-~~~',
    '~~~~-..,,,,,,,==,,,,,,,..-~~~~',
    '~~~~~~-..,,,,B##B,,,,..-~~~~~~',
    '~~~~~~~~--...,##,...--~~~~~~~~',
    '~~~~~~~~~~~---##---~~~~~~~~~~~',
    '~~~~~~~~~~~~~~##~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~##~~~~~~~~~~~~~~'
  ]
};
window.MAPS.forensiclab = {
  width: 16, height: 11, indoor: true,
  rows: [
    'VVVUVVUVVUVVUVVV',
    'V______________V',
    'V______________V',
    'V______________V',
    'V______________V',
    'V______________V',
    'V______________V',
    'V______________V',
    'V______________V',
    'V______________V',
    'VVVVVVV_VVVVVVVV'
  ]
};
window.MAPS.policestation = {
  width: 18, height: 12, indoor: true,
  rows: [
    'VVUVVUVVVVVVUVVUVV',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'V________________V',
    'VVVVVVVV_VVVVVVVVV'
  ]
};
