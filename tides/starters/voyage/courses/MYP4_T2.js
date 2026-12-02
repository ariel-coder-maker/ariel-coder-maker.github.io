/* Tides of Inquiry voyage · MYP 4 Sciences (grade 9) · Term 2: Bonds, Structures and Systems.
   A play-test build: three islands that review the unit. Open the game with ?course=MYP4_T2 (it's the default).

   Positions are [column, row] on the island's map, counting from 0 at the top left. Put things on walkable tiles.
   Island parts:
     people   crew to talk to. briefing: true opens the logbook after they speak
     glass    sea glass to pick up (the game's coins)
     pieces   things to collect for a mission (shown as glowing orbs with a label)
     missions assemble: put collected pieces in the slots (ordered or not), then answer a follow-up
              spring:   hang the right mass on a spring to lift a platform to a ledge (Hooke's law)
     stops    logbook stops: the game pauses for a real-world task (reading, process journal, a link).
              ask = a typed answer that travels in the result code; minChars = how long it must be; tables = data to show
     reading  the island's reading. It can't be closed for minSeconds (30) the first time; reopen it any time with R
     doors    enter: the way into the dungeon. code: a teacher-code gate (the hash of the code; make one on teacher.html)
              item: a lock door that opens with something in the backpack. exit: the ladder back out
     inside   the dungeon: its own map, start, glass, pieces, missions, stops, doors and fog. boss.inside puts the boss there
     missions kind forge: build ionic compounds atom by atom from found elements (charge, metal, ide on each piece)
     fog      fog creatures, one question each
     boss     appears once the fog is gone and every mission, stop and the reading are done
   Textbook pages are scanned-PDF page numbers and may be a page or two off the printed book. */
window.VOYAGE = {
  id: 'myp4-t2',
  course: 'MYP 4 Sciences',
  world: 'The Deep · Bonds, Structures and Systems',
  hearts: 3,
  playtest: true,          // shows the "Tell us" feedback button and the feedback form at the end

  feedback: [
    { id: 'fun', q: 'How fun was this, from 1 (boring) to 5 (loved it)?', scale: 5 },
    { id: 'best', q: 'What was the best part?' },
    { id: 'worst', q: 'What was the most boring or annoying part?' },
    { id: 'add', q: 'If you could add one thing to the game, what would it be?' }
  ],

  islands: [
    {
      id: 'L01', lessons: '1–2', name: 'Element Atoll', map: 'atoll', start: [15, 18],
      reading: { title: 'Groups, periods and patterns', minSeconds: 30, paras: [
        'The modern periodic table lists the elements in order of atomic number, the number of protons. Rows are periods. Columns are groups.',
        'Elements in the same group have the same number of electrons in their outer shell (valence electrons). Atoms react using those outer electrons, so a group reacts in similar ways.',
        'Group 1, the alkali metals, each have one outer electron. Going down the group the atoms get bigger and more inner shells shield the outer electron from the nucleus, so it is lost more easily: reactivity increases from lithium to sodium to potassium.',
        'Group 17, the halogens, react by gaining an electron. Down the group the atoms get bigger and the nucleus pulls less strongly on an incoming electron, so reactivity decreases.',
        'Group 18, the noble gases, already have a full outer shell. They have nothing to gain or lose, so they barely react at all.'
      ], source: 'Sciences MYP 4 and 5, chapter 3' },
      brief: 'The modern periodic table orders elements by atomic number. Columns are groups: elements in a group have the same number of outer-shell electrons, so they react in similar ways. Going down group 1 the metals get more reactive; going down group 17 the halogens get less reactive. Group 18, the noble gases, barely react at all.',
      words: ['atomic number', 'group', 'period', 'alkali metals', 'halogens', 'noble gases'],
      pages: 'Sciences MYP 4 and 5 textbook, pages 52–64',
      people: [
        { crew: 'mira', at: [14, 14], facing: 'down', briefing: true,
          lines: ['This atoll is laid out like the periodic table. Every beach is a group.', 'The beacon on the north shore has gone dark. It only lights when the alkali metals sit in the right order.', 'Read the logbook first. Then find the three metal crystals.'] },
        { crew: 'pip', at: [6, 9], facing: 'right',
          lines: ['I saw three glowing crystals: lithium, sodium and potassium!', 'Fog creatures guard the atoll. Bump into them and answer to clear them.'] }
      ],
      glass: [[4, 5], [24, 12], [10, 15], [26, 9], [8, 3]],
      pieces: [
        { id: 'Li', label: 'Li', name: 'lithium crystal', at: [22, 5] },
        { id: 'Na', label: 'Na', name: 'sodium crystal', at: [3, 10] },
        { id: 'K', label: 'K', name: 'potassium crystal', at: [19, 3] }
      ],
      missions: [
        { id: 'beacon', kind: 'assemble', at: [15, 5], station: 'beacon', crew: 'mira',
          title: 'Light the beacon', prompt: 'Place the group 1 metals from least reactive to most reactive.',
          need: ['Li', 'Na', 'K'], ordered: true,
          hint: 'Which one has its outer electron furthest from the nucleus? That one loses it most easily.',
          then: { q: 'Why does reactivity increase down group 1?', c: ['The outer electron is further from the nucleus, so it is lost more easily', 'The atoms get lighter', 'They gain more electrons', 'Their outer shells get fuller'], a: 0, hint: 'Think about distance and attraction.' },
          makes: 'Beacon flame' }
      ],
      stops: [],
      fog: [
        { name: 'Mass Muddler', at: [7, 12], crew: 'mira', q: 'What decides the order of elements in the modern periodic table?', c: ['Atomic number', 'Atomic mass', 'Date of discovery', 'Number of neutrons'], a: 0, hint: 'Which number never repeats from one element to the next?' },
        { name: 'Group Gremlin', at: [22, 8], crew: 'pip', q: 'Elements in the same group have the same…', c: ['number of outer-shell electrons', 'number of neutrons', 'atomic mass', 'number of shells'], a: 0, hint: 'Same group, similar reactions. Which part of the atom does the reacting?' },
        { name: 'Halogen Haze', at: [12, 4], crew: 'mira', q: 'Going down group 17, the halogens become…', c: ['less reactive', 'more reactive', 'metals', 'noble gases'], a: 0, hint: 'Halogens react by gaining an electron. Is that easier close to the nucleus or far from it?' }
      ],
      boss: { name: 'The Inert Baron', at: [15, 16], crew: 'mira', q: 'Why are the noble gases so unreactive?', c: ['Their outer shell is already full', 'They are too heavy to move', 'They have no electrons', 'They are always liquids'], a: 0, hint: 'What are other atoms trying to get when they react?' }
    },

    {
      id: 'L03', lessons: '3', name: 'Rust Harbour', map: 'harbour', start: [15, 17],
      brief: 'Across a period the shells stay the same and the shielding hardly changes, but every step adds a proton. The nucleus pulls harder, so a metal further right has to pull off more electrons against a stronger pull: sodium is more reactive than magnesium, and magnesium more than aluminum. The reactivity series ranks metals from data. Corrosion is a metal slowly reacting with oxygen and water. Some oxide layers flake off (rust); some stick and seal the metal (aluminum oxide). Galvanizing coats iron with zinc so the zinc corrodes first.',
      words: ['period', 'nuclear charge', 'shielding effect', 'valence electrons', 'reactivity series', 'corrosion', 'oxide layer', 'galvanizing'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 3, figure 3.18 (pages 52–64)',
      reading: { title: 'Across a period, and why roofs rust', minSeconds: 30, paras: [
        'A period is a row of the periodic table. Every atom in period 3, from sodium to argon, has three shells, so the shielding effect stays about the same all the way across.',
        'What changes is the nuclear charge. Each step to the right adds one proton, so the nucleus pulls harder on the outer electrons. Metals react by losing their valence electrons. Sodium (2,8,1) loses one, magnesium (2,8,2) must lose two and aluminum (2,8,3) three, each against a stronger pull. So metal reactivity falls across a period: sodium, then magnesium, then aluminum.',
        'We can rank metals from data. The faster a metal makes hydrogen gas in dilute acid, the more reactive it is.',
        'Corrosion is a metal slowly reacting with oxygen and water in the air, and Yangon’s monsoon brings plenty of both. What matters is the layer that forms on the surface: does it flake off, or does it stick and protect the metal underneath?'
      ], tables: [
        { caption: 'Metals in dilute acid', head: ['Metal', 'What you see', 'Time for 20 mL of hydrogen (s)'],
          rows: [['Zinc', 'steady bubbles', '90'], ['Copper', 'nothing happens', 'no gas'], ['Magnesium', 'fast fizzing, gets warm', '15'], ['Iron', 'slow bubbles', '600']] },
        { caption: 'Metals in humid air', head: ['Metal', 'In humid air', 'Does the surface layer protect it?'],
          rows: [['Iron (steel)', 'rusts: iron + oxygen + water make hydrated iron oxide', 'no: rust flakes off, so fresh iron keeps rusting'],
                 ['Aluminum', 'reacts fast with oxygen to make aluminum oxide', 'yes: the oxide sticks and seals the metal'],
                 ['Zinc coat on iron (galvanized)', 'zinc is more reactive, so it corrodes first', 'yes: the iron underneath is protected while zinc remains'],
                 ['Copper', 'corrodes very slowly to a green layer', 'yes: the green layer is slow to form and stays on']] }
      ], source: 'Lesson 3 data tables · Sciences MYP 4 and 5, chapter 3' },
      people: [
        { crew: 'mira', at: [9, 7], facing: 'down', briefing: true,
          lines: ['Look at these roofs. Twenty monsoons, and some are rusted through while others still shine.', 'Before we pick a metal to fix the village roofs, read the logbook page. It has the data.', 'Then collect the four metal samples on the island and light the reactivity beacon by the path.'] },
        { crew: 'oldsaw', at: [21, 9], facing: 'left',
          lines: ['My roof’s plain steel. Rusty within a year, kid. Every monsoon I patch it.', 'The answers to my roof problem are down in the Old Copper Mine. The gate’s locked, though. Your teacher has the code.'] }
      ],
      glass: [[3, 6], [27, 9], [11, 13], [25, 5]],
      pieces: [
        { id: 'Mg', label: 'Mg', name: 'magnesium sample', at: [4, 9] },
        { id: 'Zn', label: 'Zn', name: 'zinc sample', at: [24, 11] },
        { id: 'Fe', label: 'Fe', name: 'iron sample', at: [26, 8] },
        { id: 'Cu', label: 'Cu', name: 'copper sample', at: [6, 13] }
      ],
      missions: [
        { id: 'series', kind: 'assemble', at: [15, 10], station: 'beacon', crew: 'mira',
          title: 'Light the reactivity beacon', prompt: 'Use the acid data in the reading. Place the four metals from MOST reactive to LEAST reactive.',
          need: ['Mg', 'Zn', 'Fe', 'Cu'], ordered: true, orderHint: 'Most reactive on the left, least on the right.',
          hint: 'Which metal made 20 mL of hydrogen fastest? Which made none at all? Press R to reopen the reading.',
          then: { q: 'What is the best evidence that magnesium is the most reactive of the four?', c: ['It made 20 mL of hydrogen in 15 s, the fastest', 'It is the lightest metal', 'It is the shiniest', 'Copper made no gas'], a: 0, hint: 'The evidence has to be about magnesium itself, from the data table.' },
          makes: 'Reactivity chart' }
      ],
      stops: [
        { id: 'q6', at: [12, 6], title: 'Logbook stop: potassium or calcium?', minSeconds: 20, minChars: 40,
          task: 'Worksheet question 6. Use the period 4 table. Think first, then write your answer in the box (and in your process journal if your teacher asks).',
          tables: [{ caption: 'Period 4', head: ['Metal', 'Protons', 'Electron arrangement'], rows: [['Potassium (K)', '19', '2,8,8,1'], ['Calcium (Ca)', '20', '2,8,8,2']] }],
          ask: 'Which is more reactive, potassium or calcium? Explain using nuclear charge, shells and valence electrons.',
          frame: '___ is more reactive because both have ___ shells, but ___' },
        { id: 'q7', at: [7, 11], title: 'Logbook stop: two trends at once', minSeconds: 20, minChars: 40,
          task: 'Worksheet question 7. Sodium is 2,8,1. One comparison below is a group trend and one is a period trend.',
          ask: 'Is potassium more or less reactive than sodium, AND than calcium? Explain each comparison and say which is the group trend and which is the period trend.',
          frame: 'Compared with sodium, potassium is ___ because ___. Compared with calcium, ___' }
      ],
      doors: [
        { id: 'mine-gate', at: [20, 6], out: [20, 7], enter: true, name: 'the Old Copper Mine', code: '3pel2w',
          prompt: 'The gate is padlocked. Your teacher will give the class the code when it’s time to go down into the mine.' }
      ],
      fog: [
        { name: 'Shell Shifter', at: [6, 10], crew: 'mira', q: 'Going across period 3 from sodium to argon, the number of electron shells…', c: ['stays the same', 'goes up by one each step', 'goes down by one each step', 'doubles'], a: 0, hint: 'Every atom in a period sits in the same row. What does the row number tell you?' },
        { name: 'Pull Phantom', at: [24, 6], crew: 'mira', q: 'Why does the nuclear charge increase across a period?', c: ['Each element has one more proton than the last', 'The atoms get more shells', 'The shielding gets stronger', 'The atoms lose electrons'], a: 0, hint: 'Nuclear charge is the pull of the protons. What goes up by one each step?' },
        { name: 'Down-Group Ghoul', at: [18, 12], crew: 'pip', q: 'Lesson 2 check: going down group 1, reactivity…', c: ['increases', 'decreases', 'stays the same', 'goes up, then down'], a: 0, hint: 'Bigger atoms, more shielding. Is the outer electron easier or harder to lose?' }
      ],
      inside: {
        name: 'the Old Copper Mine', map: 'mine', start: [5, 16],
        enterLine: 'Watch your step. The mine has three chambers, and the doors only open for people who know their metals.',
        glass: [[2, 2], [14, 16], [7, 4]],
        pieces: [
          { id: 'Na', label: 'Na', name: 'sodium (stored under oil)', at: [8, 15] },
          { id: 'Mg3', label: 'Mg', name: 'magnesium ribbon', at: [12, 3] },
          { id: 'Al', label: 'Al', name: 'aluminum foil', at: [18, 15] }
        ],
        missions: [
          { id: 'period3', kind: 'assemble', at: [15, 5], station: 'beacon', crew: 'mira',
            title: 'Unlock the period 3 key', prompt: 'Place the period 3 metals from MOST reactive to LEAST reactive.',
            need: ['Na', 'Mg3', 'Al'], ordered: true, orderHint: 'Most reactive on the left.',
            hint: 'Same shells across a period. Which one has the fewest protons pulling on its outer electrons, and the fewest to lose?',
            then: { q: 'Why is aluminum less reactive than sodium?', c: ['It has more protons pulling and must lose three electrons, not one', 'It has more shells', 'It is a non-metal', 'Its atoms are bigger'], a: 0, hint: 'Count the protons and the valence electrons for each.' },
            makes: 'Period 3 key' }
        ],
        stops: [
          { id: 'q8', at: [17, 12], title: 'Logbook stop: choose a roof', minSeconds: 20, minChars: 60,
            task: 'Worksheet question 8. A family in Yangon needs a new roof. Use the roofing data below and the humid-air table in the reading (press R).',
            tables: [{ caption: 'Roofing sheets in Yangon', head: ['Roofing sheet', 'First corrosion seen', 'Typical life (years)', 'Weight', 'Cost (vs galvanized)'],
              rows: [['Plain steel, unpainted', 'rust within 1 year', '5–8', 'heavy', 'cheaper'], ['Galvanized steel (zinc-coated)', 'white zinc spots after a few years', '15–25', 'heavy', '1 (reference)'], ['Aluminum', 'dull gray surface only', '30–40', 'light', 'about 2 times'], ['Copper', 'turns brown, then green', 'over 50', 'heavy', 'about 10 times']] }],
            ask: 'Which roof would you choose? Justify it against one other option with at least two pieces of data and one idea about corrosion.',
            frame: 'I would choose ___ because ___. Compared with ___, it ___.' },
          { id: 'q9', at: [3, 4], title: 'Logbook stop: the aluminum puzzle', minSeconds: 20, minChars: 40,
            task: 'Worksheet question 9. Aluminum is more reactive than iron, yet an aluminum roof lasts much longer in Yangon.',
            ask: 'Explain why. Then say what would happen if the oxide layer were scratched off.',
            frame: 'Aluminum lasts longer because ___. If the layer were scratched, ___' }
        ],
        doors: [
          { id: 'mine-exit', at: [5, 17], exit: true },
          { id: 'door-chart', at: [10, 9], item: 'Reactivity chart', crew: 'mira',
            locked: ['Four metal plates are set into this door: magnesium, zinc, iron, copper. It wants them in order.', 'We need the reactivity chart from the beacon outside.'], opened: 'You hold up the reactivity chart. The plates slide into order and the door opens.' },
          { id: 'door-p3', at: [20, 9], item: 'Period 3 key', crew: 'mira',
            locked: ['This door has three slots: Na, Mg, Al. The beacon in this chamber makes the key.'], opened: 'The period 3 key turns. The last chamber is open.' }
        ],
        fog: [
          { name: 'Flaky Rustling', at: [7, 12], crew: 'oldsaw', q: 'Why does an iron gate keep rusting deeper and deeper?', c: ['The rust flakes off, so fresh iron keeps meeting air and water', 'Iron is the most reactive metal', 'Rust is a liquid', 'Iron has no oxide'], a: 0, hint: 'Look at the last column of the humid-air table. Does rust protect the iron?' },
          { name: 'Shiny Lie', at: [13, 14], crew: 'mira', q: 'Corrosion is…', c: ['a metal slowly reacting with oxygen and water in the air', 'a metal melting in the sun', 'a metal getting heavier for no reason', 'paint peeling off'], a: 0, hint: 'Which two things in Yangon’s air does the reading name?' }
        ]
      },
      boss: { name: 'The Rust Baron', at: [25, 9], inside: true, crew: 'oldsaw', q: 'A galvanized roof gets a deep scratch down to the iron. Why does the iron still not rust straight away?', c: ['Zinc is more reactive, so the zinc corrodes first instead of the iron', 'Zinc is less reactive, so it stops all reactions', 'The scratch fills with paint', 'Iron does not react with water'], a: 0, hint: 'Galvanizing: which metal corrodes first, and why?' }
    },

    {
      id: 'L06', lessons: '6–8, 12', name: 'Forge Island', map: 'harbour', start: [15, 17],
      brief: 'Atoms bond in three main ways. In ionic bonding a metal gives electrons to a non-metal, making ions that attract in a giant lattice. In covalent bonding non-metal atoms share pairs of electrons. In metallic bonding metal ions sit in a sea of delocalized electrons, which is why metals conduct and bend. Alloys mix in atoms of a different size, so layers can’t slide as easily and the metal gets harder.',
      words: ['ionic bond', 'cation', 'anion', 'covalent bond', 'metallic bond', 'delocalized electrons', 'alloy', 'dot-and-cross diagram'],
      pages: 'Sciences MYP 4 and 5 textbook, pages 76–88 and 104–107',
      reading: { title: 'How ionic compounds form', minSeconds: 30, paras: [
        'Metal atoms have only a few valence electrons. They lose them and become positive ions (cations): sodium becomes Na⁺, magnesium Mg²⁺, calcium Ca²⁺.',
        'Non-metal atoms are a few electrons short of a full outer shell. They gain electrons and become negative ions (anions): chlorine becomes the chloride ion Cl⁻, oxygen the oxide ion O²⁻.',
        'Opposite charges attract. This electrostatic force of attraction is the ionic bond. Millions of ions pack into a giant lattice, which is why ionic compounds are hard, have high melting points, and shatter when a layer shifts and like charges line up.',
        'In a compound the charges must cancel. One Na⁺ balances one Cl⁻, so sodium chloride is NaCl. One Mg²⁺ balances one O²⁻, so magnesium oxide is MgO. But Ca²⁺ needs two Cl⁻ ions, so calcium chloride is CaCl₂.',
        'Two non-metals don’t swap electrons, they share them: that is covalent bonding. Two metals mix into an alloy held by metallic bonding.'
      ], source: 'Sciences MYP 4 and 5, chapter 4' },
      people: [
        { crew: 'tavi', at: [9, 7], facing: 'down', briefing: true,
          lines: ['The salt mine under the village is sealed with crystal locks. Only real ionic compounds fit them.', 'Find the elements around the island and bring them to my forge. Build each compound atom by atom. The charges have to cancel or the forge spits it out.', 'Read the logbook page first. Everything you forge goes in your backpack.'] },
        { crew: 'oldsaw', at: [21, 9], facing: 'left',
          lines: ['Salt on my table, copper in my pans, carbon in my stove. Same atoms, very different bonds, kid.', 'The mine gate has a padlock. Your teacher has the code.'] }
      ],
      glass: [[3, 6], [27, 9], [11, 13], [25, 5]],
      pieces: [
        { id: 'Na', label: 'Na', name: 'sodium', at: [12, 9], metal: true, charge: 1, info: 'group 1 metal: loses 1 electron' },
        { id: 'Mg', label: 'Mg', name: 'magnesium', at: [22, 10], metal: true, charge: 2, info: 'group 2 metal: loses 2 electrons' },
        { id: 'Ca', label: 'Ca', name: 'calcium', at: [13, 13], metal: true, charge: 2, info: 'group 2 metal: loses 2 electrons' },
        { id: 'Cu', label: 'Cu', name: 'copper', at: [4, 9], metal: true, charge: 2, info: 'transition metal: here it loses 2' },
        { id: 'Cl', label: 'Cl', name: 'chlorine', at: [26, 8], metal: false, charge: -1, ide: 'chloride', info: 'group 17: gains 1 electron' },
        { id: 'O', label: 'O', name: 'oxygen', at: [8, 10], metal: false, charge: -2, ide: 'oxide', info: 'group 16: gains 2 electrons' },
        { id: 'C', label: 'C', name: 'carbon', at: [6, 13], metal: false, charge: 0, info: 'group 14: shares electrons' }
      ],
      missions: [
        { id: 'salts', kind: 'forge', at: [15, 10], station: 'forge', crew: 'tavi',
          title: 'Forge three ionic compounds', prompt: 'Tavi’s order list. Work out each formula from the ion charges, then build it in the forge.',
          orders: [
            { name: 'Sodium chloride', formula: 'NaCl', use: 'opens the first crystal lock' },
            { name: 'Magnesium oxide', formula: 'MgO', use: 'heat-proof bricks for the second lock' },
            { name: 'Calcium chloride', formula: 'CaCl₂', use: 'dries the damp air in the mine' }
          ],
          hint: 'Add up the charges of every atom in the forge. A compound only forms when the total is zero.',
          then: { q: 'Solid sodium chloride is hard but shatters when hit. Why?', c: ['A blow shifts a layer so like charges line up and repel', 'Its electrons are free to move', 'It is held by weak forces between molecules', 'Its atoms share electrons'], a: 0, hint: 'Picture the lattice: + − + −. Slide one row along by one ion. What is next to what now?' },
          doneLine: 'All three orders forged. They’re in your backpack, and the crystal locks in the mine will take them.' }
      ],
      stops: [
        { id: 'journal-ionic', at: [12, 6], title: 'Logbook stop: dot and cross', minSeconds: 60, minChars: 20,
          task: 'In your process journal, draw a dot-and-cross diagram for sodium chloride: show sodium’s outer electron moving to chlorine, and the charges on the two ions. Then answer below.',
          ask: 'In one sentence: what happens to sodium’s outer electron, and what charges do the two ions end up with?', link: '', linkLabel: 'Open the worksheet' }
      ],
      doors: [
        { id: 'salt-gate', at: [20, 6], out: [20, 7], enter: true, name: 'the Salt Mine', code: 'q55rhy',
          prompt: 'The gate is padlocked. Your teacher will give the class the code when it’s time to go down into the mine.' }
      ],
      fog: [
        { name: 'Swap Sprite', at: [6, 10], crew: 'tavi', q: 'In sodium chloride, what happens to sodium’s outer electron?', c: ['It moves to chlorine', 'It is shared with chlorine', 'Chlorine gives it one more', 'It disappears'], a: 0, hint: 'Which one is a metal with one lonely outer electron?' },
        { name: 'Share Shade', at: [24, 6], crew: 'oldsaw', q: 'A covalent bond forms when two non-metal atoms…', c: ['share a pair of electrons', 'transfer an electron', 'swap protons', 'repel each other'], a: 0, hint: 'Neither wants to give an electron away. What can they do instead?' },
        { name: 'Lattice Lurker', at: [18, 12], crew: 'tavi', q: 'Why does solid salt NOT conduct electricity?', c: ['Its ions are locked in place', 'It has no ions', 'Its electrons are delocalized', 'It is a metal'], a: 0, hint: 'Current needs charged particles that can move. Can they, in a solid?' }
      ],
      inside: {
        name: 'the Salt Mine', map: 'mine', start: [5, 16],
        enterLine: 'Crystal locks everywhere. Good thing your backpack is full of ionic compounds.',
        glass: [[2, 2], [14, 16], [7, 4]],
        doors: [
          { id: 'salt-exit', at: [5, 17], exit: true },
          { id: 'lock-nacl', at: [10, 9], item: 'Sodium chloride (NaCl)', crew: 'tavi',
            locked: ['A cube-shaped crystal lock. It only takes sodium chloride.', 'Forge it at my forge outside: one Na⁺ for every Cl⁻.'], opened: 'The salt crystal clicks into the lock. The door slides open.' },
          { id: 'lock-mgo', at: [20, 9], item: 'Magnesium oxide (MgO)', crew: 'tavi',
            locked: ['This corridor is a furnace. We need heat-proof bricks of magnesium oxide to line it.', 'Mg²⁺ and O²⁻. How many of each balance?'], opened: 'You line the corridor with magnesium oxide bricks. The heat can’t touch you.' }
        ],
        fog: [
          { name: 'Metal Mixer', at: [7, 12], crew: 'tavi', q: 'Brass is copper mixed with zinc. What bonding holds it together?', c: ['Metallic', 'Ionic', 'Covalent', 'No bonding'], a: 0, hint: 'Two metals, and electrons free to move.' },
          { name: 'Melt Mimic', at: [13, 14], crew: 'tavi', q: 'Why does magnesium oxide have a very high melting point?', c: ['Strong attraction between many oppositely charged ions in a giant lattice', 'It is made of small separate molecules', 'Its electrons are shared weakly', 'It is a metal'], a: 0, hint: 'How many bonds must break to melt a giant lattice?' }
        ]
      },
      boss: { name: 'The Brittle Duke', at: [25, 9], inside: true, crew: 'tavi', q: 'Diamond and graphite are both pure carbon. Why is graphite soft enough to write with?', c: ['Its layers are held by weak forces and slide', 'It contains a different element', 'It has ionic bonds', 'Its atoms are bigger'], a: 0, hint: 'Same atoms, different arrangement. How is graphite built?' }
    },

    {
      id: 'L09', lessons: '9–11', name: 'Spring Reef', map: 'reef', start: [15, 18],
      reading: { title: 'Forces in structures, and springs', minSeconds: 30, paras: [
        'A structure that isn’t moving is in equilibrium: the forces on it are balanced, so the resultant force is zero.',
        'Tension is a pulling force that stretches a part. Compression is a pushing force that squashes it. Triangles are used everywhere in bridges and towers because a triangle can’t change shape unless one of its sides changes length.',
        'A spring obeys Hooke’s law, F = kx: the force F equals the spring constant k times the extension x. Double the force and the extension doubles, up to the limit of proportionality.',
        'Below the elastic limit a spring goes back to its original length when the force is removed. Stretch it past the elastic limit and the change is plastic: it stays stretched for good.'
      ], source: 'Sciences MYP 4 and 5, pages 96–103' },
      brief: 'A structure in equilibrium has balanced forces: the resultant force is zero. Tension stretches and compression squashes. Triangles keep their shape, which is why they’re everywhere in bridges. A spring obeys Hooke’s law, F = kx, up to its limit of proportionality. Below the elastic limit it springs back; past it, the change is plastic and permanent.',
      words: ['equilibrium', 'tension', 'compression', 'Hooke’s law', 'spring constant', 'elastic limit'],
      pages: 'Sciences MYP 4 and 5 textbook, pages 96–103',
      people: [
        { crew: 'oldsaw', at: [15, 14], facing: 'down', briefing: true,
          lines: ['The supply crates are stuck down on the flat. The only way up to the ledge is the old spring lift.', 'Hang the right mass on it and the platform stops level with the ledge. Too much and you’ll ruin the spring.', 'Logbook first. Then check the stone on the east side.'] },
        { crew: 'kenji', at: [5, 6], facing: 'right',
          lines: ['Careful. What could go wrong with a spring?', 'If it stretches past its elastic limit it won’t come back. Think before you hang anything heavy.'] }
      ],
      glass: [[3, 3], [26, 8], [20, 14], [9, 4]],
      pieces: [],
      missions: [
        { id: 'lift', kind: 'spring', at: [15, 7], station: 'spring', crew: 'kenji',
          title: 'Fix the spring lift', k: 50, target: 0.12, limit: 0.2, g: 10,
          masses: [0.2, 0.4, 0.6, 0.8, 1.2],
          prompt: 'The spring has k = 50 N/m. The platform must drop 0.12 m to meet the ledge. Which mass do you hang? (g = 10 N/kg)',
          hint: 'Work out the force you need first: F = k × x. Then the mass: m = F ÷ g.',
          makes: 'Supply crates' }
      ],
      stops: [
        { id: 'journal-hooke', at: [24, 12], title: 'Logbook stop: Hooke’s law',
          task: 'Read pages 96–103. In your process journal, sketch a force–extension graph for a spring and label the limit of proportionality and the elastic limit.',
          minSeconds: 60, ask: 'In one sentence: what happens to a spring stretched past its elastic limit?', link: '', linkLabel: 'Open the worksheet' }
      ],
      fog: [
        { name: 'Still Specter', at: [4, 9], crew: 'kenji', q: 'A bridge is in equilibrium. What is the resultant force on it?', c: ['Zero', 'Its weight', 'The tension in its cables', 'The load it carries'], a: 0, hint: 'If it isn’t speeding up or slowing down, what must the forces do?' },
        { name: 'Square Wobbler', at: [25, 5], crew: 'oldsaw', q: 'Why are triangles used so often in bridges and towers?', c: ['A triangle can’t change shape without changing a side length', 'Triangles use the least metal of any shape', 'Triangles look modern', 'Triangles have no forces on them'], a: 0, hint: 'Push the corner of a square frame and of a triangle frame. Which one folds?' },
        { name: 'Stretch Wraith', at: [9, 12], crew: 'kenji', q: 'A spring obeys Hooke’s law. If the force doubles, the extension…', c: ['doubles', 'halves', 'stays the same', 'quadruples'], a: 0, hint: 'F = kx. If k stays the same, what happens to x?' }
      ],
      boss: { name: 'The Plastic Colossus', at: [15, 9], crew: 'oldsaw', q: 'A 4 N force stretches a spring by 0.08 m. What is the spring constant?', c: ['50 N/m', '0.32 N/m', '32 N/m', '5 N/m'], a: 0, hint: 'k = F ÷ x. Watch the decimal.' }
    }
  ]
};
