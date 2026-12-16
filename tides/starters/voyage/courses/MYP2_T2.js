/* Tides of Inquiry voyage · MYP 2 Sciences (grade 7) · Term 2: Reading the Signals (genes, waves and who we are).
   Open it with ?course=MYP2_T2. Same island parts as courses/MYP4_T2.js (the key is at the top of that file).

   The Shrink Lab is shared with MYP 5 (courses/MYP5_T2.js): same maps and places, different words.
   Everything here uses only grade 7 lesson 1–4 vocabulary (school_data/exports/materials/MYP2_T2/vocab):
   no dominant or recessive yet (lesson 5), no spindle fibres or cytokinesis (MYP 2 learned "centrioles pull"). */
window.VOYAGE = {
  id: 'myp2-t2', grade: 2,
  course: 'MYP 2 Sciences',
  world: 'Reading the Signals · Genes and who we are',
  hearts: 3,
  playtest: true,
  stopSeconds: 30,
  feedback: [
    { id: 'fun', q: 'How fun was this, from 1 (boring) to 5 (loved it)?', scale: 5 },
    { id: 'best', q: 'What was the best part?' },
    { id: 'worst', q: 'What was the most boring or annoying part?' },
    { id: 'add', q: 'If you could add one thing to the game, what would it be?' }
  ],

  islands: [
    {
      id: 'L04', lessons: '4', uses: { 3: 'review', 4: 'learning' }, name: 'the Shrink Lab', theme: 'cell', map: 'harbour', start: [15, 17],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Mitosis", "q": "What happens in prophase?", "c": ["The chromosomes get short and thick", "The cell splits in two", "The DNA is copied", "Chromatids line up in the middle"], "a": 0, "hint": "P: they become easier to see."},
        {"topic": "Mitosis", "q": "Why does a cut on your knee heal?", "c": ["Mitosis makes new cells the same as the old ones", "Meiosis makes new gametes", "Cells stop dividing", "Blood turns into skin"], "a": 0, "hint": "Repair needs copies."},
        {"topic": "Meiosis", "q": "How many chromosomes does a human gamete have?", "c": ["23", "46", "92", "12"], "a": 0, "hint": "Half of 46."},
        {"topic": "Genetics words", "q": "Which pair of alleles is homozygous?", "c": ["bb", "Bb", "bB", "B"], "a": 0, "hint": "Two of the SAME allele."},
        {"topic": "Punnett squares", "q": "BB × bb: how many of the 4 Punnett boxes are Bb?", "c": ["4 of 4", "2 of 4", "1 of 4", "0 of 4"], "a": 0, "hint": "Every box gets B from one side and b from the other."},
        {"topic": "Genetics words", "q": "How many daughter cells does one mitosis make?", "c": ["Two", "Four", "One", "Eight"], "a": 0, "hint": "One cell becomes a pair of copies."}
      ],
      brief: 'Mitosis makes two daughter cells with the same chromosomes as the parent cell: for growth and repair. Meiosis makes gametes (sperm and egg) with half the chromosomes, and every gamete is different. A Punnett square uses the gametes of two parents to predict the alleles their offspring could have.',
      words: ['mitosis', 'sister chromatid', 'centromere', 'meiosis', 'gamete', 'homozygous', 'heterozygous', 'genetic variation', 'Punnett square'],
      pages: 'Sciences textbook, chapter 3, pages 80–87',
      reading: { title: 'Two ways a cell divides', minSeconds: 45, paras: [
        'You began as ONE cell. Now you have about 30 trillion. They came from cell division.',
        'Mitosis first. In interphase the cell copies its DNA, so each chromosome becomes two sister chromatids joined at the centromere. Then come four phases: prophase (the chromosomes get short and thick), metaphase (they line up across the middle), anaphase (centrioles pull the sister chromatids to opposite ends) and telophase (two nuclei form and the cell pinches in two).',
        'The result of mitosis: two daughter cells with the SAME chromosomes as the parent cell. That is how you grow and how a cut heals.',
        'Meiosis is different. It makes gametes: sperm and egg cells. Each gamete gets only HALF the chromosomes, one from each pair. One cell going through meiosis makes four gametes. A human body cell has 46 chromosomes; a gamete has 23. When a sperm and an egg join, the new cell has 46 again.',
        'Every gamete is different, because each one gets a different mix of the chromosomes. That is genetic variation, and it is why brothers and sisters are not identical.',
        'Each gene comes in versions called alleles, like B and b. Two of the same (BB or bb) is homozygous. Two different (Bb) is heterozygous. A Punnett square puts one parent’s gametes across the top and the other parent’s down the side, then fills in the boxes to show which alleles the offspring could have.'
      ], source: 'Lessons 3 and 4 · Sciences textbook, chapter 3' },
      palQ: { q: 'Fizz is made of cells too. Which kind of cell division makes Fizz’s body grow bigger?', c: ['Mitosis', 'Meiosis', 'Neither', 'Both, equally'], a: 0, hint: 'Growth needs new cells that are the same as the old ones.' },
      people: [
        { crew: 'kenji', at: [15, 14], facing: 'down', briefing: true,
          lines: ['Welcome to the Shrink Lab. I’m the lab tech.', 'Something is wrong inside our sample cell: the phase monsters have escaped from their phases and are wandering about.', 'Read the logbook first. Then go into the lab, step onto the microscope stage, and shrink down to cell size.', 'Part 1 is a mitosis review from lesson 3. Once the phase cards are sorted, come back out: the meiosis monsters will be waiting in the pea garden. That part is today’s lesson.'] },
        { crew: 'pip', at: [6, 9], facing: 'right',
          lines: ['I went in yesterday. The monsters in there are HUGE when you’re that small.', 'Each one drops a phase card when you beat it. Put the cards in order at the sorting door.', 'The garden out the back is for the meiosis bit. Gametes and Punnett squares.'] }
      ],
      pal: [8, 11],
      // swim-only places (Dillon, 9 Dec 2026): an islet off the south-east shore and a whirlpool down to the grotto.
      // Tidepup (✊ on the west beach) is the water crewmate that carries you there. Everything out there is a bonus.
      size: [30, 24],
      stamp: [{ at: [20, 18], rows: [
        '  ----  ',
        ' -....- ',
        '-..,,..-',
        '-.,,F,.-',
        ' -....- ',
        '  ----  '] }],
      challenges: [{ sp: 'tidepup', kind: 'tidepup', name: 'Tidepup', at: [6, 15], crew: 'pip', topic: 'Cell division (review)',
        intro: ['✊ Splash! I’m Tidepup. I grew from one tiny cell, just like you.', 'Beat me and I’ll carry you across the sea. There’s an islet out there, and a whirlpool that goes all the way down.'],
        joinLine: 'Hop on! Walk into the water and I’ll swim you anywhere.',
        q: 'A pup grows bigger. Which kind of cell division makes its new body cells?', c: ['Mitosis', 'Meiosis', 'Fertilisation', 'A Punnett square'], a: 0, hint: 'New cells, the SAME as the old ones.',
        more: [{ q: 'After mitosis, how do the two daughter cells compare with the parent cell?', c: ['Same chromosomes as the parent', 'Half the chromosomes', 'Double the chromosomes', 'Totally different chromosomes'], a: 0, hint: 'Mitosis copies.' },
               { q: 'Two sister chromatids are joined at the…', c: ['centromere', 'gamete', 'nucleus wall', 'allele'], a: 0, hint: 'The pinched middle of the X.' },
               { q: 'What happens in interphase, before mitosis starts?', c: ['The cell copies its DNA', 'The cell splits in two', 'Gametes form', 'The chromatids pull apart'], a: 0, hint: 'Copy first, divide later.' }] }],
      props: [{ kind: 'microscope', at: [12, 4] }, { kind: 'bush', at: [26, 9] }, { kind: 'peas', at: [20, 9] }, { kind: 'peas', at: [21, 9] }, { kind: 'peas', at: [22, 9] }, { kind: 'peas', at: [19, 13] }, { kind: 'peas', at: [20, 13] }, { kind: 'peas', at: [22, 13] }, { kind: 'peas', at: [23, 13] }],
      things: [
        { id: 'gardensign', at: [19, 11], look: 'board', name: 'Garden sign', lines: ['PEA GARDEN. Purple-flower and white-flower plants.', 'Gene for flower colour: allele B or allele b.'] }
      ],
      glass: [[4, 8], [27, 11], [11, 14], [22, 14], [16, 3], [22, 20], [25, 21]],
      potions: [[7, 13], [24, 19]],
      missions: [
        { id: 'gametes', kind: 'punnett', gametes: true, at: [21, 12], station: 'beacon', crew: 'kenji', requires: 'Mitosis flowchart', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'],
          title: 'Fill the gamete baskets', p1: 'Bb', p2: 'bb',
          prompt: 'Meiosis splits each pair, so every gamete gets just ONE allele of this gene. Fill in the two gametes each parent plant can make.',
          hint: 'Parent 1 is Bb. Split the pair: one gamete gets B, the other gets b.',
          then: { q: 'Parent 2 is bb. Which word describes it?', c: ['homozygous', 'heterozygous', 'a gamete', 'a phenotype'], a: 0, hint: 'Two of the SAME allele.' },
          makes: 'Gamete baskets' },
        { id: 'square', kind: 'punnett', at: [23, 10], station: 'forge', crew: 'kenji', requires: 'Mitosis flowchart', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'],
          title: 'Your first Punnett square', p1: 'Bb', p2: 'Bb', given: [0, 3],
          prompt: 'Two Bb pea plants. Their gametes are across the top and down the side. Two boxes are done for you; fill in the other two.',
          hint: 'Each box gets the allele above it AND the allele beside it. B with b is written Bb.',
          then: { q: 'How many of the 4 boxes are heterozygous (Bb)?', c: ['2 of 4', '1 of 4', '3 of 4', '4 of 4'], a: 0, hint: 'Count the boxes with one B and one b.' },
          makes: 'Punnett square' },
        { id: 'seeds', kind: 'vocab', at: [26, 11], station: 'beacon', crew: 'kenji', requires: 'Mitosis flowchart', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'], topic: 'Genetics words',
          title: 'Label the seed packets', prompt: 'The gardener’s seed packets lost their labels. Tap a word, then the meaning that matches it.',
          pairs: [['allele', 'One version of a gene, like B or b'], ['homozygous', 'Two of the SAME allele, like BB or bb'], ['heterozygous', 'Two DIFFERENT alleles, like Bb'],
                  ['gamete', 'A sex cell (sperm or egg) with half the chromosomes'], ['meiosis', 'Cell division that makes four different gametes'],
                  ['Punnett square', 'A grid that predicts which alleles the offspring could have'], ['genetic variation', 'The differences between living things of the same kind']],
          hint: 'Look for the clue words: SAME, DIFFERENT, half, four, predicts.',
          makes: 'Seed packets' },
        { id: 'breeder', kind: 'punnett', at: [18, 12], station: 'forge', crew: 'kenji', requires: 'Mitosis flowchart', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'], topic: 'Punnett squares',
          title: 'Pea breeder’s challenge', hint: 'Each box gets the allele above it AND the allele beside it.',
          crosses: [{ p1: 'BB', p2: 'bb' }, { p1: 'Bb', p2: 'bb' }, { p1: 'Bb', p2: 'Bb' }, { p1: 'bb', p2: 'Bb' }],
          makes: 'Breeder’s badge' }
      ],
      challenge: { sp: 'peapod', kind: 'peapod', name: 'Podling', at: [25, 13], crew: 'kenji', requires: 'Mitosis flowchart', topic: 'Genetics words',
        intro: ['✊ I’m Podling. Every pea in my pod is a little different, and I know exactly why.', 'Beat me in a battle and I’ll join your crew. Ready?'],
        joinLine: 'Every pea is different, and so is every crewmate. Let’s go!',
        q: 'A pea plant has the alleles bb. It is…', c: ['homozygous', 'heterozygous', 'a gamete', 'a Punnett square'], a: 0, hint: 'Two of the SAME allele.',
        more: [{ q: 'Which pair of alleles is heterozygous?', c: ['Bb', 'BB', 'bb', 'B'], a: 0, hint: 'Two DIFFERENT alleles.' },
               { q: 'How many alleles of this gene does one gamete carry?', c: ['One', 'Two', 'Four', 'None'], a: 0, hint: 'Meiosis splits each pair.' },
               { q: 'Bb × bb: how many of the 4 Punnett boxes are bb?', c: ['2 of 4', '1 of 4', '3 of 4', '0 of 4'], a: 0, hint: 'Draw it: B and b across, b and b down.' },
               { q: 'Why are the peas in one pod not all the same?', c: ['Each came from a different gamete, with a different mix of alleles', 'They grew at different speeds', 'Mitosis made them different', 'Some peas have no DNA'], a: 0, hint: 'Genetic variation: every gamete is different.' }] },
      stops: [
        { id: 'compare', requires: 'Mitosis flowchart', at: [19, 9], title: 'Logbook stop: mitosis or meiosis?', minSeconds: 30, minChars: 40,
          task: 'Think first, then write. Use the sentence frame if it helps.',
          ask: 'Compare mitosis and meiosis. How many cells does each make, and how do they compare with the parent cell?',
          frame: 'Mitosis produces ___ cells, but meiosis produces ___ cells.' }
      ],
      fog: [
        { name: 'Gamete Gnat', requires: 'Mitosis flowchart', kind: 'chromo', at: [5, 12], crew: 'pip', tier: 2, intro: ["I’m the Gamete Gnat. A gamete! Half the chromosomes, twice the attitude.", "Meiosis made me. I’m not like the other cells around here."], more: [{q:  "Which cells are gametes?", c:  ["Sperm and egg cells", "Skin and muscle cells", "Blood cells", "All body cells"], a:  0, hint:  "The cells that join to make a baby."}, {q:  "A sperm (23 chromosomes) joins an egg (23 chromosomes). How many does the new cell have?", c:  ["46", "23", "92", "69"], a:  0, hint:  "Add them up."}], q: 'A human body cell has 46 chromosomes. How many does a human gamete have?', c: ['23', '46', '92', '12'], a: 0, hint: 'Meiosis gives each gamete half.' },
        { name: 'Zygo the Two-Faced', requires: 'Mitosis flowchart', kind: 'chromo', at: [13, 12], crew: 'kenji', tier: 3, intro: ["I’m Zygo. One face is B, the other face is b. Some days I’m BB, some days bb.", "I’m the toughest monster on this island. Show me you know your alleles."], q: 'A pea plant has the alleles Bb. It is…', c: ['heterozygous', 'homozygous', 'a gamete', 'a chromosome'], a: 0, hint: 'Two DIFFERENT alleles.', more: [{q:  "Which of these is homozygous?", c:  ["BB", "Bb", "bB", "B"], a:  0, hint:  "Two of the SAME allele."}, {q:  "What does a Punnett square show?", c:  ["Which alleles the offspring could have", "How fast a cell divides", "How many chromosomes a cell has", "The phases of mitosis"], a:  0, hint:  "It predicts the offspring."}, {q:  "In a Punnett square, where do the parents’ gametes go?", c:  ["One parent across the top, the other down the side", "Both in the middle boxes", "Both across the top", "Nowhere: you only write the offspring"], a:  0, hint:  "Rows and columns."}] },
        { name: 'Sibling Sprite', requires: 'Mitosis flowchart', kind: 'cellblob', at: [25, 8], crew: 'kenji', tier: 2, intro: ["I’m the Sibling Sprite. My brother and I have the same parents.", "So why does he look nothing like me? Help me work it out."], more: [{q:  "Every gamete from the same parent is a little different. This is called…", c:  ["genetic variation", "mitosis", "a Punnett square", "interphase"], a:  0, hint:  "It makes brothers and sisters different."}, {q:  "How many alleles of each gene does a gamete carry?", c:  ["One", "Two", "Four", "None"], a:  0, hint:  "Meiosis splits each pair."}], q: 'Why are brothers and sisters not identical?', c: ['Each one came from different gametes with a different mix of chromosomes', 'They have different numbers of chromosomes', 'Mitosis made them', 'Only one of them has DNA'], a: 0, hint: 'Every gamete is different. Why?' }
      ],
      doors: [
        { id: 'whirl', at: [17, 21], out: [17, 20], enter: 'grotto', look: 'whirlpool', swim: true, name: 'the whirlpool', crew: 'pip' },
        { id: 'lab-door', at: [9, 5], out: [9, 6], enter: 'lab', look: 'none', name: 'the Shrink Lab', after: true, crew: 'kenji', locked: 'Lab rules: clear the monsters out here first.' }
      ],
      rooms: {
        grotto: {
          name: 'the underwater grotto', map: 'grotto', theme: 'reef', start: [10, 11],
          enterLine: 'Bubbles everywhere! We’re on the sea floor. Two cell monsters live down here: beat them for bonus sea glass.', enterCrew: 'pip',
          glass: [[3, 3], [18, 2], [4, 10], [17, 9]],
          things: [{ id: 'clam', at: [11, 2], look: 'goldchest', name: 'Giant clam', chest: true, glass: 4, lines: ['A giant clam, slowly opening…'], opened: ['Four pieces of sea glass inside!'] }],
          fog: [
            { name: 'Mitosis Mussel', bonus: true, kind: 'crab', at: [6, 5], crew: 'pip', tier: 2, intro: ['I split, and split, and split again. Every copy of me is the same.', 'Know how? Prove it.'],
              q: 'Put the phases of mitosis in order. Which comes FIRST?', c: ['Prophase', 'Metaphase', 'Anaphase', 'Telophase'], a: 0, hint: 'P comes first: the chromosomes get short and thick.',
              more: [{ q: 'In which phase do the chromosomes line up across the middle?', c: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase'], a: 0, hint: 'M for middle.' },
                     { q: 'In which phase are the sister chromatids pulled apart?', c: ['Anaphase', 'Metaphase', 'Prophase', 'Interphase'], a: 0, hint: 'A for apart.' }] },
            { name: 'Gamete Jelly', bonus: true, kind: 'jelly', at: [15, 7], crew: 'pip', tier: 2, intro: ['I drift about with only half the chromosomes.', 'Half a set, all attitude.'],
              q: 'A human body cell has 46 chromosomes. How many does a gamete have?', c: ['23', '46', '92', '12'], a: 0, hint: 'Meiosis halves the number.',
              more: [{ q: 'One cell goes through meiosis. How many gametes does it make?', c: ['Four', 'Two', 'One', 'Eight'], a: 0, hint: 'Two divisions in a row.' },
                     { q: 'A sperm and an egg join. How many chromosomes does the new human cell have?', c: ['46', '23', '92', '12'], a: 0, hint: '23 from each parent.' }] }
          ],
          doors: [{ id: 'grotto-up', at: [10, 12], exit: true, look: 'whirlpool', name: 'the whirlpool back up' }]
        },
        lab: {
          name: 'the Shrink Lab', map: 'room', start: [6, 8],
          enterLine: 'That’s the shrink microscope. Stand in front of the stage and step on. You’ll come out cell-sized.', enterCrew: 'mira',
          props: [{ kind: 'microscope', at: [6, 1] }, { kind: 'shelf', at: [1, 1] }, { kind: 'table', at: [10, 1] }, { kind: 'plant', at: [12, 4] }, { kind: 'table', at: [1, 5] }],
          people: [
            { crew: 'mira', at: [9, 5], facing: 'left',
              lines: ['I study onion root tips. Only the very tip grows, because that’s where lots of cells are dividing.', 'Inside the cell, remember: the chromosomes have already been copied in interphase. Two sister chromatids each, joined at the centromere.'] }
          ],
          glass: [[2, 8], [12, 8]],
          stops: [
            { id: 'where', at: [11, 6], title: 'Logbook stop: mitosis in you', minSeconds: 30, minChars: 30,
              task: 'One place in your body where mitosis is happening right now.',
              ask: 'Name one place in your body where mitosis happens, and say why the new cells are needed there.',
              frame: 'Mitosis happens in my ___ because ___' }
          ],
          doors: [
            { id: 'lab-exit', at: [6, 9], exit: true, look: 'doorway' },
            { id: 'shrink', at: [6, 3], out: [6, 4], enter: true, look: 'none', name: 'the microscope stage', after: true, crew: 'mira', locked: 'The shrink beam only works once the lab work is done.' }
          ]
        }
      },
      inside: {
        name: 'the inside of a cell', map: 'cell', start: [2, 18], shuffleFog: true,   // the phase monsters swap places each visit, so the cards don't turn up in order (Dillon, 16 Dec 2026)
        props: [{ kind: 'nucleus', at: [10, 6] }],
        enterLine: 'Whoa. We’re inside the cell. That big round thing in the middle is the nucleus. Watch out for the phase monsters!', enterCrew: 'pip',
        glass: [[8, 2], [27, 10], [2, 8], [20, 17]],
        potions: [[27, 2]],
        pieces: [
          { id: 'I', label: 'I', name: 'interphase card' },
          { id: 'P', label: 'P', name: 'prophase card' },
          { id: 'M', label: 'M', name: 'metaphase card' },
          { id: 'A', label: 'A', name: 'anaphase card' },
          { id: 'T', label: 'T', name: 'telophase card' }
        ],
        missions: [
          { id: 'order', kind: 'assemble', at: [5, 17], station: 'beacon', crew: 'pip',
            title: 'The sorting door', prompt: 'Put the phase cards in order, from the first thing that happens to the last.',
            need: ['I', 'P', 'M', 'A', 'T'], ordered: true, orderHint: 'First on the left. The cell copies its DNA before anything else.',
            hint: 'Copy, get short and thick, line up, pull apart, two nuclei. Press R to reopen the reading.',
            then: { q: 'After mitosis, how do the two daughter cells compare with the parent cell?', c: ['Each has the same chromosomes as the parent', 'Each has half the chromosomes of the parent', 'Each has double the chromosomes', 'Each has a new mix of chromosomes'], a: 0, hint: 'Mitosis is for growth and repair. The new cells must do the same job.' },
            makes: 'Mitosis flowchart' }
        ],
        doors: [{ id: 'unshrink', at: [2, 19], out: [2, 18], enter: 'lab', look: 'ladder', name: 'the way back up the microscope' }],
        fog: [
          { name: 'Inny the Interphase', kind: 'chromo', drops: 'I', at: [4, 12], crew: 'mira', tier: 1, intro: ["I’m Inny, the Interphase. Everyone thinks I’m resting.", "I’m NOT. I’ve been copying every chromosome in this nucleus all day!"], more: [{q:  "Why does a cell copy its DNA before it divides?", c:  ["So each new cell gets a full set of chromosomes", "So the cell can grow a tail", "So the DNA can leave the cell", "So it can make gametes"], a:  0, hint:  "Two new cells need two full sets."}], q: 'What happens to the DNA in interphase?', c: ['It is copied', 'It is split into gametes', 'It leaves the cell', 'It is destroyed'], a: 0, hint: 'Before a cell can split in two, it needs two of everything.' },
          { name: 'Pro the Prophase', kind: 'chromo', drops: 'P', at: [5, 4], crew: 'mira', tier: 1, intro: ["I’m Pro, the Prophase. Look at me: short and thick at last!", "Two copies of me, joined in the middle. That’s the first phase of mitosis."], more: [{q:  "What happens to the chromosomes in prophase?", c:  ["They get short and thick", "They line up across the middle", "They are pulled apart", "Two nuclei form around them"], a:  0, hint:  "Pro is the first phase. They get ready."}], q: 'The two identical copies of a copied chromosome are called…', c: ['sister chromatids', 'gametes', 'alleles', 'daughter cells'], a: 0, hint: 'Sisters: identical, and joined at the centromere.' },
          { name: 'Meta the Metaphase', kind: 'chromo', drops: 'M', at: [16, 4], crew: 'pip', tier: 1, intro: ["Meta here, the Metaphase. Line UP! Across the middle! Everybody!", "I keep the chromosomes in a neat line, ready to be pulled apart."], more: [{q:  "Which phase comes straight after metaphase?", c:  ["Anaphase", "Prophase", "Telophase", "Interphase"], a:  0, hint:  "P, M, A, T."}], q: 'In which phase do the chromosomes line up across the middle of the cell?', c: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase'], a: 0, hint: 'M for middle.' },
          { name: 'Ana the Anaphase', kind: 'chromo', drops: 'A', at: [25, 8], crew: 'pip', tier: 1, intro: ["I’m Ana, the Anaphase.", "They pulled me away from my sister chromatid. We were exactly the same, and now she’s at the other end of the cell.", "I miss her."], more: [{q:  "After anaphase, what does each end of the cell have?", c:  ["The same set of chromosomes as the other end", "Half as many chromosomes as the other end", "No chromosomes", "All the chromosomes"], a:  0, hint:  "Sister chromatids are identical."}], q: 'In anaphase, what pulls the sister chromatids to opposite ends of the cell?', c: ['The centrioles at each end', 'The nucleus', 'The gametes', 'Nothing: they float apart'], a: 0, hint: 'Something sits at each end of the cell and pulls.' },
          { name: 'Telo the Telophase', kind: 'chromo', drops: 'T', at: [24, 13], crew: 'mira', tier: 1, intro: ["I’m Telo, the Telophase. Two new nuclei. Two new homes.", "Then this whole cell pinches in two. Somebody has to do it."], more: [{q:  "Which two jobs does mitosis do in your body?", c:  ["Growth and repair", "Making sperm and eggs", "Digesting food", "Carrying oxygen"], a:  0, hint:  "How does a cut heal?"}], q: 'What forms in telophase?', c: ['Two nuclei, then two daughter cells', 'Four gametes', 'One giant nucleus', 'A new chromosome'], a: 0, hint: 'The cell is almost finished: one becomes two.' }
        ]
      },
      boss: { name: 'The Half-Set Hydra', at: [15, 11], crew: 'kenji', q: 'Which kind of cell division makes gametes, each with half the chromosomes and each one different?', c: ['Meiosis', 'Mitosis', 'Interphase', 'Binary fission'], a: 0, hint: 'Mitosis copies. The other one halves and mixes.', intro: ["I am the Half-Set Hydra. Cut one head and I split into half-sets!", "Every gamete in this garden answers to me. Prove you know the difference between the two divisions."], more: [{q:  "One cell goes through meiosis. How many gametes does it make, and are they the same?", c:  ["Four, and all different", "Two, and identical", "Four, and identical", "One, the same as the parent"], a:  0, hint:  "Meiosis halves and mixes."}, {q:  "Two Bb parents. In a Punnett square, how many of the 4 boxes are bb?", c:  ["1 of 4", "2 of 4", "3 of 4", "0 of 4"], a:  0, hint:  "Only one box gets b from both parents."}, {q:  "Why does a gamete have only half the chromosomes?", c:  ["So the cell made when sperm and egg join has the full number again", "So it can swim faster", "Because it lost the other half", "So it can do mitosis"], a:  0, hint:  "23 + 23 = ?"}, {q:  "Which kind of cell division heals a cut on your knee?", c:  ["Mitosis", "Meiosis", "Fertilisation", "A Punnett square"], a:  0, hint:  "New cells, same as the old ones."}] }
    },
    {
      // Pea Garden mini island (Dillon, 10 Dec 2026): the genetics crosses on their own, open from the start,
      // so a class can jump straight in for review. Played in lesson 5 as a review of lesson 4 (Dillon, 11 Dec 2026).
      id: 'G04', lessons: '5', uses: { 5: 'review' }, open: true, mini: true, name: 'the Pea Garden', map: 'garden', start: [15, 16],
      quiz: [
        {"topic": "Genetics words", "q": "B and b are two versions of the same gene. They are called…", "c": ["alleles", "gametes", "chromatids", "centromeres"], "a": 0, "hint": "Versions of a gene."},
        {"topic": "Genetics words", "q": "Which plant is heterozygous?", "c": ["Bb", "BB", "bb", "None of them"], "a": 0, "hint": "Hetero = different."},
        {"topic": "Meiosis", "q": "A Bb plant makes gametes. Which gametes can it make?", "c": ["B and b", "Only Bb", "Only B", "BB and bb"], "a": 0, "hint": "Meiosis splits the pair."},
        {"topic": "Punnett squares", "q": "bb × bb: how many of the 4 boxes are bb?", "c": ["4 of 4", "2 of 4", "1 of 4", "0 of 4"], "a": 0, "hint": "Both parents can only give b."},
        {"topic": "Punnett squares", "q": "In a Punnett square, what goes across the top?", "c": ["One parent’s gametes", "The offspring", "Both parents’ full alleles", "The chromosome number"], "a": 0, "hint": "Gametes on the outside, offspring inside."},
        {"topic": "Meiosis", "q": "Why are two pea seeds from the same parents often different?", "c": ["Each came from different gametes with a different mix of alleles", "One seed got more water", "Mitosis changed one of them", "Seeds copy the soil"], "a": 0, "hint": "Every gamete is different."}
      ],
      brief: 'A gene comes in versions called alleles, like B and b. Two of the same (BB or bb) is homozygous; two different (Bb) is heterozygous. Meiosis splits each pair, so a gamete carries just ONE allele. A Punnett square puts one parent’s gametes across the top and the other parent’s down the side, then fills in the boxes to show the offspring that could happen.',
      words: ['allele', 'homozygous', 'heterozygous', 'gamete', 'meiosis', 'Punnett square', 'genetic variation'],
      pages: 'Sciences textbook, chapter 3, pages 84–87',
      reading: { title: 'Peas, alleles and Punnett squares', minSeconds: 40, paras: [
        'This garden grows peas with purple flowers and peas with white flowers. The colour comes from one gene, and the gene has two versions: allele B and allele b.',
        'Every pea plant has TWO alleles for this gene, one from each parent. Two of the same (BB or bb) is homozygous. Two different (Bb) is heterozygous.',
        'When a plant makes gametes (pollen and egg cells), meiosis splits each pair. So every gamete carries only ONE allele: a Bb plant makes some B gametes and some b gametes.',
        'A Punnett square shows what the offspring could be. Write one parent’s gametes across the top and the other parent’s down the side. Each box gets the allele above it AND the allele beside it.',
        'Two parents make many different gametes, so their seeds are not all the same. That is genetic variation.'
      ], source: 'Lesson 4 review · Sciences textbook, chapter 3' },
      palQ: { q: 'Fizz has two alleles for every gene. Where did each one come from?', c: ['One from each parent', 'Both from one parent', 'Fizz made them', 'From the soil'], a: 0, hint: 'A gamete from each parent.' },
      people: [
        { crew: 'kenji', at: [17, 14], facing: 'left', briefing: true,
          lines: ['Welcome to the Pea Garden! I’m the gardener today.', 'This little island is all about crosses: alleles, gametes and Punnett squares.', 'Stuck on a cross? The chalkboard right by the dock shows a worked example, step by step.', 'Read the logbook first, then fill the gamete baskets and build the Punnett squares at the stations.', 'Garden monsters have moved into the beds. Beat them, and the Pea Pest will come out last.'] },
        { crew: 'pip', at: [4, 7], facing: 'right',
          lines: ['Tip: in a Punnett square, every box gets one letter from above and one from the side.', 'Write the capital letter first: Bb, not bB.'] }
      ],
      pal: [14, 13],  // one tile east of the chalkboard: at [13, 13] Fizz sat on the board and couldn't be talked to (Dillon, 16 Dec 2026)
      props: [{ kind: 'peas', at: [4, 9] }, { kind: 'peas', at: [5, 9] }, { kind: 'peas', at: [6, 9] }, { kind: 'peas', at: [7, 9] }, { kind: 'peas', at: [8, 9] },
              { kind: 'peas', at: [6, 11] }, { kind: 'peas', at: [7, 11] }, { kind: 'peas', at: [8, 11] }, { kind: 'peas', at: [9, 11] },
              { kind: 'peas', at: [17, 10] }, { kind: 'peas', at: [18, 10] }, { kind: 'peas', at: [19, 10] }, { kind: 'peas', at: [20, 10] },
              { kind: 'peas', at: [16, 12] }, { kind: 'peas', at: [17, 12] }, { kind: 'peas', at: [18, 12] }, { kind: 'bush', at: [24, 7] }, { kind: 'bush', at: [3, 11] }],
      things: [
        { id: 'gardensign', at: [14, 7], look: 'board', name: 'Garden sign', lines: ['PEA GARDEN. Purple-flower and white-flower plants.', 'Gene for flower colour: allele B or allele b.'] },
        { id: 'chalk', at: [13, 13], look: 'board', name: 'Gardener’s chalkboard: a worked example', lines: [
          'WORKED EXAMPLE. Cross a BB plant with a bb plant.',
          'Step 1. Split each pair (meiosis). BB gives gametes B and B. bb gives gametes b and b.',
          'Step 2. Draw a square with 4 boxes. Write B, B across the top and b, b down the side.',
          'Step 3. Fill each box: the letter above it + the letter beside it. Capital first.',
          'Step 4. Read it. All 4 boxes are Bb, so every offspring is heterozygous (two different alleles).',
          'Now try it yourself: gamete baskets first, then the Punnett square, then the breeder’s challenge.'] },
        { id: 'mendel', at: [16, 7], look: 'mendel', name: 'Statue of Gregor Mendel', lines: ['A statue of Gregor Mendel (1822–1884). He was a friar and a scientist at St Thomas’s Abbey in Brno, in what is now the Czech Republic.', 'Between 1856 and 1863 he grew thousands of pea plants, crossed them, and counted what their offspring looked like.', 'He worked out that each plant gets one version of a gene from each parent. Today we call those versions alleles.', 'He published it in 1866 and almost nobody noticed. People only understood how important it was in 1900, after he had died.'] },
        { id: 'hive', at: [6, 4], look: 'hive', name: 'Mendel’s beehive', lines: ['Mendel kept bees as well as peas, and he tried breeding them too.', 'It didn’t work. A queen bee mates in mid-air, far from the hive, so he couldn’t choose the parents. Peas were much easier.'] },
        { id: 'notebook', at: [23, 12], look: 'note', name: 'A soggy notebook', lines: ['Pea seeds can be round or wrinkled. In one experiment Mendel counted 5,474 round seeds and 1,850 wrinkled ones.', 'That’s about 3 round for every 1 wrinkled. Why 3 to 1? Keep the Punnett squares in mind.'] },
        { id: 'seedtin', at: [3, 10], look: 'goldchest', name: 'Old seed tin', chest: true, glass: 4, lines: ['An old seed tin, half buried under the bush…'], opened: ['Four pieces of sea glass, and one very old, very wrinkled pea.'] }
      ],
      pieces: [{ id: 'coffee', label: '☕', name: 'Ariel’s cup of coffee', tool: true }],
      glass: [[3, 8], [24, 5], [9, 13], [21, 13], [17, 2]],
      potions: [[7, 6], [24, 10]],
      missions: [
        { id: 'gametes', kind: 'punnett', gametes: true, at: [6, 10], station: 'beacon', crew: 'kenji',
          title: 'Fill the gamete baskets', p1: 'BB', p2: 'Bb',
          prompt: 'Meiosis splits each pair, so every gamete gets just ONE allele of this gene. Fill in the two gametes each parent plant can make.',
          hint: 'Split each pair. BB can only give B. Bb gives B or b.',
          then: { q: 'Which parent plant is homozygous?', c: ['BB', 'Bb', 'Both', 'Neither'], a: 0, hint: 'Two of the SAME allele.' },
          makes: 'Gamete baskets' },
        { id: 'square', kind: 'punnett', at: [19, 11], station: 'forge', crew: 'kenji', requires: 'Gamete baskets', locked: ['Fill the gamete baskets first (the station by the west beds). You need the gametes to build a Punnett square.'],
          title: 'Build a Punnett square', p1: 'Bb', p2: 'bb', given: [0],
          prompt: 'A Bb plant crossed with a bb plant. Their gametes are across the top and down the side. One box is done; fill in the rest.',
          hint: 'Each box gets the allele above it AND the allele beside it.',
          then: { q: 'How many of the 4 boxes are homozygous (bb)?', c: ['2 of 4', '1 of 4', '3 of 4', '4 of 4'], a: 0, hint: 'Count the boxes with two small b’s.' },
          makes: 'Punnett square' },
        { id: 'seeds', kind: 'vocab', at: [12, 5], station: 'beacon', crew: 'kenji', topic: 'Genetics words',
          title: 'Label the seed packets', prompt: 'The gardener’s seed packets lost their labels. Tap a word, then the meaning that matches it.',
          pairs: [['allele', 'One version of a gene, like B or b'], ['homozygous', 'Two of the SAME allele, like BB or bb'], ['heterozygous', 'Two DIFFERENT alleles, like Bb'],
                  ['gamete', 'A sex cell with only one allele of each gene'], ['meiosis', 'Cell division that makes four different gametes'],
                  ['Punnett square', 'A grid that predicts which alleles the offspring could have'], ['genetic variation', 'The differences between living things of the same kind']],
          hint: 'Look for the clue words: SAME, DIFFERENT, one allele, four, predicts.',
          makes: 'Seed packets' },
        { id: 'breeder', kind: 'punnett', at: [20, 6], station: 'forge', crew: 'kenji', requires: 'Punnett square', locked: ['Build one Punnett square at the east beds first. Then come back for the challenge.'], topic: 'Punnett squares',
          title: 'Pea breeder’s challenge', hint: 'Each box gets the allele above it AND the allele beside it.',
          crosses: [{ p1: 'Bb', p2: 'Bb' }, { p1: 'BB', p2: 'Bb' }, { p1: 'bb', p2: 'BB' }, { p1: 'Bb', p2: 'bb' }],
          makes: 'Breeder’s badge' }
      ],
      challenge: { sp: 'peapod', kind: 'peapod', name: 'Podling', at: [23, 9], crew: 'kenji', topic: 'Genetics words',
        intro: ['✊ I’m Podling. This is MY garden, and every pea in my pod is a little different.', 'Beat me in a battle and I’ll join your crew. Ready?'],
        joinLine: 'Every pea is different, and so is every crewmate. Let’s go!',
        q: 'A pea plant has the alleles BB. It is…', c: ['homozygous', 'heterozygous', 'a gamete', 'a Punnett square'], a: 0, hint: 'Two of the SAME allele.',
        more: [{ q: 'Which of these is a pair of alleles that are DIFFERENT?', c: ['Bb', 'BB', 'bb', 'B'], a: 0, hint: 'Hetero = different.' },
               { q: 'A gamete from a BB plant carries…', c: ['B', 'BB', 'b', 'Bb'], a: 0, hint: 'One allele, and BB can only give B.' },
               { q: 'BB × bb: how many of the 4 Punnett boxes are Bb?', c: ['4 of 4', '2 of 4', '1 of 4', '0 of 4'], a: 0, hint: 'B from one side, b from the other, every time.' },
               { q: 'Brothers and sisters with the same parents look different because…', c: ['each came from different gametes', 'they ate different food', 'mitosis mixed them', 'they have no alleles'], a: 0, hint: 'Genetic variation.' }] },
      stops: [
        { id: 'predict', at: [9, 7], title: 'Logbook stop: read a Punnett square', minSeconds: 30, minChars: 40,
          task: 'Think first, then write. Use the sentence frame if it helps.',
          ask: 'Two Bb pea plants are crossed. Draw the Punnett square in your head (or on paper). Which offspring could they have, and how many of the 4 boxes is each?',
          frame: 'The offspring could be ___. ___ of the 4 boxes are BB, ___ are Bb and ___ are bb.' }
      ],
      fog: [
        { name: 'Allele Aphid', kind: 'mite', at: [5, 5], crew: 'pip', tier: 1, intro: ['I’m the Allele Aphid. I nibble the B right off a Bb leaf.', 'Do you even know what an allele is?'],
          q: 'An allele is…', c: ['one version of a gene', 'a whole chromosome', 'a type of cell division', 'a gamete'], a: 0, hint: 'B and b are two of them.',
          more: [{ q: 'How many alleles for one gene does a pea plant have in its body cells?', c: ['Two', 'One', 'Four', 'None'], a: 0, hint: 'One from each parent.' }] },
        { name: 'Basket Beetle', kind: 'crab', at: [22, 11], crew: 'kenji', tier: 2, intro: ['I’m the Basket Beetle. I steal gametes from the baskets.', 'Tell me which ones are which and I might give them back.'],
          q: 'A bb plant makes gametes. What do they carry?', c: ['b', 'bb', 'B', 'B or b'], a: 0, hint: 'Split the pair: only b is there.',
          more: [{ q: 'Which kind of cell division makes gametes?', c: ['Meiosis', 'Mitosis', 'Interphase', 'Fertilisation'], a: 0, hint: 'It halves and mixes.' },
                 { q: 'How many gametes does one cell make in meiosis?', c: ['Four', 'Two', 'One', 'Eight'], a: 0, hint: 'Two divisions in a row.' }] },
        { name: 'Square Snail', kind: 'cellblob', at: [11, 3], crew: 'kenji', tier: 2, intro: ['I’m the Square Snail. I move slowly, one box at a time.', 'Fill my squares right and I’ll slide out of your way.'],
          q: 'Bb × Bb: how many of the 4 boxes are bb?', c: ['1 of 4', '2 of 4', '3 of 4', '0 of 4'], a: 0, hint: 'Only one box gets b from both sides.',
          more: [{ q: 'Bb × Bb: how many of the 4 boxes are heterozygous (Bb)?', c: ['2 of 4', '1 of 4', '3 of 4', '4 of 4'], a: 0, hint: 'Count the mixed boxes.' },
                 { q: 'What does a Punnett square predict?', c: ['Which alleles the offspring could have', 'How tall a plant grows', 'How many chromosomes a gamete has', 'When mitosis happens'], a: 0, hint: 'Offspring inside the boxes.' }] },
        { name: 'Ariel the Mermaid', kind: 'mermaid', at: [3, 13], still: true, water: true, bonus: true, drops: 'coffee', glass: 3, crew: 'pip', tier: 2,
          intro: ['Oh, hello! I’m Ariel. I swim between the sea and this garden, and I run entirely on coffee.', 'My tail comes from a gene with two alleles, T and t. Answer my questions and the coffee’s yours.'],
          q: 'Ariel’s tail gene is Tt. Which word fits?', c: ['heterozygous', 'homozygous', 'a gamete', 'a Punnett square'], a: 0, hint: 'Two DIFFERENT alleles.',
          more: [{ q: 'Which gametes can a Tt mermaid make?', c: ['T or t', 'Only Tt', 'Only T', 'TT and tt'], a: 0, hint: 'Meiosis splits the pair.' },
                 { q: 'Tt × tt: how many of the 4 Punnett boxes are tt?', c: ['2 of 4', '1 of 4', '3 of 4', '4 of 4'], a: 0, hint: 'T and t across the top, t and t down the side.' }] }
      ],
      boss: { name: 'The Pea Pest', at: [15, 4], crew: 'kenji', q: 'BB × bb. What are ALL the offspring?', c: ['Bb', 'BB', 'bb', 'Half BB, half bb'], a: 0, hint: 'Every box gets B from one side and b from the other.',
        intro: ['I am the Pea Pest. I chewed every label in this garden.', 'Cross my peas correctly, or nobody will ever know which seed is which!'],
        more: [{ q: 'Bb × bb. What fraction of the boxes are Bb?', c: ['2 of 4', '1 of 4', '3 of 4', '4 of 4'], a: 0, hint: 'B and b across, b and b down.' },
               { q: 'A plant is bb. Which word fits?', c: ['homozygous', 'heterozygous', 'gamete', 'mitosis'], a: 0, hint: 'Two of the SAME.' },
               { q: 'Each gamete carries how many alleles of the flower-colour gene?', c: ['One', 'Two', 'Four', 'None'], a: 0, hint: 'Meiosis splits the pair.' },
               { q: 'Why does a Punnett square put gametes on the outside?', c: ['Offspring form when one gamete from each parent joins', 'To make it look neat', 'Because gametes have two alleles', 'Mitosis needs them there'], a: 0, hint: 'One from the top, one from the side.' }] }
    }
  ]
};
