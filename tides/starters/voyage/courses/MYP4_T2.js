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
      id: 'L03', lessons: '3', name: 'Rust Harbour', map: 'cove', start: [20, 24],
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
        { id: 'Mg', label: 'Mg', name: 'magnesium sample', at: [4, 17] },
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
        { name: 'Rust Mite', kind: 'mite', drops: 'Fe', at: [27, 14], crew: 'mira', q: 'Going across period 3 from sodium to argon, the number of electron shells…', c: ['stays the same', 'goes up by one each step', 'goes down by one each step', 'doubles'], a: 0, hint: 'Every atom in a period sits in the same row. What does the row number tell you?' },
        { name: 'Scale Crab', kind: 'crab', drops: 'Zn', at: [33, 19], crew: 'mira', q: 'Why does the nuclear charge increase across a period?', c: ['Each element has one more proton than the last', 'The atoms get more shells', 'The shielding gets stronger', 'The atoms lose electrons'], a: 0, hint: 'Nuclear charge is the pull of the protons. What goes up by one each step?' },
        { name: 'Down-Group Ghoul', glass: 2, at: [12, 14], crew: 'pip', q: 'Going down group 1, reactivity…', c: ['increases', 'decreases', 'stays the same', 'goes up, then down'], a: 0, hint: 'Bigger atoms, more shielding. Is the outer electron easier or harder to lose?' }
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
          { name: 'Flaky Rustling', kind: 'mite', at: [7, 12], crew: 'oldsaw', q: 'Why does an iron gate keep rusting deeper and deeper?', c: ['The rust flakes off, so fresh iron keeps meeting air and water', 'Iron is the most reactive metal', 'Rust is a liquid', 'Iron has no oxide'], a: 0, hint: 'Look at the last column of the humid-air table. Does rust protect the iron?' },
          { name: 'Shiny Lie', kind: 'bat', at: [13, 14], crew: 'mira', q: 'Corrosion is…', c: ['a metal slowly reacting with oxygen and water in the air', 'a metal melting in the sun', 'a metal getting heavier for no reason', 'paint peeling off'], a: 0, hint: 'Which two things in Yangon’s air does the reading name?' }
        ]
      },
      boss: { name: 'The Rust Baron', at: [25, 9], inside: true, crew: 'oldsaw', q: 'A galvanized roof gets a deep scratch down to the iron. Why does the iron still not rust straight away?', c: ['Zinc is more reactive, so the zinc corrodes first instead of the iron', 'Zinc is less reactive, so it stops all reactions', 'The scratch fills with paint', 'Iron does not react with water'], a: 0, hint: 'Galvanizing: which metal corrodes first, and why?' }
    },

    {
      // Lesson 4 (unit plan v4): classifying living things. Words from the grade 9 lesson 1–4 vocab list; no domain or cladistics yet (lessons 5–6).
      id: 'L04', lessons: '4', name: 'Key Jungle', theme: 'jungle', map: 'reef', start: [15, 16],
      brief: 'Taxonomy sorts living things into seven levels, from the biggest group to the smallest: kingdom, phylum, class, order, family, genus, species. A species is a group of organisms that can breed and have fertile offspring. Every species has a two-part binomial name, genus then species, like Panthera tigris: the genus starts with a capital, the species with a small letter, and the whole name is in italics (underlined when handwritten). A dichotomous key identifies an unknown organism with a series of two-choice questions.',
      words: ['taxonomy', 'kingdom', 'phylum', 'class', 'order', 'family', 'genus', 'species', 'binomial nomenclature', 'dichotomous key'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 3, pages 65–68',
      reading: { title: 'Naming and sorting living things', minSeconds: 45, paras: [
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
          lines: ['Welcome to Key Jungle. I’m surveying everything that lives here.', 'My field guide got soaked, and now half my animals have no names. I need your help sorting them out.', 'Read the logbook first. Then use the dichotomous key at the clearing to identify the mystery animals.'] },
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
        { id: 'tK', label: 'K', name: 'Kingdom card' },
        { id: 'tP', label: 'P', name: 'Phylum card' },
        { id: 'tC', label: 'C', name: 'Class card' },
        { id: 'tO', label: 'O', name: 'Order card' },
        { id: 'tF', label: 'F', name: 'Family card' },
        { id: 'tG', label: 'G', name: 'Genus card' },
        { id: 'tS', label: 'S', name: 'Species card' }
      ],
      missions: [
        { id: 'ladder', kind: 'assemble', at: [9, 12], station: 'beacon', crew: 'pip',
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
        { id: 'binomial', at: [4, 9], title: 'Logbook stop: write it properly', minSeconds: 30, minChars: 40,
          task: 'The Asian elephant is genus Elephas, species maximus.',
          ask: 'Write the Asian elephant’s binomial name, then give the two rules you followed for writing it.',
          frame: 'The binomial name is ___. Rule 1: ___. Rule 2: ___' },
        { id: 'relate', at: [24, 12], title: 'Logbook stop: how close?', minSeconds: 30, minChars: 40,
          task: 'Use the reading and the tiger table.',
          ask: 'Panthera tigris and Panthera pardus share six of the seven levels. Which one level is different, and why does that make them two separate species?',
          frame: 'They differ only at ___. They are separate species because ___' }
      ],
      fog: [
        { name: 'Rex Ranker', kind: 'raptor', drops: ['tK', 'tC'], at: [8, 6], tier: 1, crew: 'kenji',
          intro: ['RAWR. I’m Rex Ranker. I like things in ORDER.', 'Biggest group at the top, smallest at the bottom. I grabbed two of your ladder cards to keep them tidy.'],
          q: 'Which is the biggest group in the seven-level system?', c: ['Kingdom', 'Species', 'Genus', 'Family'], a: 0, hint: 'King Philip came first.',
          more: [
            { q: 'Which level comes straight before species?', c: ['Genus', 'Family', 'Order', 'Class'], a: 0, hint: '…For Good Soup.' }
          ] },
        { name: 'Phylum Phantom', kind: 'bat', drops: ['tP', 'tO'], at: [21, 9], tier: 1, crew: 'pip',
          intro: ['Whooo… Everyone forgets me. I’m the Phylum Phantom.', 'I live right under the biggest group, and nobody remembers my name.'],
          q: 'Which level comes straight after kingdom?', c: ['Phylum', 'Class', 'Order', 'Genus'], a: 0, hint: 'King PHILIP.',
          more: [
            { q: 'Which level sits between class and family?', c: ['Order', 'Genus', 'Phylum', 'Species'], a: 0, hint: '…Came Over For…' }
          ] },
        { name: 'Species Sprite', kind: 'mite', drops: 'tS', at: [12, 11], tier: 2, crew: 'kenji',
          intro: ['I’m the Species Sprite. Me and my kind can have babies, and our babies can have babies.', 'That’s what makes us one species. Get it right three times and you can have my card.'],
          q: 'A species is a group of organisms that…', c: ['can breed and have fertile offspring', 'live in the same place', 'look exactly alike', 'eat the same food'], a: 0, hint: 'Think about what their offspring can do.',
          more: [
            { q: 'A horse and a donkey can have a baby (a mule), but mules can’t have babies. Are horses and donkeys one species?', c: ['No, because their offspring are not fertile', 'Yes, because they had a baby', 'Yes, because they look alike', 'No, because they live in different places'], a: 0, hint: 'Fertile means the offspring can have offspring too.' },
            { q: 'A tiny chihuahua and a huge Great Dane can breed and have fertile puppies. What does that tell you?', c: ['They are the same species', 'They are different kingdoms', 'They are different species', 'They are different genera but the same family'], a: 0, hint: 'Looks don’t decide it. Breeding does.' }
          ] },
        { name: 'Format Fiend', kind: 'raptor', drops: 'tF', at: [18, 3], tier: 2, crew: 'kenji',
          intro: ['I’m the Format Fiend! I write scientific names however I like.', 'Capitals everywhere! No italics! Who needs rules?'],
          q: 'Which binomial name is written correctly?', c: ['Panthera tigris', 'panthera Tigris', 'Panthera Tigris', 'tigris Panthera'], a: 0, hint: 'Genus first with a capital; species second, all small letters.',
          more: [
            { q: 'You write a scientific name by hand. What do you do to it?', c: ['Underline it', 'Write it all in capitals', 'Put it in brackets', 'Nothing special'], a: 0, hint: 'You can’t write in italics with a pencil.' },
            { q: 'In a printed book, scientific names are written in…', c: ['italics', 'bold capitals', 'a different colour', 'quotation marks'], a: 0, hint: 'Slanted letters.' }
          ] },
        { name: 'Genus Gecko', kind: 'mite', drops: 'tG', at: [26, 10], tier: 2, crew: 'pip',
          intro: ['My cousins and I share a first name. Different second names, though.', 'That first name is our genus. I’m keeping the genus card.'],
          q: 'In a binomial name, the first word is the…', c: ['genus', 'species', 'family', 'kingdom'], a: 0, hint: 'Panthera tigris: which part do the tiger and leopard share?',
          more: [
            { q: 'Elephas maximus is the Asian elephant. Which word is the species name?', c: ['maximus', 'Elephas', 'Asian', 'elephant'], a: 0, hint: 'The second word, small letter.' },
            { q: 'Why do scientists use binomial names instead of common names?', c: ['Everyone in every language uses the same name', 'They are shorter', 'They describe the colour', 'Common names are rude'], a: 0, hint: 'Remember the tiger’s three different names.' }
          ] },
        { name: 'The Key Keeper', kind: 'raptor', at: [13, 14], tier: 3, crew: 'kenji',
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
          lines: ['The salt mine under the village is sealed with crystal locks. Only real ionic compounds fit them.', 'Find the elements around the island and bring them to my forge. It’s in my house, right behind me. Build each compound atom by atom. The charges have to cancel or the forge spits it out.', 'Read the logbook page first. Everything you forge goes in your backpack.'] },
        { crew: 'oldsaw', at: [24, 13], facing: 'up',
          lines: ['Salt on my table, copper in my pans, carbon in my stove. Same atoms, very different bonds, kid.', 'The salt mine goes into that mountain. The gate has a padlock, and your teacher has the code.'] }
      ],
      glass: [[3, 6], [27, 9], [11, 13], [25, 5]],
      potions: [[5, 3], [27, 7]],
      pieces: [
        { id: 'Na', label: 'Na', name: 'sodium', at: [12, 9], metal: true, charge: 1, info: 'group 1 metal: loses 1 electron' },
        { id: 'Mg', label: 'Mg', name: 'magnesium', at: [27, 12], metal: true, charge: 2, info: 'group 2 metal: loses 2 electrons' },
        { id: 'Ca', label: 'Ca', name: 'calcium', at: [13, 13], metal: true, charge: 2, info: 'group 2 metal: loses 2 electrons' },
        { id: 'Cu', label: 'Cu', name: 'copper', at: [4, 9], metal: true, charge: 2, info: 'transition metal: here it loses 2' },
        { id: 'Cl', label: 'Cl', name: 'chlorine', at: [27, 8], metal: false, charge: -1, ide: 'chloride', info: 'group 17: gains 1 electron' },
        { id: 'O', label: 'O', name: 'oxygen', at: [8, 10], metal: false, charge: -2, ide: 'oxide', info: 'group 16: gains 2 electrons' },
        { id: 'C', label: 'C', name: 'carbon', at: [6, 13], metal: false, charge: 0, info: 'group 14: shares electrons' }
      ],
      stops: [
        { id: 'journal-ionic', at: [12, 6], title: 'Logbook stop: dot and cross', minSeconds: 30, minChars: 20,
          task: 'In your process journal, draw a dot-and-cross diagram for sodium chloride: show sodium’s outer electron moving to chlorine, and the charges on the two ions. Then answer below.',
          ask: 'In one sentence: what happens to sodium’s outer electron, and what charges do the two ions end up with?', link: '', linkLabel: 'Open the worksheet' }
      ],
      doors: [
        { id: 'forge-door', at: [9, 5], out: [9, 6], enter: 'forge', look: 'none', name: 'Tavi’s forge' },
        { id: 'salt-gate', at: [22, 12], out: [22, 13], enter: true, name: 'the Salt Mine', code: 'q55rhy',
          prompt: 'The gate across the cave mouth is padlocked. Your teacher will give the class the code when it’s time to go down into the mine.' }
      ],
      fog: [
        { name: 'Swap Sprite', at: [6, 10], crew: 'tavi', q: 'In sodium chloride, what happens to sodium’s outer electron?', c: ['It moves to chlorine', 'It is shared with chlorine', 'Chlorine gives it one more', 'It disappears'], a: 0, hint: 'Which one is a metal with one lonely outer electron?' },
        { name: 'Share Shade', at: [24, 6], crew: 'oldsaw', q: 'A covalent bond forms when two non-metal atoms…', c: ['share a pair of electrons', 'transfer an electron', 'swap protons', 'repel each other'], a: 0, hint: 'Neither wants to give an electron away. What can they do instead?' },
        { name: 'Lattice Lurker', at: [18, 12], crew: 'tavi', q: 'Why does solid salt NOT conduct electricity?', c: ['Its ions are locked in place', 'It has no ions', 'Its electrons are delocalized', 'It is a metal'], a: 0, hint: 'Current needs charged particles that can move. Can they, in a solid?' }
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
          minSeconds: 30, ask: 'In one sentence: what happens to a spring stretched past its elastic limit?', link: '', linkLabel: 'Open the worksheet' }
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
