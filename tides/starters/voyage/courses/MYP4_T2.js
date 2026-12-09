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
     reading  the island's reading. The briefing crewmate opens it; it can't be closed for minSeconds the first time.
              Stones, stations and monsters wait until it's read. Reopen it any time with R
              Logbook stops with a question stay open at least 30 seconds (VOYAGE.stopSeconds)
     doors    enter: the way into the dungeon. code: a teacher-code gate (the hash of the code; make one on teacher.html)
              item: a lock door that opens with something in the backpack. exit: the ladder back out
     inside   the dungeon: its own map, start, glass, pieces, missions, stops, doors and fog. boss.inside puts the boss there
     missions kind forge: build ionic compounds atom by atom from found elements (charge, metal, ide on each piece)
     fog      monsters, one question each. kind: fog (default), mite, crab or bat. drops: a piece id the monster carries
              (leave that piece's at out, so it only comes from the monster). glass: sea glass it drops (default 1)
     rooms    houses you can walk into: { key: { name, map: 'room', start, props, people, glass, missions, stops, doors } }.
              The outside door has enter: 'key' and look: 'none' (put it on a D tile); the room's door has exit: true, look: 'doorway'
     props    big scenery drawn over the map: mountain, bigtree, palm, boat, well, barrel, sign, furnace, anvil, table,
              shelf, bed, rug, plant, chest, puddle, rustroof (sizes in art.js). Their tiles can't be walked on
     pal      where the friendly fizz waits. Pass its challenge question (palQ) and it follows you from island to island
     potions  [[x, y], ...] spark potions lying on the map (heal Fizz or a heart; used from the backpack or in battle)
     things   things that talk or do something (look: statue, sodium, grave, board, note, goldchest, closet).
              chest: opens once for glass. blast: ['Na', 'K'] = blows open with that metal + the water flask (a tool piece).
              fearsWater: a character who explodes when you bring water
     people   quest: true puts a gold ! over someone (otherwise a ? until you've talked to them)
     boss     appears once the fog is gone and every mission, stop and the reading are done
   Teacher-code gates: ask the teacher. Make a new one on teacher.html (it makes the hash).
   Textbook pages are scanned-PDF page numbers and may be a page or two off the printed book. */
window.VOYAGE = {
  id: 'myp4-t2', grade: 4,
  course: 'MYP 4 Sciences',
  world: 'The Deep · Bonds, Structures and Systems',
  hearts: 3,
  playtest: true,          // shows the "Tell us" feedback button and the feedback form at the end
  stopSeconds: 30,         // a logbook question can't be closed for this long the first time
  form: {                  // every logbook answer and feedback answer also goes to Dillon's Google Form (responses → Sheet)
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSd_SaHu7l4icSvlXFA25tIXgCjWF7UFuvPB2t2X0ACKUPYr7A/formResponse',
    name: 'entry.2023315431', island: 'entry.2037069862', question: 'entry.1010587273', answer: 'entry.1417172827'
  },

  feedback: [
    { id: 'fun', q: 'How fun was this, from 1 (boring) to 5 (loved it)?', scale: 5 },
    { id: 'best', q: 'What was the best part?' },
    { id: 'worst', q: 'What was the most boring or annoying part?' },
    { id: 'add', q: 'If you could add one thing to the game, what would it be?' }
  ],

  islands: [
    {
      id: 'L01', lessons: '1–2', uses: { 1: 'learning', 2: 'learning' }, name: 'Element Atoll', map: 'atoll', start: [15, 18], pal: [20, 13],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Periodic table", "q": "Rows across the periodic table are called…", "c": ["periods", "groups", "families", "shells"], "a": 0, "hint": "Columns are groups."},
        {"topic": "Periodic table", "q": "Group 1 elements are called…", "c": ["alkali metals", "halogens", "noble gases", "transition metals"], "a": 0, "hint": "They make alkalis with water."},
        {"topic": "Periodic table", "q": "Going DOWN group 17, the halogens get…", "c": ["less reactive", "more reactive", "exactly the same", "radioactive"], "a": 0, "hint": "The opposite trend to group 1."},
        {"topic": "Periodic table", "q": "The atomic number of an element is the number of…", "c": ["protons", "neutrons", "shells", "molecules"], "a": 0, "hint": "It sets the element’s place in the table."},
        {"topic": "Periodic table", "q": "Sodium is in group 1. How many outer-shell electrons does it have?", "c": ["1", "2", "7", "8"], "a": 0, "hint": "Group number = outer electrons for groups 1 and 2."},
        {"topic": "Periodic table", "q": "Which group are the noble gases in?", "c": ["18", "1", "17", "2"], "a": 0, "hint": "The very last column."}
      ],
      challenges: [{ sp: 'glowmote', kind: 'glowmote', name: 'Glowmote', at: [21, 11], crew: 'pip', topic: 'The periodic table',
        intro: ['✊ I’m Glowmote, a puff of noble gas. My outer shell is full, so I don’t react to anybody.', 'Well, except a challenge. Beat me and I’ll join your crew.'],
        joinLine: 'Full shell, full crew. Let’s go!',
        q: 'Why do noble gases barely react?', c: ['Their outer shell of electrons is full', 'They have no protons', 'They are too heavy', 'They are metals'], a: 0, hint: 'Look at the outer shell.',
        more: [{ q: 'The modern periodic table is ordered by…', c: ['atomic number', 'atomic mass', 'colour', 'the date each element was found'], a: 0, hint: 'The number of protons.' },
               { q: 'Elements in the same group have the same number of…', c: ['outer-shell electrons', 'neutrons', 'shells', 'atoms'], a: 0, hint: 'That’s why a group reacts in similar ways.' },
               { q: 'Going DOWN group 1, the alkali metals get…', c: ['more reactive', 'less reactive', 'exactly the same', 'unreactive'], a: 0, hint: 'Think of lithium, then sodium, then potassium in water.' }] }],
      palQ: { q: 'Fizz loves the most reactive metals. Which group of the periodic table holds them?', c: ['Group 1', 'Group 18', 'Group 17', 'Group 2'], a: 0, hint: 'One outer electron, easy to lose.' },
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
        { id: 'Li', label: 'Li', name: 'lithium crystal' },
        { id: 'Na', label: 'Na', name: 'sodium crystal' },
        { id: 'K', label: 'K', name: 'potassium crystal' }
      ],
      missions: [
        { id: 'beacon', kind: 'assemble', at: [15, 5], station: 'beacon', crew: 'mira',
          title: 'Light the beacon', prompt: 'Place the group 1 metals from least reactive to most reactive.',
          need: ['Li', 'Na', 'K'], ordered: true,
          hint: 'Which one has its outer electron furthest from the nucleus? That one loses it most easily.',
          then: { q: 'Why does reactivity increase down group 1?', c: ['The outer electron is further from the nucleus, so it is lost more easily', 'The atoms get lighter', 'They gain more electrons', 'Their outer shells get fuller'], a: 0, hint: 'Think about distance and attraction.' },
          makes: 'Beacon flame' }
      ],
      stops: [
        { id: 'journal-table', at: [9, 13], title: 'Logbook stop: the trend', minSeconds: 30, minChars: 20,
          task: 'In your process journal, draw the outer shells of lithium, sodium and potassium. Mark how far the outer electron is from the nucleus each time.',
          ask: 'In one sentence: why does reactivity increase going down group 1?', link: '', linkLabel: 'Open the worksheet' }
      ],
      fog: [
        { name: 'Mass Muddler', tier: 1, intro: ["I’m the Mass Muddler. The very first tables sorted elements by mass, and so do I.", "It mostly worked. Mostly. I’m sitting on the lithium crystal."], more: [{q: "The atomic number of an element is the number of…", c: ["protons in its nucleus", "neutrons in its nucleus", "shells it has", "atoms in a molecule"], a: 0, hint: "It’s the number at the top of each box."}], drops: 'Li', at: [7, 12], crew: 'mira', q: 'What decides the order of elements in the modern periodic table?', c: ['Atomic number', 'Atomic mass', 'Date of discovery', 'Number of neutrons'], a: 0, hint: 'Which number never repeats from one element to the next?' },
        { name: 'Group Gremlin', tier: 2, intro: ["Group Gremlin! I live in columns. Everyone in my column acts the same.", "Answer three, and the sodium crystal’s yours."], more: [{q: "A row across the periodic table is called a…", c: ["period", "group", "family", "series"], a: 0, hint: "Columns are groups."}, {q: "Sodium’s electrons are arranged 2,8,1. Which group is it in?", c: ["Group 1", "Group 2", "Group 8", "Group 18"], a: 0, hint: "Count the outer-shell electrons."}], drops: 'Na', at: [22, 8], crew: 'pip', q: 'Elements in the same group have the same…', c: ['number of outer-shell electrons', 'number of neutrons', 'atomic mass', 'number of shells'], a: 0, hint: 'Same group, similar reactions. Which part of the atom does the reacting?' },
        { name: 'Halogen Haze', tier: 2, intro: ["I’m the Halogen Haze, a cloud of group 17 fumes.", "Fluorine at the top is fierce. Iodine at the bottom is sleepy. Guess why."], more: [{q: "Going down group 1, the alkali metals become…", c: ["more reactive", "less reactive", "exactly as reactive", "noble gases"], a: 0, hint: "The outer electron gets further from the nucleus."}, {q: "Which of these elements is a halogen in group 17?", c: ["Chlorine", "Sodium", "Neon", "Magnesium"], a: 0, hint: "Halogens make salts with metals."}], drops: 'K', at: [12, 4], crew: 'mira', q: 'Going down group 17, the halogens become…', c: ['less reactive', 'more reactive', 'metals', 'noble gases'], a: 0, hint: 'Halogens react by gaining an electron. Is that easier close to the nucleus or far from it?' }
      ],
      boss: { name: 'The Inert Baron', at: [15, 16], crew: 'mira', q: 'Why are the noble gases so unreactive?', c: ['Their outer shell is already full', 'They are too heavy to move', 'They have no electrons', 'They are always liquids'], a: 0, hint: 'What are other atoms trying to get when they react?', intro: ["I am the Inert Baron. I sit in group 18 and react with nothing and nobody.", "Beat me with five questions on the table, or the atoll stays dark."], more: [{q: "Which group are the noble gases in?", c: ["Group 18", "Group 1", "Group 7", "Group 2"], a: 0, hint: "The last column."}, {q: "Why does potassium react more violently with water than lithium?", c: ["Its outer electron is further from the nucleus and more shielded, so it is lost more easily", "It has fewer protons", "It is a gas", "It has a full outer shell"], a: 0, hint: "More shells, weaker pull."}, {q: "Elements in the same period have the same number of…", c: ["electron shells", "outer electrons", "protons", "neutrons"], a: 0, hint: "A period is a row."}, {q: "Which scientist arranged an early periodic table and left gaps for elements not yet discovered?", c: ["Dmitri Mendeleev", "Isaac Newton", "Marie Curie", "Charles Darwin"], a: 0, hint: "He predicted gallium before anyone found it."}] }
    },

    {
      id: 'L03', lessons: '3', uses: { 3: 'learning' }, name: 'Rust Harbour', map: 'cove', start: [20, 24],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Reactivity", "q": "Across a period, the nucleus pulls the outer electrons harder because…", "c": ["each step adds a proton", "each step adds a shell", "shielding gets much bigger", "electrons get heavier"], "a": 0, "hint": "Same shells, more nuclear charge."},
        {"topic": "Reactivity", "q": "Why is sodium more reactive than magnesium?", "c": ["It has fewer outer electrons to lose, held less tightly", "It has more protons", "It is a gas", "It has more shells"], "a": 0, "hint": "Losing one electron is easier than losing two."},
        {"topic": "Reactivity", "q": "The reactivity series ranks metals using…", "c": ["data from experiments", "their colour", "their price", "their atomic mass"], "a": 0, "hint": "It comes from results, not guesses."},
        {"topic": "Corrosion", "q": "Rust is the oxide layer of…", "c": ["iron", "aluminum", "zinc", "gold"], "a": 0, "hint": "It flakes off and lets more rust form."},
        {"topic": "Corrosion", "q": "Which keeps an iron nail from rusting the longest?", "c": ["Coating it in zinc (galvanizing)", "Leaving it in salty water", "Scratching it", "Wetting it every day"], "a": 0, "hint": "Zinc corrodes first."},
        {"topic": "Corrosion", "q": "Corrosion needs both oxygen and…", "c": ["water", "light", "heat", "carbon dioxide"], "a": 0, "hint": "Dry iron in air hardly rusts."}
      ],
      challenges: [{ sp: 'rustling', kind: 'rustling', name: 'Rustling', at: [16, 15], crew: 'oldsaw', topic: 'Reactivity and corrosion',
        intro: ['✊ Creak. I’m Rustling. I stood in the harbour rain too long.', 'Beat me and I’ll join your crew. Then maybe somebody will galvanize me.'],
        joinLine: 'Rust and all, I’m with you. Let’s go!',
        q: 'Corrosion is a metal slowly reacting with…', c: ['oxygen and water', 'sunlight only', 'other metals', 'noble gases'], a: 0, hint: 'Think of an iron gate left out in the rain.',
        more: [{ q: 'Galvanizing coats iron with zinc. Why does that protect the iron?', c: ['The zinc corrodes first', 'Zinc is a noble gas', 'Zinc makes iron heavier', 'Zinc stops light reaching the iron'], a: 0, hint: 'Zinc is more reactive than iron.' },
               { q: 'Which is most reactive?', c: ['Sodium', 'Magnesium', 'Aluminum', 'They are all the same'], a: 0, hint: 'Further left in the period, fewer electrons to pull off.' },
               { q: 'Why does aluminum hardly corrode in air?', c: ['Its oxide layer sticks and seals it', 'It is a noble gas', 'It has no electrons', 'Rain bounces off it'], a: 0, hint: 'Some oxide layers flake off. This one doesn’t.' }] }],
      brief: 'Across a period the shells stay the same and the shielding hardly changes, but every step adds a proton. The nucleus pulls harder, so a metal further right has to pull off more electrons against a stronger pull: sodium is more reactive than magnesium, and magnesium more than aluminum. The reactivity series ranks metals from data. Corrosion is a metal slowly reacting with oxygen and water. Some oxide layers flake off (rust); some stick and seal the metal (aluminum oxide). Galvanizing coats iron with zinc so the zinc corrodes first.',
      words: ['period', 'nuclear charge', 'shielding effect', 'valence electrons', 'reactivity series', 'corrosion', 'oxide layer', 'galvanizing'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 3, figure 3.18 (pages 52–64)',
      reading: { title: 'Across a period, and why roofs rust', minSeconds: 60, paras: [
        'A period is a row of the periodic table. Every atom in period 3, from sodium to argon, has three shells, so the shielding effect stays about the same all the way across.',
        'What changes is the nuclear charge. Each step to the right adds one proton, so the nucleus pulls harder on the outer electrons. Metals react by losing their valence electrons. Sodium (2,8,1) loses one, magnesium (2,8,2) must lose two and aluminum (2,8,3) three, each against a stronger pull. So metal reactivity falls across a period: sodium, then magnesium, then aluminum.',
        'Down a group the story is different. Each element down group 1 has one more shell, so the outer electron sits further from the nucleus and more inner electrons shield it. It is lost more easily, so reactivity increases down the group. Keep the two trends apart: across a period, same shells and more protons; down a group, more shells.',
        'We can rank metals from data. Put the same mass of each metal into the same dilute acid. The faster a metal makes hydrogen gas, the more reactive it is. A list of metals from most to least reactive is called a reactivity series.',
        'Corrosion is a metal slowly reacting with substances around it, usually oxygen and water in the air. Yangon’s monsoon brings plenty of both. Iron needs both to rust: an iron nail kept in dry air, or in boiled water sealed under oil, stays shiny, while a nail in water open to the air rusts within days. Salt in the water makes rusting faster.',
        'What matters most is the layer that forms on the surface. Rust is hydrated iron(III) oxide. It is crumbly and flakes away, so fresh iron underneath keeps meeting air and water, and the damage goes deeper every year. Aluminum is more reactive than iron, but its oxide layer is thin, hard and stuck to the metal, so it seals the surface and the reaction stops.',
        'Galvanizing means coating iron or steel with zinc. Zinc is more reactive than iron, so where both are exposed the zinc corrodes first and the iron is protected, even at a scratch. This is called sacrificial protection. Painting or oiling iron also works, but only while the coat is unbroken.'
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
        { crew: 'mira', at: [21, 20], facing: 'left', briefing: true,
          lines: ['Welcome to Rust Harbour. Twenty monsoons, and some roofs here are rusted through while others still shine.', 'Read this page before anything else. It has the data you need, and the monsters on this island ask about it.', 'Then find the four metal samples and light the reactivity beacon in the square. Two of the samples are carried by monsters: a rust mite in the meadow and a crab on the east beach.'] },
        { crew: 'pip', at: [31, 11], facing: 'left',
          lines: ['This tree is older than the harbour. Old Saw says its roots grow right into the copper mine.', 'See that little blue spark creature by the path? It keeps following me. Go and say hi!', 'Old Saw’s workshop is the house with the rusty roof. Walk in through the door.'] }
      ],
      pal: [28, 11],
      glass: [[3, 11], [35, 8], [12, 9], [23, 20], [14, 4], [33, 18]],
      potions: [[5, 6], [34, 7]],   // spark potions: heal Fizz (or a heart); use from the backpack or mid-battle
      pieces: [
        { id: 'Mg', label: 'Mg', name: 'magnesium sample' },
        { id: 'Zn', label: 'Zn', name: 'zinc sample' },
        { id: 'Fe', label: 'Fe', name: 'iron sample' },
        { id: 'Cu', label: 'Cu', name: 'copper sample', at: [34, 10] },
        { id: 'H2O', label: 'H₂O', name: 'flask of water', at: [18, 12], tool: true, use: 'Keep it away from sodium and potassium…' }
      ],
      things: [
        { id: 'cupid', at: [23, 12], look: 'statue', name: 'Cu-pid',
          lines: ['Greetings. I am Cu-pid. Copper. Atomic number 29.', 'A hundred monsoons in this square and not a speck of rust. Just a little green on my wing tips: my patina. It sticks, and it protects me.', 'Copper doesn’t even fizz in dilute acid. Honestly, love is the only thing that makes me react.'] },
        { id: 'nate', at: [17, 20], look: 'sodium', name: 'Nate the Natrium', fearsWater: true,
          lines: ['Stay BACK. I am Nate, and I am sodium.', 'I have one outer electron and I am DESPERATE to get rid of it.', 'So whatever you do, do NOT bring water near me. I fizz. I melt. I zoom around. And then…', '…Also, I live in a jar of oil. It’s a whole thing.'],
          waterLines: ['Wait. Is that… a flask of WATER?', 'Get it away! Get it AWAY! NOOOOOOO—'],
          afterLines: ['(Nate pulls himself back together, a little singed.)', 'Sodium plus water makes sodium hydroxide and hydrogen gas, and the heat lights the hydrogen. Every. Single. Time.'],
          doneLines: ['You again. I can still smell the hydrogen.', 'Potassium has it worse, you know. It goes off with a lilac flame.'] },
        { id: 'grave1', at: [10, 5], look: 'grave', name: 'Old grave', lines: ['Here lies a plain steel nail.', 'Left out in the monsoon. Should have been galvanized.'] },
        { id: 'grave2', at: [12, 5], look: 'grave', name: 'Old grave', lines: ['R.I.P. Potassium.', 'Met some water. It went badly. Lilac flames at the funeral.'] },
        { id: 'grave3', at: [14, 6], look: 'grave', name: 'Old grave', lines: ['Here lies Argon.', 'Never reacted to anything. Not even this.'] },
        { id: 'tea', at: [27, 20], look: 'board', name: 'Tea stall board',
          lines: ['Rust Harbour Tea Stall. Today: sweet milk tea, lahpet (tea-leaf salad) and fried snacks.', 'Pinned underneath: “Closed in monsoon storms. Our tin roof leaks. Should have bought aluminum.”'] }
      ],
      missions: [
        { id: 'series', kind: 'assemble', at: [20, 13], station: 'beacon', crew: 'mira',
          title: 'Light the reactivity beacon', prompt: 'Use the acid data in the reading. Place the four metals from MOST reactive to LEAST reactive.',
          need: ['Mg', 'Zn', 'Fe', 'Cu'], ordered: true, orderHint: 'Most reactive on the left, least on the right.',
          hint: 'Which metal made 20 mL of hydrogen fastest? Which made none at all? Press R to reopen the reading.',
          then: { q: 'What is the best evidence that magnesium is the most reactive of the four?', c: ['It made 20 mL of hydrogen in 15 s, the fastest', 'It is the lightest metal', 'It is the shiniest', 'Copper made no gas'], a: 0, hint: 'The evidence has to be about magnesium itself, from the data table.' },
          makes: 'Reactivity chart' }
      ],
      stops: [
        { id: 'q6', at: [11, 10], title: 'Logbook stop: potassium or calcium?', minSeconds: 30, minChars: 40,
          task: 'Worksheet question 6. Use the period 4 table. Think first, then write your answer in the box (and in your process journal if your teacher asks).',
          tables: [{ caption: 'Period 4', head: ['Metal', 'Protons', 'Electron arrangement'], rows: [['Potassium (K)', '19', '2,8,8,1'], ['Calcium (Ca)', '20', '2,8,8,2']] }],
          ask: 'Which is more reactive, potassium or calcium? Explain using nuclear charge, shells and valence electrons.',
          frame: '___ is more reactive because both have ___ shells, but ___' }
      ],
      doors: [
        { id: 'mine-gate', at: [19, 5], out: [19, 6], enter: true, name: 'the Old Copper Mine', code: '3pel2w',
          prompt: 'The gate across the cave mouth is padlocked. Your teacher will give the class the code when it’s time to go down into the mine.' },
        { id: 'cottage-door', at: [7, 10], out: [7, 11], enter: 'cottage', look: 'none', name: 'Mira’s cottage' },
        { id: 'saw-door', at: [8, 17], out: [8, 18], enter: 'saw', look: 'none', name: 'Old Saw’s workshop' }
      ],
      fog: [
        { name: 'Rust Mite', tier: 1, intro: ["I’m a Rust Mite. I chew on iron, and I’m holding the iron sample.", "Before you take it, tell me about period 3."], more: [{q: "Sodium, magnesium, aluminum: which is the most reactive?", c: ["Sodium", "Magnesium", "Aluminum", "They are all the same"], a: 0, hint: "Reactivity falls across a period."}], kind: 'mite', drops: 'Fe', at: [27, 14], crew: 'mira', q: 'Going across period 3 from sodium to argon, the number of electron shells…', c: ['stays the same', 'goes up by one each step', 'goes down by one each step', 'doubles'], a: 0, hint: 'Every atom in a period sits in the same row. What does the row number tell you?' },
        { name: 'Scale Crab', tier: 2, intro: ["Scale Crab. My shell is coated in zinc, and I’m keeping the zinc sample safe.", "Every step across a period, the nucleus gets one proton stronger. Can you explain why that matters?"], more: [{q: "Across period 3, why does it get harder for a metal atom to lose its outer electrons?", c: ["The nucleus pulls harder, and the shielding stays about the same", "The atoms get more shells", "The electrons get heavier", "There are fewer protons"], a: 0, hint: "Same shells, more protons."}, {q: "Magnesium is 2,8,2. How many electrons does it lose when it reacts?", c: ["Two", "One", "Three", "Eight"], a: 0, hint: "Its outer shell."}], kind: 'crab', drops: 'Zn', at: [33, 19], crew: 'mira', q: 'Why does the nuclear charge increase across a period?', c: ['Each element has one more proton than the last', 'The atoms get more shells', 'The shielding gets stronger', 'The atoms lose electrons'], a: 0, hint: 'Nuclear charge is the pull of the protons. What goes up by one each step?' },
        { name: 'Down-Group Ghoul', tier: 2, intro: ["The Down-Group Ghoul. I live at the bottom of group 1, where things get wild.", "Don’t mix me up with the period trend. Different story down here."], more: [{q: "Why is potassium more reactive than sodium?", c: ["Its outer electron is further from the nucleus and more shielded", "It has fewer protons", "It has a full outer shell", "It is in a different period with fewer shells"], a: 0, hint: "One more shell."}, {q: "Going down a group, the number of electron shells…", c: ["increases", "decreases", "stays the same", "drops to zero"], a: 0, hint: "Down a group, each element adds a shell."}], drops: 'Mg', glass: 2, at: [12, 14], crew: 'pip', q: 'Going down group 1, reactivity…', c: ['increases', 'decreases', 'stays the same', 'goes up, then down'], a: 0, hint: 'Bigger atoms, more shielding. Is the outer electron easier or harder to lose?' }
      ],
      rooms: {
        saw: {
          name: 'Old Saw’s workshop', map: 'room', start: [6, 8],
          enterLine: 'Mind the bucket. The roof leaks right onto my workbench, and everything I own is going orange.', enterCrew: 'oldsaw',
          props: [{ kind: 'shelf', at: [1, 1] }, { kind: 'table', at: [4, 1] }, { kind: 'barrel', at: [12, 1] }, { kind: 'anvil', at: [2, 5] }, { kind: 'chest', at: [12, 7] }, { kind: 'puddle', at: [8, 4] }, { kind: 'puddle', at: [9, 5] }],
          people: [
            { crew: 'oldsaw', at: [7, 3], facing: 'down', quest: true,
              lines: ['My roof’s plain steel. Rusty within a year, kid. Every monsoon I patch it.', 'Answer the question on the stone by the window for me. It’s about sodium and its neighbours.', 'The answers to my roof problem are down in the Old Copper Mine, under the mountain. The gate’s locked, though. Your teacher has the code.'] }
          ],
          glass: [[2, 8], [11, 7]],
          stops: [
            { id: 'q7', at: [10, 6], title: 'Logbook stop: two trends at once', minSeconds: 30, minChars: 40,
              task: 'Worksheet question 7. Sodium is 2,8,1. One comparison below is a group trend and one is a period trend.',
              ask: 'Is potassium more or less reactive than sodium, AND than calcium? Explain each comparison and say which is the group trend and which is the period trend.',
              frame: 'Compared with sodium, potassium is ___ because ___. Compared with calcium, ___' }
          ],
          doors: [{ id: 'saw-exit', at: [6, 9], exit: true, look: 'doorway' }]
        },
        cottage: {
          name: 'Mira’s cottage', map: 'room', start: [6, 8],
          props: [{ kind: 'bed', at: [1, 1] }, { kind: 'shelf', at: [4, 1] }, { kind: 'plant', at: [12, 1] }, { kind: 'rug', at: [5, 4] }, { kind: 'table', at: [9, 1] }, { kind: 'chest', at: [1, 7] }],
          people: [
            { crew: 'kenji', at: [10, 5], facing: 'left',
              lines: ['I’m staying with Mira while I test nails for the harbour.', 'Last week I set up three tubes: an iron nail in dry air, one in boiled water sealed under oil, one in water open to the air.', 'Only the last one rusted. Iron needs oxygen AND water. Take one away and it stays shiny.'] }
          ],
          glass: [[12, 7], [3, 4]],
          doors: [{ id: 'cottage-exit', at: [6, 9], exit: true, look: 'doorway' }]
        }
      },
      inside: {
        name: 'the Old Copper Mine', map: 'mine', start: [5, 16],
        enterLine: 'Watch your step. The mine has three chambers, and the doors only open for people who know their metals.',
        glass: [[2, 2], [14, 16], [7, 4]],
        pieces: [
          { id: 'Na', label: 'Na', name: 'sodium (stored under oil)', at: [8, 15] },
          { id: 'Mg3', label: 'Mg', name: 'magnesium ribbon' },
          { id: 'Al', label: 'Al', name: 'aluminum foil' }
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
        things: [
          { id: 'closet', at: [2, 15], look: 'closet', name: 'Alkali metal closet', blast: ['Na', 'K'], glass: 5,
            lines: ['A steel cabinet with big red letters: DO NOT OPEN. SODIUM & POTASSIUM. KEEP DRY.', 'It’s welded shut. Nothing you carry could open it… unless the metal inside reacted.'],
            hint: '(Pip whispers) Sodium hates water. If we had sodium AND some water… there was a flask of water by the well in the square.',
            boomLines: ['You tip a little water through the vent, onto a scrap of your sodium…', 'It fizzes. It skates around. It gets very, very hot…'],
            afterLines: ['BOOM! The hydrogen caught fire and blew the door clean off.', '2Na + 2H₂O → 2NaOH + H₂. Behind the scorch marks: 5 pieces of sea glass someone hid from the Rust Baron.'],
            doneLines: ['A scorched, empty closet. Totally worth it.'] },
          { id: 'foolsgold', at: [27, 3], look: 'goldchest', name: 'Super shiny chest', chest: true, glass: 1,
            lines: ['A chest that shines like pure gold. Au! You’re rich!', 'You heave the lid open…'],
            opened: ['…It’s full of shiny gold-coloured cubes. Fool’s gold! Iron pyrite, FeS₂: iron and sulfur.', 'Real gold is so unreactive it sits in the ground as the pure metal. This lot reacted. Wrong reactivity. Keep digging.', '(One piece of sea glass at the bottom, at least.)'],
            doneLines: ['Still fool’s gold. Still iron sulfide. Still not rich.'] },
          { id: 'note', at: [11, 16], look: 'note', name: 'Crumpled note',
            lines: ['A crumpled note, half under a rock. It says:', '“Under the sea you’ll see your teacher.”', 'Someone from this class has definitely been down here before.'] }
        ],
        doors: [
          { id: 'mine-exit', at: [5, 17], exit: true },
          { id: 'door-chart', at: [10, 9], item: 'Reactivity chart', crew: 'mira',
            locked: ['Four metal plates are set into this door: magnesium, zinc, iron, copper. It wants them in order.', 'We need the reactivity chart from the beacon outside.'], opened: 'You hold up the reactivity chart. The plates slide into order and the door opens.' },
          { id: 'door-p3', at: [20, 9], item: 'Period 3 key', crew: 'mira',
            locked: ['This door has three slots: Na, Mg, Al. The beacon in this chamber makes the key.'], opened: 'The period 3 key turns. The last chamber is open.' }
        ],
        fog: [
          { name: 'Flaky Rustling', tier: 2, intro: ["Flaky Rustling. I’m rust: crumbly, flaky and always hungry for more iron.", "I found a magnesium ribbon down here. It’s yours if you can beat me."], more: [{q: "Rust is the common name for…", c: ["hydrated iron(III) oxide", "zinc oxide", "aluminum oxide", "iron chloride"], a: 0, hint: "Iron, oxygen and water together."}, {q: "An iron nail is kept in completely dry air. What happens?", c: ["It stays shiny, because rusting needs water too", "It rusts faster", "It turns into zinc", "It melts"], a: 0, hint: "Iron needs BOTH oxygen and water."}], drops: 'Mg3', kind: 'mite', at: [7, 12], crew: 'oldsaw', q: 'Why does an iron gate keep rusting deeper and deeper?', c: ['The rust flakes off, so fresh iron keeps meeting air and water', 'Iron is the most reactive metal', 'Rust is a liquid', 'Iron has no oxide'], a: 0, hint: 'Look at the last column of the humid-air table. Does rust protect the iron?' },
          { name: 'Shiny Lie', tier: 3, intro: ["I’m the Shiny Lie. People think a shiny metal never corrodes. Wrong!", "I’m guarding the aluminum foil, and I’m the toughest thing in this mine."], more: [{q: "Aluminum is more reactive than iron, so why doesn’t it crumble away?", c: ["Its oxide layer is thin, hard and stuck on, so it seals the surface", "It isn’t a metal", "It doesn’t react with oxygen", "It is always painted"], a: 0, hint: "Compare the layers that form."}, {q: "How can you rank metals by reactivity in the lab?", c: ["Put the same mass of each in the same acid and compare how fast hydrogen forms", "Weigh them", "Look at their colour", "Heat them all until they melt"], a: 0, hint: "Fair test: same mass, same acid."}, {q: "Painting iron stops rust, but only while…", c: ["the paint coat is unbroken", "it is raining", "the iron is hot", "there is salt nearby"], a: 0, hint: "A scratch lets air and water in."}], drops: 'Al', kind: 'bat', at: [13, 14], crew: 'mira', q: 'Corrosion is…', c: ['a metal slowly reacting with oxygen and water in the air', 'a metal melting in the sun', 'a metal getting heavier for no reason', 'paint peeling off'], a: 0, hint: 'Which two things in Yangon’s air does the reading name?' }
        ]
      },
      boss: { name: 'The Rust Baron', at: [25, 9], inside: true, crew: 'oldsaw', q: 'A galvanized roof gets a deep scratch down to the iron. Why does the iron still not rust straight away?', c: ['Zinc is more reactive, so the zinc corrodes first instead of the iron', 'Zinc is less reactive, so it stops all reactions', 'The scratch fills with paint', 'Iron does not react with water'], a: 0, hint: 'Galvanizing: which metal corrodes first, and why?', intro: ["I am the Rust Baron. Every roof, every gate, every bridge in this harbour will crumble.", "Unless you can stop me. Five questions."], more: [{q: "A list of metals in order from most to least reactive is called a…", c: ["reactivity series", "periodic table", "group", "galvanized list"], a: 0, hint: "You built one at the station."}, {q: "An iron nail in boiled water, sealed under oil, stays shiny. Why?", c: ["No oxygen can reach it", "There is too much water", "Oil is a catalyst", "Boiling turns iron into steel"], a: 0, hint: "Boiling drives the air out; the oil keeps it out."}, {q: "Which is more reactive, zinc or iron?", c: ["Zinc", "Iron", "They are the same", "Neither reacts"], a: 0, hint: "That’s why galvanizing works."}, {q: "Which iron nail rusts fastest?", c: ["One in salty water open to the air", "One in dry air", "One under oil", "One in a sealed empty jar"], a: 0, hint: "Salt speeds it up."}] }
    },

    {
      // Lesson 4 (unit plan v4): classifying living things. Words from the grade 9 lesson 1–4 vocab list; no domain or cladistics yet (lessons 5–6).
      id: 'L04', lessons: '3–4', uses: { 3: 'review', 4: 'learning' }, name: 'Key Jungle', theme: 'jungle', map: 'reef', start: [15, 16],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Classification", "q": "Which is the SMALLEST group in taxonomy?", "c": ["Species", "Kingdom", "Phylum", "Order"], "a": 0, "hint": "The last level."},
        {"topic": "Classification", "q": "Put these in order from biggest: class, family, order", "c": ["class, order, family", "family, order, class", "order, class, family", "class, family, order"], "a": 0, "hint": "K P C O F G S."},
        {"topic": "Binomial names", "q": "How is a binomial name written when typed?", "c": ["In italics, genus with a capital letter", "All capitals", "Underlined, species with a capital", "In bold"], "a": 0, "hint": "Panthera tigris."},
        {"topic": "Binomial names", "q": "Homo sapiens. What is sapiens?", "c": ["The species name", "The genus", "The kingdom", "The family"], "a": 0, "hint": "Genus first, species second."},
        {"topic": "Classification", "q": "Two organisms in the same genus are also in the same…", "c": ["family", "species", "nothing else", "island"], "a": 0, "hint": "Every smaller group sits inside the bigger ones."},
        {"topic": "Dichotomous keys", "q": "Each step of a dichotomous key gives you…", "c": ["two choices", "four choices", "a photo", "the answer straight away"], "a": 0, "hint": "Di = two."}
      ],
      challenges: [{ sp: 'taxbug', kind: 'taxbug', name: 'Taxbug', at: [9, 10], crew: 'pip', topic: 'Classification',
        intro: ['✊ Click-click. I’m Taxbug. Kingdom Animalia, phylum Arthropoda, and very proud of it.', 'Beat me and I’ll join your crew and sort everything for you.'],
        joinLine: 'Filed under: crewmate. Let’s go!',
        q: 'Which is the BIGGEST group in taxonomy?', c: ['Kingdom', 'Species', 'Genus', 'Family'], a: 0, hint: 'From the biggest group down to the smallest: K, P, C, O, F, G, S.',
        more: [{ q: 'In Panthera tigris, which word is the genus?', c: ['Panthera', 'tigris', 'Both', 'Neither'], a: 0, hint: 'Genus first, with a capital letter.' },
               { q: 'A species is a group of organisms that can…', c: ['breed and have fertile offspring', 'live in the same place', 'eat the same food', 'look exactly alike'], a: 0, hint: 'Their babies can have babies too.' },
               { q: 'A dichotomous key identifies an organism using…', c: ['a series of two-choice questions', 'its DNA only', 'a photo search', 'its weight'], a: 0, hint: 'Di = two.' }] }],
      brief: 'Taxonomy sorts living things into seven levels, from the biggest group to the smallest: kingdom, phylum, class, order, family, genus, species. A species is a group of organisms that can breed and have fertile offspring. Every species has a two-part binomial name, genus then species, like Panthera tigris: the genus starts with a capital, the species with a small letter, and the whole name is in italics (underlined when handwritten). A dichotomous key identifies an unknown organism with a series of two-choice questions.',
      words: ['taxonomy', 'kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species', 'binomial nomenclature', 'dichotomous key'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 3, pages 65–68',
      reading: { title: 'Naming and sorting living things', minSeconds: 50, paras: [
        'Quick review from lesson 3 first. Iron rusts when it meets oxygen and water, and Yangon’s humid air has plenty of both. Rust is crumbly and flakes away, so the damage keeps going deeper. Paint or oil keeps air and water out, but only while the coat is unbroken. Galvanizing coats iron with zinc; zinc is more reactive than iron, so it corrodes first and protects the iron even at a scratch.',
        'There are millions of kinds of living things, and the same animal can have a different common name in every language. In Myanmar, English and Thai the tiger has three different names. Scientists need one name that everyone uses.',
        'Taxonomy is the science of naming and grouping living things. It uses seven levels, from the biggest group to the smallest: kingdom, phylum, class, order, family, genus, species. A memory trick: King Philip Came Over For Good Soup.',
        'A species is a group of organisms that can breed together and have fertile offspring. A genus is a group of closely related species. The tiger and the leopard are different species in the same genus, Panthera.',
        'Binomial nomenclature gives every species a two-part name: genus first, then species. Panthera tigris (tiger). Panthera pardus (leopard). Elephas maximus (Asian elephant). The genus starts with a capital letter; the species name starts with a small letter. Printed, the name is in italics; handwritten, you underline it.',
        'A dichotomous key identifies an organism you don’t know. Each step gives two choices (dichotomous means “cut in two”). Pick the one that matches, follow it to the next step, and keep going until you reach a name.'
      ], tables: [
        { caption: 'The tiger, classified', head: ['Level', 'Tiger'],
          rows: [['Kingdom', 'Animalia'], ['Phylum', 'Chordata'], ['Class', 'Mammalia'], ['Order', 'Carnivora'], ['Family', 'Felidae'], ['Genus', 'Panthera'], ['Species', 'tigris']] }
      ], source: 'Lesson 4 · Sciences MYP 4 and 5, chapter 3' },
      palQ: { q: 'Fizz has just been discovered. It’s a new species! What two parts does its scientific name need?', c: ['Genus and species', 'Kingdom and phylum', 'Class and order', 'Family and kingdom'], a: 0, hint: 'Binomial: two names. Which two levels are the smallest?' },
      people: [
        { crew: 'kenji', at: [15, 13], facing: 'down', briefing: true,
          lines: ['Welcome to Key Jungle. I’m surveying everything that lives here.', 'My field guide got soaked, and now half my animals have no names. I need your help sorting them out.', 'But first, the jungle gate has rusted shut in this humid air. Two rust monsters stole my zinc strip and my paint. Win them back and fix the gate: that’s your lesson 3 review.', 'Read the logbook first. Then use the dichotomous key at the clearing to identify the mystery animals.'] },
        { crew: 'pip', at: [6, 7], facing: 'right',
          lines: ['The seven taxonomy cards blew all over the island. Some of the monsters grabbed them!', 'Put them on the ladder by the ferns, biggest group at the top.'] }
      ],
      pal: [22, 7],
      props: [{ kind: 'palm', at: [11, 8] }, { kind: 'bush', at: [24, 4] }],
      things: [
        { id: 'guide', at: [18, 12], look: 'board', name: 'Soggy field guide',
          lines: ['A page you can still read: “Panthera tigris. Tiger. Rare in Myanmar now.”', 'Underneath, in pencil: “Write it properly! Capital G for genus, small s for species, and underline it.”'] }
      ],
      glass: [[3, 6], [27, 5], [13, 3], [23, 15], [7, 15]],
      potions: [[6, 13]],
      pieces: [
        { id: 'zinc', label: 'Zn', name: 'a zinc strip' },
        { id: 'paint', label: 'Pt', name: 'a tin of paint' },
        { id: 'tK', label: 'K', name: 'Kingdom card' },
        { id: 'tP', label: 'P', name: 'Phylum card' },
        { id: 'tC', label: 'C', name: 'Class card' },
        { id: 'tO', label: 'O', name: 'Order card' },
        { id: 'tF', label: 'F', name: 'Family card' },
        { id: 'tG', label: 'G', name: 'Genus card' },
        { id: 'tS', label: 'S', name: 'Species card' }
      ],
      missions: [
        { id: 'gate', kind: 'assemble', at: [12, 15], station: 'lock', crew: 'kenji',
          title: 'Fix the rusty jungle gate', prompt: 'Protect the iron gate two ways: galvanize it first, then paint over the top.',
          need: ['zinc', 'paint'], ordered: true, orderHint: 'Zinc coat first, then the paint on top.',
          hint: 'Zinc goes straight onto the iron. Paint is the outer barrier.',
          then: { q: 'A branch scratches through the paint and the zinc. Why doesn’t the iron rust there?', c: ['The zinc around it is more reactive, so the zinc corrodes instead', 'Iron can’t rust in a jungle', 'The paint grows back', 'Scratches keep water out'], a: 0, hint: 'Sacrificial protection.' },
          makes: 'Jungle gate' },
        { id: 'ladder', requires: 'Jungle gate', locked: ['The gate’s still rusted shut. Fix it first.'], kind: 'assemble', at: [9, 12], station: 'beacon', crew: 'pip',
          title: 'The taxonomy ladder', prompt: 'Put the seven cards in order, from the BIGGEST group to the smallest.',
          need: ['tK', 'tP', 'tC', 'tO', 'tF', 'tG', 'tS'], ordered: true, orderHint: 'Biggest group on the left. King Philip Came Over For Good Soup.',
          hint: 'King Philip Came Over For Good Soup. Press R to reopen the reading.',
          then: { q: 'Which level holds the FEWEST kinds of organism?', c: ['Species', 'Kingdom', 'Class', 'Family'], a: 0, hint: 'The ladder gets narrower as you go down.' },
          makes: 'Taxonomy ladder' },
        { id: 'idkey', kind: 'key', at: [15, 7], station: 'forge', crew: 'kenji', requires: 'Taxonomy ladder', locked: ['Build the taxonomy ladder first. You can’t key anything out without knowing the levels.'],
          title: 'Key out the mystery animals',
          key: { start: 'k1',
            k1: [['Has feathers', '=Pavo muticus (green peafowl)'], ['Has no feathers', 'k2']],
            k2: [['Body covered in scales, no legs', '=Python bivittatus (Burmese python)'], ['Body covered in hair or fur, four legs', 'k3']],
            k3: [['Has a long trunk', '=Elephas maximus (Asian elephant)'], ['Has no trunk', 'k4']],
            k4: [['Coat has dark stripes', '=Panthera tigris (tiger)'], ['Coat has dark spots', '=Panthera pardus (leopard)']] },
          creatures: [
            { name: 'Mystery animal A', desc: 'Orange fur with long dark stripes. Four legs, sharp claws, no trunk.', is: 'Panthera tigris (tiger)' },
            { name: 'Mystery animal B', desc: 'A very long body covered in brown and cream scales. No legs at all.', is: 'Python bivittatus (Burmese python)' },
            { name: 'Mystery animal C', desc: 'Pale yellow fur covered in dark spots shaped like little roses. Four legs, no trunk.', is: 'Panthera pardus (leopard)' },
            { name: 'Mystery animal D', desc: 'Thick grey skin with a few coarse hairs, huge ears, four legs and a long trunk.', is: 'Elephas maximus (Asian elephant)' }
          ],
          hint: 'Read the description again. Which half of this step matches it exactly?',
          then: { q: 'The tiger and the leopard share a genus. What does that tell you?', c: ['They are closely related species', 'They are the same species', 'They can have fertile offspring together', 'They are in different kingdoms'], a: 0, hint: 'A genus is a group of closely related species.' },
          makes: 'Field guide, rewritten' }
      ],
      stops: [
        { id: 'binomial', requires: 'Jungle gate', at: [4, 9], title: 'Logbook stop: write it properly', minSeconds: 30, minChars: 40,
          task: 'The Asian elephant is genus Elephas, species maximus.',
          ask: 'Write the Asian elephant’s binomial name, then give the two rules you followed for writing it.',
          frame: 'The binomial name is ___. Rule 1: ___. Rule 2: ___' },
        { id: 'relate', requires: 'Jungle gate', at: [24, 12], title: 'Logbook stop: how close?', minSeconds: 30, minChars: 40,
          task: 'Use the reading and the tiger table.',
          ask: 'Panthera tigris and Panthera pardus share six of the seven levels. Which one level is different, and why does that make them two separate species?',
          frame: 'They differ only at ___. They are separate species because ___' }
      ],
      fog: [
        { name: 'Rusty', kind: 'mite', drops: 'paint', at: [9, 14], tier: 1, crew: 'kenji',
          intro: ['I’m Rusty, a rust mite. This humid jungle is my favourite place in the world.', 'Iron, oxygen, water: that’s lunch. I nicked the paint so nobody can cover the iron up.'],
          q: 'Iron needs which two things to rust?', c: ['Oxygen and water', 'Salt and sand', 'Zinc and paint', 'Heat and light'], a: 0, hint: 'Both are in humid air.',
          more: [
            { q: 'Why does iron rust so quickly in Yangon’s monsoon season?', c: ['The air holds lots of water, and there is plenty of oxygen', 'There is less oxygen in the rain', 'Rain is made of zinc', 'Cold air makes iron react faster'], a: 0, hint: 'Rusty loves humidity.' }
          ] },
        { name: 'Galva the Guard', kind: 'crab', drops: 'zinc', at: [21, 14], tier: 2, crew: 'kenji',
          intro: ['Galva the Guard. I’m a zinc crab, and I protect iron by getting eaten away first.', 'Thankless job. I’ll hand over my zinc strip if you understand why I do it.'],
          q: 'Galvanizing means coating iron with…', c: ['zinc', 'paint', 'oil', 'aluminum oxide'], a: 0, hint: 'Ask the crab.',
          more: [
            { q: 'Why does zinc corrode before the iron it covers?', c: ['Zinc is more reactive than iron', 'Zinc is less reactive than iron', 'Zinc is not a metal', 'Zinc attracts the rain'], a: 0, hint: 'The more reactive metal reacts first.' },
            { q: 'Aluminum is more reactive than iron but hardly corrodes. Why?', c: ['Its oxide layer sticks to it and seals the surface', 'It has no electrons', 'It is always painted', 'It doesn’t react with oxygen at all'], a: 0, hint: 'Compare the oxide layers: crumbly rust vs a hard seal.' }
          ] },
        { name: 'Rex Ranker', requires: 'Jungle gate', kind: 'raptor', drops: ['tK', 'tC'], at: [8, 6], tier: 1, crew: 'kenji',
          intro: ['RAWR. I’m Rex Ranker. I like things in ORDER.', 'Biggest group at the top, smallest at the bottom. I grabbed two of your ladder cards to keep them tidy.'],
          q: 'Which is the biggest group in the seven-level system?', c: ['Kingdom', 'Species', 'Genus', 'Family'], a: 0, hint: 'King Philip came first.',
          more: [
            { q: 'Which level comes straight before species?', c: ['Genus', 'Family', 'Order', 'Class'], a: 0, hint: '…For Good Soup.' }
          ] },
        { name: 'Phylum Phantom', requires: 'Jungle gate', kind: 'bat', drops: ['tP', 'tO'], at: [21, 9], tier: 1, crew: 'pip',
          intro: ['Whooo… Everyone forgets me. I’m the Phylum Phantom.', 'I live right under the biggest group, and nobody remembers my name.'],
          q: 'Which level comes straight after kingdom?', c: ['Phylum', 'Class', 'Order', 'Genus'], a: 0, hint: 'King PHILIP.',
          more: [
            { q: 'Which level sits between class and family?', c: ['Order', 'Genus', 'Phylum', 'Species'], a: 0, hint: '…Came Over For…' }
          ] },
        { name: 'Species Sprite', requires: 'Jungle gate', kind: 'mite', drops: 'tS', at: [12, 11], tier: 2, crew: 'kenji',
          intro: ['I’m the Species Sprite. Me and my kind can have babies, and our babies can have babies.', 'That’s what makes us one species. Get it right three times and you can have my card.'],
          q: 'A species is a group of organisms that…', c: ['can breed and have fertile offspring', 'live in the same place', 'look exactly alike', 'eat the same food'], a: 0, hint: 'Think about what their offspring can do.',
          more: [
            { q: 'A horse and a donkey can have a baby (a mule), but mules can’t have babies. Are horses and donkeys one species?', c: ['No, because their offspring are not fertile', 'Yes, because they had a baby', 'Yes, because they look alike', 'No, because they live in different places'], a: 0, hint: 'Fertile means the offspring can have offspring too.' },
            { q: 'A tiny chihuahua and a huge Great Dane can breed and have fertile puppies. What does that tell you?', c: ['They are the same species', 'They are different kingdoms', 'They are different species', 'They are different genera but the same family'], a: 0, hint: 'Looks don’t decide it. Breeding does.' }
          ] },
        { name: 'Format Fiend', requires: 'Jungle gate', kind: 'raptor', drops: 'tF', at: [18, 3], tier: 2, crew: 'kenji',
          intro: ['I’m the Format Fiend! I write scientific names however I like.', 'Capitals everywhere! No italics! Who needs rules?'],
          q: 'Which binomial name is written correctly?', c: ['Panthera tigris', 'panthera Tigris', 'Panthera Tigris', 'tigris Panthera'], a: 0, hint: 'Genus first with a capital; species second, all small letters.',
          more: [
            { q: 'You write a scientific name by hand. What do you do to it?', c: ['Underline it', 'Write it all in capitals', 'Put it in brackets', 'Nothing special'], a: 0, hint: 'You can’t write in italics with a pencil.' },
            { q: 'In a printed book, scientific names are written in…', c: ['italics', 'bold capitals', 'a different colour', 'quotation marks'], a: 0, hint: 'Slanted letters.' }
          ] },
        { name: 'Genus Gecko', requires: 'Jungle gate', kind: 'mite', drops: 'tG', at: [26, 10], tier: 2, crew: 'pip',
          intro: ['My cousins and I share a first name. Different second names, though.', 'That first name is our genus. I’m keeping the genus card.'],
          q: 'In a binomial name, the first word is the…', c: ['genus', 'species', 'family', 'kingdom'], a: 0, hint: 'Panthera tigris: which part do the tiger and leopard share?',
          more: [
            { q: 'Elephas maximus is the Asian elephant. Which word is the species name?', c: ['maximus', 'Elephas', 'Asian', 'elephant'], a: 0, hint: 'The second word, small letter.' },
            { q: 'Why do scientists use binomial names instead of common names?', c: ['Everyone in every language uses the same name', 'They are shorter', 'They describe the colour', 'Common names are rude'], a: 0, hint: 'Remember the tiger’s three different names.' }
          ] },
        { name: 'The Key Keeper', requires: 'Jungle gate', kind: 'raptor', at: [13, 14], tier: 3, crew: 'kenji',
          intro: ['I am the Key Keeper. I guard the dichotomous key at the clearing.', 'Every key I make splits in two, again and again, until only one name is left.', 'I’m the toughest beast in this jungle. Four questions. Go.'],
          q: 'Each step of a dichotomous key gives you…', c: ['two choices', 'one answer', 'a list of ten names', 'a picture to colour'], a: 0, hint: 'Di- means two.',
          more: [
            { q: 'The word “dichotomous” means…', c: ['cut in two', 'very old', 'many colours', 'living together'], a: 0, hint: 'It’s in the reading.' },
            { q: 'Which is the best question for one step of a key?', c: ['Has feathers or has no feathers?', 'Is it pretty or ugly?', 'Is it my favourite?', 'Is it big or small-ish?'], a: 0, hint: 'Pick something anyone can see and agree on.' },
            { q: 'A key step says: six legs → insect; eight legs → spider. Your animal has eight legs. It is…', c: ['a spider', 'an insect', 'neither', 'both'], a: 0, hint: 'Follow the half that matches.' }
          ] }
      ],
      boss: { name: 'The Unnamed Beast', at: [15, 9], crew: 'kenji',
        intro: ['Nobody knows what I am. No name. No kingdom. No genus.', 'Classify me, scientist, or stay lost in this jungle forever.'],
        q: 'Imagine scientists in Kachin find a new frog in the genus Hyla. Which name follows the rules?', c: ['Hyla kachinensis', 'hyla Kachinensis', 'Kachinensis hyla', 'Hyla Kachinensis'], a: 0, hint: 'Genus with a capital first, species all lower case.',
        more: [
          { q: 'Which list is in order from the biggest group to the smallest?', c: ['Kingdom, phylum, class, order, family, genus, species', 'Kingdom, class, phylum, family, order, species, genus', 'Species, genus, family, order, class, phylum, kingdom', 'Phylum, kingdom, class, order, genus, family, species'], a: 0, hint: 'King Philip Came Over For Good Soup.' },
          { q: 'Two animals are in the same family. Which levels must they also share?', c: ['Kingdom, phylum, class and order', 'Only genus and species', 'Nothing else', 'Genus only'], a: 0, hint: 'A family sits inside every level above it.' },
          { q: 'Which is NOT a rule for writing binomial names?', c: ['The species name starts with a capital letter', 'The genus comes first', 'The name is in italics when printed', 'The name is underlined when handwritten'], a: 0, hint: 'Which letter is small?' },
          { q: 'What is taxonomy?', c: ['The science of naming and grouping living things', 'The study of taxes', 'Counting how many animals live somewhere', 'Drawing animals'], a: 0, hint: 'The first line of the reading.' }
        ] }
    },

    {
      id: 'L06', lessons: '7–9', uses: { 7: 'learning', 8: 'learning', 9: 'review' }, name: 'Forge Island', map: 'harbour', start: [15, 17], pal: [5, 8],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Bonding", "q": "A negative ion is called an…", "c": ["anion", "cation", "alloy", "atom"], "a": 0, "hint": "An = negative."},
        {"topic": "Bonding", "q": "In an ionic compound, the ions are held in…", "c": ["a giant lattice", "a single pair", "a sea of electrons", "a gas"], "a": 0, "hint": "Millions of ions in a regular pattern."},
        {"topic": "Bonding", "q": "What does a dot-and-cross diagram show?", "c": ["Which atom each electron came from", "The mass of the atom", "How hot the reaction is", "The colour of the compound"], "a": 0, "hint": "Dots from one atom, crosses from the other."},
        {"topic": "Bonding", "q": "Which type of bond holds water (H₂O) together?", "c": ["Covalent", "Ionic", "Metallic", "None"], "a": 0, "hint": "Two non-metals."},
        {"topic": "Alloys", "q": "Why is an alloy harder than the pure metal?", "c": ["Different-sized atoms stop the layers sliding", "It has no electrons", "It is ionic", "It is a liquid"], "a": 0, "hint": "The layers can’t slip past each other easily."},
        {"topic": "Bonding", "q": "Why can metals bend without breaking?", "c": ["Layers of ions slide over each other in the sea of electrons", "They are covalent", "They have no layers", "Their ions repel"], "a": 0, "hint": "Metallic bonding keeps holding as layers move."}
      ],
      challenges: [{ sp: 'bondling', kind: 'bondling', name: 'Bondling', at: [7, 12], crew: 'pip', topic: 'Bonding',
        intro: ['✊ We’re Bondling! A cation and an anion, and we are NOT letting go.', 'Beat us and we’ll join your crew. Both of us.'],
        joinLine: 'Opposites attract. Let’s go!',
        q: 'In ionic bonding, a metal…', c: ['gives electrons to a non-metal', 'shares electrons with a non-metal', 'takes electrons from a noble gas', 'loses protons'], a: 0, hint: 'Metals lose electrons and become positive ions.',
        more: [{ q: 'A positive ion is called a…', c: ['cation', 'anion', 'neutron', 'molecule'], a: 0, hint: 'Ca+ion: the t looks like a plus sign.' },
               { q: 'Non-metal atoms in a covalent bond…', c: ['share pairs of electrons', 'swap protons', 'give all their electrons away', 'sit in a sea of electrons'], a: 0, hint: 'Co-valent: they work together.' },
               { q: 'Why can metals conduct electricity?', c: ['Their delocalized electrons can move', 'They have no electrons', 'Their ions are stuck in a lattice', 'They are covalent'], a: 0, hint: 'A sea of electrons free to flow.' }] }],
      palQ: { q: 'Fizz is a spark creature, so it loves anything that carries electricity. Which of these conducts when it is solid?', c: ['Copper', 'Salt', 'Sugar', 'Wax'], a: 0, hint: 'Metals have a sea of electrons that can move.' },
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
          lines: ['The salt mine under the village is sealed with crystal locks. Only real ionic compounds fit them.', 'Find the elements around the island and bring them to my forge. It’s in my house, right behind me. Build each compound atom by atom. The charges have to cancel or the forge spits it out.', 'Read the logbook page first. Everything you forge goes in your backpack.'] },
        { crew: 'oldsaw', at: [24, 13], facing: 'up',
          lines: ['Salt on my table, copper in my pans, carbon in my stove. Same atoms, very different bonds, kid.', 'The salt mine goes into that mountain. The gate has a padlock, and your teacher has the code.'] }
      ],
      glass: [[3, 6], [27, 9], [11, 13], [25, 5]],
      potions: [[5, 3], [27, 7]],
      pieces: [
        { id: 'Na', label: 'Na', name: 'sodium', metal: true, charge: 1, info: 'group 1 metal: loses 1 electron' },
        { id: 'Mg', label: 'Mg', name: 'magnesium', metal: true, charge: 2, info: 'group 2 metal: loses 2 electrons' },
        { id: 'Ca', label: 'Ca', name: 'calcium', metal: true, charge: 2, info: 'group 2 metal: loses 2 electrons' },
        { id: 'Cu', label: 'Cu', name: 'copper', at: [4, 9], metal: true, charge: 2, info: 'transition metal: here it loses 2' },
        { id: 'Cl', label: 'Cl', name: 'chlorine', metal: false, charge: -1, ide: 'chloride', info: 'group 17: gains 1 electron' },
        { id: 'O', label: 'O', name: 'oxygen', metal: false, charge: -2, ide: 'oxide', info: 'group 16: gains 2 electrons' },
        { id: 'C', label: 'C', name: 'carbon', metal: false, charge: 0, info: 'group 14: shares electrons' }
      ],
      stops: [
        { id: 'journal-ionic', at: [12, 6], title: 'Logbook stop: dot and cross', minSeconds: 30, minChars: 20,
          task: 'In your process journal, draw a dot-and-cross diagram for sodium chloride: show sodium’s outer electron moving to chlorine, and the charges on the two ions. Then answer below.',
          ask: 'In one sentence: what happens to sodium’s outer electron, and what charges do the two ions end up with?', link: '', linkLabel: 'Open the worksheet' }
      ],
      doors: [
        { id: 'forge-door', at: [9, 5], out: [9, 6], enter: 'forge', after: true, look: 'none', name: 'Tavi’s forge' },
        { id: 'salt-gate', at: [22, 12], out: [22, 13], enter: true, name: 'the Salt Mine', code: 'q55rhy',
          prompt: 'The gate across the cave mouth is padlocked. Your teacher will give the class the code when it’s time to go down into the mine.' }
      ],
      fog: [
        { name: 'Swap Sprite', tier: 1, intro: ["Swap Sprite here. I hand electrons from metals to non-metals all day.", "I’m holding sodium and chlorine. Tell me how they bond and they’re yours."], more: [{q: "When sodium loses its outer electron it becomes…", c: ["a positive ion, Na⁺", "a negative ion, Na⁻", "a neutral atom", "a molecule"], a: 0, hint: "Losing a negative electron leaves more protons than electrons."}], drops: ['Na', 'Cl'], at: [6, 10], crew: 'tavi', q: 'In sodium chloride, what happens to sodium’s outer electron?', c: ['It moves to chlorine', 'It is shared with chlorine', 'Chlorine gives it one more', 'It disappears'], a: 0, hint: 'Which one is a metal with one lonely outer electron?' },
        { name: 'Share Shade', tier: 2, intro: ["I’m the Share Shade. Non-metals don’t give electrons away. They share, and I love that.", "Carbon and oxygen are in my pockets."], more: [{q: "Which of these is a covalent substance?", c: ["Water, H₂O", "Sodium chloride, NaCl", "Copper, Cu", "Magnesium oxide, MgO"], a: 0, hint: "Look for a compound made only of non-metals."}, {q: "In a dot-and-cross diagram of a covalent bond, the shared pair of electrons sits…", c: ["in the overlap between the two atoms", "on the metal atom only", "outside both atoms", "in the nucleus"], a: 0, hint: "Shared means both atoms count them."}], drops: ['C', 'O'], at: [24, 6], crew: 'oldsaw', q: 'A covalent bond forms when two non-metal atoms…', c: ['share a pair of electrons', 'transfer an electron', 'swap protons', 'repel each other'], a: 0, hint: 'Neither wants to give an electron away. What can they do instead?' },
        { name: 'Lattice Lurker', tier: 2, intro: ["Lattice Lurker. I hide inside giant ionic lattices, millions of ions packed tight.", "Magnesium and calcium are mine until you prove you know a lattice."], more: [{q: "Molten salt conducts electricity but solid salt doesn’t. Why?", c: ["When it melts the ions are free to move", "Melting makes new electrons", "Solid salt has no ions", "Heat is a conductor"], a: 0, hint: "Current needs moving charged particles."}, {q: "Magnesium forms Mg²⁺ and oxygen forms O²⁻. The formula of magnesium oxide is…", c: ["MgO", "Mg₂O", "MgO₂", "Mg₂O₃"], a: 0, hint: "One 2+ balances one 2−."}], drops: ['Mg', 'Ca'], at: [18, 12], crew: 'tavi', q: 'Why does solid salt NOT conduct electricity?', c: ['Its ions are locked in place', 'It has no ions', 'Its electrons are delocalized', 'It is a metal'], a: 0, hint: 'Current needs charged particles that can move. Can they, in a solid?' }
      ],
      props: [{ kind: 'mountain', at: [19, 8] }, { kind: 'palm', at: [3, 4] }, { kind: 'barrel', at: [12, 16] }, { kind: 'well', at: [14, 8] }],
      rooms: {
        forge: {
          name: 'Tavi’s forge', map: 'room', start: [6, 8],
          enterLine: 'Welcome to my forge! Furnace on the left, anvil in the middle. Use the forge station to build your compounds.', enterCrew: 'tavi',
          props: [{ kind: 'furnace', at: [1, 1] }, { kind: 'anvil', at: [4, 3] }, { kind: 'table', at: [8, 1] }, { kind: 'shelf', at: [11, 1] }, { kind: 'table', at: [10, 5] }, { kind: 'barrel', at: [1, 7] }, { kind: 'chest', at: [12, 8] }],
          glass: [[2, 5], [12, 3]],
            missions: [
              { id: 'salts', kind: 'forge', at: [7, 5], station: 'forge', crew: 'tavi',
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
          doors: [{ id: 'forge-exit', at: [6, 9], exit: true, look: 'doorway' }]
        }
      },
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
          { name: 'Metal Mixer', tier: 2, intro: ["The Metal Mixer! I stir metals together into alloys.", "Bronze, brass, steel. Do you know why they’re stronger than the pure metal?"], more: [{q: "Why is an alloy usually harder than the pure metal?", c: ["Atoms of a different size stop the layers sliding easily", "Alloys have no electrons", "Alloys are ionic", "The atoms are all the same size"], a: 0, hint: "Picture a bump in a neat stack of marbles."}, {q: "Metals conduct electricity because they have…", c: ["delocalized electrons that can move", "ions that can move in the solid", "shared pairs of electrons", "no electrons at all"], a: 0, hint: "The sea of electrons."}], at: [7, 12], crew: 'tavi', q: 'Brass is copper mixed with zinc. What bonding holds it together?', c: ['Metallic', 'Ionic', 'Covalent', 'No bonding'], a: 0, hint: 'Two metals, and electrons free to move.' },
          { name: 'Melt Mimic', tier: 3, intro: ["I’m the Melt Mimic. I pretend every solid melts at the same temperature.", "I’m the toughest thing in this mine. Three questions."], more: [{q: "A white solid melts at 801 °C, doesn’t conduct when solid, but conducts when dissolved in water. What bonding does it have?", c: ["Ionic", "Covalent (small molecules)", "Metallic", "None"], a: 0, hint: "High melting point, conducts only when the ions can move."}, {q: "A substance melts at −182 °C and never conducts. It is most likely made of…", c: ["small covalent molecules", "a giant ionic lattice", "a metal", "an alloy"], a: 0, hint: "Weak forces between molecules, no charged particles."}, {q: "Magnesium burns in air: 0.24 g of magnesium makes 0.40 g of magnesium oxide. How much oxygen joined it?", c: ["0.16 g", "0.64 g", "0.40 g", "0.24 g"], a: 0, hint: "Mass gained = mass of oxygen."}], at: [13, 14], crew: 'tavi', q: 'Why does magnesium oxide have a very high melting point?', c: ['Strong attraction between many oppositely charged ions in a giant lattice', 'It is made of small separate molecules', 'Its electrons are shared weakly', 'It is a metal'], a: 0, hint: 'How many bonds must break to melt a giant lattice?' }
        ]
      },
      boss: { name: 'The Brittle Duke', at: [25, 9], inside: true, crew: 'tavi', q: 'Diamond and graphite are both pure carbon. Why is graphite soft enough to write with?', c: ['Its layers are held by weak forces and slide', 'It contains a different element', 'It has ionic bonds', 'Its atoms are bigger'], a: 0, hint: 'Same atoms, different arrangement. How is graphite built?', intro: ["I am the Brittle Duke. Strike my crystal armour and it shatters, but you have to know why.", "Five questions on bonding, then the mine is yours."], more: [{q: "Calcium forms Ca²⁺ and chlorine forms Cl⁻. The formula of calcium chloride is…", c: ["CaCl₂", "CaCl", "Ca₂Cl", "Ca₂Cl₃"], a: 0, hint: "How many 1− charges cancel one 2+?"}, {q: "Which particles carry the current in a copper wire?", c: ["Delocalized electrons", "Copper ions", "Protons", "Chloride ions"], a: 0, hint: "Metallic bonding."}, {q: "In a covalent bond between two chlorine atoms, each atom…", c: ["shares one electron to make a shared pair", "gives away one electron", "gains two electrons", "loses its outer shell"], a: 0, hint: "Both are non-metals one electron short."}, {q: "Which test would best show that a solid is ionic?", c: ["Dissolve it in water and check if the solution conducts", "Check whether it is shiny", "Weigh it", "See if it bends"], a: 0, hint: "Ions conduct once they can move."}] }
    },

    {
      id: 'L09', lessons: '10–12', uses: { 10: 'learning', 11: 'review', 12: 'learning' }, name: 'Spring Reef', map: 'reef', start: [15, 18], pal: [21, 8],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Forces", "q": "A rope pulling on a bridge is in…", "c": ["tension", "compression", "equilibrium only", "friction"], "a": 0, "hint": "Tension stretches."},
        {"topic": "Forces", "q": "Why are triangles used in bridges?", "c": ["They keep their shape under force", "They are cheaper", "They are lighter than air", "They look nicer"], "a": 0, "hint": "Squares can squash into diamonds."},
        {"topic": "Hooke’s law", "q": "A spring has k = 20 N/m and stretches 0.1 m. What force is on it?", "c": ["2 N", "200 N", "20 N", "0.5 N"], "a": 0, "hint": "F = kx: 20 × 0.1."},
        {"topic": "Hooke’s law", "q": "Doubling the force on a spring (below its limit) makes the extension…", "c": ["double", "half", "stay the same", "four times bigger"], "a": 0, "hint": "Extension is proportional to force."},
        {"topic": "Hooke’s law", "q": "A stiffer spring has a…", "c": ["bigger spring constant", "smaller spring constant", "zero spring constant", "negative extension"], "a": 0, "hint": "More force needed per metre."},
        {"topic": "Forces", "q": "A book rests on a table. The resultant force on it is…", "c": ["zero", "its weight", "upwards", "getting bigger"], "a": 0, "hint": "Balanced forces: equilibrium."}
      ],
      challenges: [{ sp: 'boing', kind: 'boing', name: 'Boing', at: [19, 10], crew: 'pip', topic: 'Forces and springs',
        intro: ['✊ Boing! Boing! Stretch me and I pull back. Squash me and I push back.', 'Beat me and I’ll bounce along with your crew.'],
        joinLine: 'Spring-loaded and ready. Let’s go!',
        q: 'Hooke’s law says the force on a spring is F = kx. What is x?', c: ['The extension', 'The mass', 'The spring constant', 'The time'], a: 0, hint: 'How far it stretches.',
        more: [{ q: 'A structure is in equilibrium when the resultant force is…', c: ['zero', 'as big as possible', 'pointing down', 'pointing up'], a: 0, hint: 'All the forces balance.' },
               { q: 'Past its elastic limit, a spring…', c: ['stays stretched for good', 'springs back perfectly', 'gets stronger', 'shrinks'], a: 0, hint: 'The change becomes plastic: permanent.' },
               { q: 'Squashing something is…', c: ['compression', 'tension', 'equilibrium', 'extension'], a: 0, hint: 'Tension stretches; this one squashes.' }] }],
      palQ: { q: 'Fizz bounces on a spring. Fizz pushes down with 2 N and the spring squashes 0.1 m. What is k?', c: ['20 N/m', '0.2 N/m', '2.1 N/m', '200 N/m'], a: 0, hint: 'k = F ÷ x.' },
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
          minSeconds: 30, ask: 'In one sentence: what happens to a spring stretched past its elastic limit?', link: '', linkLabel: 'Open the worksheet' }
      ],
      fog: [
        { name: 'Still Specter', tier: 1, intro: ["I’m the Still Specter. I never move, because every force on me cancels out.", "Tell me what that means and I’ll drift off."], more: [{q: "A lamp hangs still from a ceiling. Its weight is 20 N. The tension in the cord is…", c: ["20 N upwards", "0 N", "40 N upwards", "20 N downwards"], a: 0, hint: "Balanced forces: equal and opposite."}], at: [4, 9], crew: 'kenji', q: 'A bridge is in equilibrium. What is the resultant force on it?', c: ['Zero', 'Its weight', 'The tension in its cables', 'The load it carries'], a: 0, hint: 'If it isn’t speeding up or slowing down, what must the forces do?' },
        { name: 'Square Wobbler', tier: 2, intro: ["Square Wobbler! Push my corner and I fold flat. Wobble, wobble.", "Two questions about shapes that don’t wobble."], more: [{q: "How do builders stop a square frame from folding over?", c: ["Add a diagonal brace to make two triangles", "Paint it", "Make the sides longer", "Remove one side"], a: 0, hint: "One extra beam turns a square into triangles."}, {q: "A beam in a bridge is being squashed. It is in…", c: ["compression", "tension", "equilibrium only", "elastic limit"], a: 0, hint: "Squash means compression, stretch means tension."}], at: [25, 5], crew: 'oldsaw', q: 'Why are triangles used so often in bridges and towers?', c: ['A triangle can’t change shape without changing a side length', 'Triangles use the least metal of any shape', 'Triangles look modern', 'Triangles have no forces on them'], a: 0, hint: 'Push the corner of a square frame and of a triangle frame. Which one folds?' },
        { name: 'Stretch Wraith', tier: 2, intro: ["I’m the Stretch Wraith. I pull springs further and further until they give up.", "Know your Hooke’s law or I keep pulling."], more: [{q: "A spring has k = 40 N/m. What force stretches it by 0.05 m?", c: ["2 N", "0.8 N", "800 N", "45 N"], a: 0, hint: "F = k × x."}, {q: "A spring is stretched past its elastic limit. When you remove the force it…", c: ["stays permanently longer", "goes back to its original length", "gets shorter than before", "snaps instantly"], a: 0, hint: "Plastic change is permanent."}], at: [9, 12], crew: 'kenji', q: 'A spring obeys Hooke’s law. If the force doubles, the extension…', c: ['doubles', 'halves', 'stays the same', 'quadruples'], a: 0, hint: 'F = kx. If k stays the same, what happens to x?' }
      ],
      boss: { name: 'The Plastic Colossus', at: [15, 9], crew: 'oldsaw', q: 'A 4 N force stretches a spring by 0.08 m. What is the spring constant?', c: ['50 N/m', '0.32 N/m', '32 N/m', '5 N/m'], a: 0, hint: 'k = F ÷ x. Watch the decimal.', intro: ["I am the Plastic Colossus. I stretched once too far, and now I never spring back.", "Five questions on forces and springs. Get them right and the reef is safe."], more: [{q: "On a force–extension graph, the straight-line part shows that…", c: ["extension is proportional to force", "the spring is broken", "the force is zero", "the spring is in compression"], a: 0, hint: "That’s exactly what Hooke’s law says."}, {q: "Why do earthquake-safe buildings in Yangon use cross-bracing in their frames?", c: ["Triangles keep the frame from changing shape when the ground shakes", "It makes the building heavier", "It stops all forces", "It replaces the foundations"], a: 0, hint: "Think back to the Square Wobbler."}, {q: "A 0.5 kg mass hangs from a spring (g = 10 N/kg). The force on the spring is…", c: ["5 N", "0.5 N", "50 N", "0.05 N"], a: 0, hint: "W = m × g."}, {q: "Steel girders bend a little before they break, rather than shattering. That’s because of their…", c: ["metallic bonding: layers of ions can slide", "ionic bonding", "small covalent molecules", "lack of electrons"], a: 0, hint: "Remember Forge Island."}] }
    }
  ]
};
