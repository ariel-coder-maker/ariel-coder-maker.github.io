/* Island template: cove. 40 × 28 tiles. A harbour town under a mountain: the mine's cave mouth is at [19, 5],
   two houses you can walk into (doors at [7, 10] and [8, 17]), a cobbled square with room for a beacon at [20, 13],
   a huge tree in the east meadow and a dock in the south (land at [20, 24]).
   Same letters as harbour.js, plus  g tall grass   S cobbles.  props = big scenery drawn over the tiles (art.js PROPS). */
window.MAPS = window.MAPS || {};
window.MAPS.cove = {
  width: 40, height: 28,
  rows: [
    '~~~~~~~~~~~~~~~----------~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~-o-,,,,,,,,,,,,---~~~~~~~~~~~',
    '~~~~~~~~-----.,,,,,,,,,,,,.-----~~~~~~~~',
    '~~~~~~----...T,,,,,,,,,,,,....----~~~~~~',
    '~~~~~---....,,,,,,,,,,,,,,,,....---~~~~~',
    '~~~---....,,,,,,,,,,,,,,,,,,,,gg..---~~~',
    '~~---...,,,T,,,,,,,=,,,,,,T,,,g,...---~~',
    '~~--...,,,,,,F,,,,,=,,,,,,,,,,,,,...--~~',
    '~--..RRRRR,,,,,,,,,=,,,,,,,,,,,,,,...--~',
    '---T.RRRRR,,,,,,,,,=,,,,F,,,,,,,,,,.T---',
    '--...HHDHH,,,,,,,,,=,,,,,,,,,,,,,,,...--',
    '--...,,=========SSSSSSSSS,,,,,,,,,F...--',
    '--T.,,,,,,,,,,,,SSSSSSSSS=====,,,,,,.o--',
    '--..T,,,,F,,,,,,SSSSSSSSS,ggg,,,,,,T..--',
    '--...,,,,,,gg,,,SSSSSSSSS,gggg,,,,,...--',
    '--...,RRRRRggg,,SSSSSSSSS,,gg,,,gg,...--',
    '---..,RRRRR,,,,,,,,,=,,,,,,,,,,gggg..---',
    '~--...HHDHH,,,,,,,,,=,,,,,,,,,,,,,...--~',
    '~~--...,=============,,,,,F,,,,,,...--~~',
    '~~---...,,,,,,,,,,,,=,,,,,,,,,F,...---~~',
    '~~~--o....,,,,F,,,,,=,,,,,,,,,....---~~~',
    '~~~~~---..T.,,,,,,L...L,,,,,T...-o-~~~~~',
    '~~~~~~----......,,,##,,,......----~~~~~~',
    '~~~~~~~~-----......##......-----~~~~~~~~',
    '~~~~~~~~~~~--------##--------~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~----##----~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~##~~~~~~~~~~~~~~~~~~~',
    '~~~~~~~~~~~~~~~~~~~##~~~~~~~~~~~~~~~~~~~'
  ],
  props: [
    { kind: 'mountain', at: [16, 1] },
    { kind: 'bigtree', at: [29, 8] },
    { kind: 'palm', at: [6, 3] },
    { kind: 'palm', at: [31, 3] },
    { kind: 'palm', at: [3, 15] },
    { kind: 'palm', at: [36, 14] },
    { kind: 'palm', at: [11, 21] },
    { kind: 'boat', at: [16, 24] },
    { kind: 'boat', at: [22, 25] },
    { kind: 'barrel', at: [17, 22] },
    { kind: 'barrel', at: [22, 22] },
    { kind: 'well', at: [17, 12] },
    { kind: 'sign', at: [20, 7] },
    { kind: 'rustroof', at: [8, 15] }
  ]
};
