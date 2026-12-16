/* Tides of Inquiry voyage · MYP 2 Sciences (grade 7) · Term 2: Reading the Signals (genes, waves and who we are).
   Open it with ?course=MYP2_T2. Same island parts as courses/MYP4_T2.js (the key is at the top of that file).

   The Shrink Lab is shared with MYP 5 (courses/MYP5_T2.js): same maps and places, different words.
   Everything here uses only grade 7 lesson 1–4 vocabulary (school_data/exports/materials/MYP2_T2/vocab):
   no dominant or recessive yet (lesson 5), no spindle fibres or cytokinesis (MYP 2 learned "centrioles pull").
   Forensic Point (L06, lesson 6) comes after lesson 5, so it can use dominant, recessive and probability too. */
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
    },
    {
      /* Forensic Point (Dillon, 16 Dec 2026): grade 7, Term 2 lesson 6, "DNA as evidence: reading band patterns and
         Catch the Robber". Lesson 7 is the Criterion D cornerstone (the case-file poster), so no island there.
         Content from the lesson 6 materials (school_data/exports/materials/MYP2_T2/L06 on Dillon's PC): the word bank,
         Clone or Unique?, the Band Match gel (crime scene + suspects 1–4: suspect 3 matches all 5 bands), trait
         evidence, Which Result Do You Trust? and the case-file notes. The island tells its own robbery so it doesn't
         give away the textbook's Peter Walker case (worksheet Q5–Q8); the logbook stops mirror Q2, Q4, Q8, Q9, Q10.
         Story: the Echo Pearl, the lens that lights Forensic Point's lighthouse, was stolen from Pearl & Co. and the
         fog has closed in on the Echo Isles. Lesson 5 review on the dock first (Punnett, probability, same DNA in
         different cells), then: the crime scene (bag the glove) → the DNA lab (run the gel, band match, trust) →
         the police station (traits, the identical-twin problem) → the Mimic. Buildings and new creatures are drawn in
         art_forensic.js, maps in maps/forensic.js. Easter eggs: Dolly the sheep, Alec Jeffreys' plaque, a WANTED
         poster for the Rust Mite, a hidden detective's chest, Rosalind Franklin's note, Old Saw's donuts, Ariel the
         Mermaid in the south-west sea. */
      id: 'L06', lessons: '6', uses: { 5: 'review', 6: 'learning' }, open: true, name: 'Forensic Point', map: 'forensic', start: [15, 16],
      quiz: [
        { topic: 'DNA evidence', q: 'A DNA fingerprint is…', c: ['the pattern of DNA bands that belongs to one person', 'a fingerprint made with ink', 'a photo of a cell', 'a list of a person’s traits'], a: 0, hint: 'It comes out of a gel.' },
        { topic: 'Gel electrophoresis', q: 'In gel electrophoresis, which DNA pieces travel furthest?', c: ['the smallest pieces', 'the biggest pieces', 'the oldest pieces', 'all pieces travel the same distance'], a: 0, hint: 'Small things slip through the gel more easily.' },
        { topic: 'DNA evidence', q: 'Two samples share 4 of 5 bands. Do they match?', c: ['No: every band must match', 'Yes: 4 is most of them', 'Yes, if the biggest band matches', 'Only on Tuesdays'], a: 0, hint: 'A match needs EVERY band.' },
        { topic: 'Reproduction', q: 'Why do identical twins have the same DNA?', c: ['They grew from one fertilized egg that split in two', 'They have the same birthday', 'They eat the same food', 'They came from two eggs'], a: 0, hint: 'One egg, then two babies.' },
        { topic: 'Genotype and phenotype', q: 'A witness sees the robber’s red hair. Red hair is the robber’s…', c: ['phenotype', 'genotype', 'gamete', 'DNA fingerprint'], a: 0, hint: 'The trait you can SEE.' },
        { topic: 'Fair testing', q: 'Why use a new pipette tip for every DNA sample?', c: ['So DNA from one sample can’t get into the next', 'To make the gel run faster', 'Because tips are cheap', 'So the bands are brighter'], a: 0, hint: 'Think contamination.' }
      ],
      brief: 'Almost every person’s DNA is unique, because sexual reproduction mixes DNA from two parents. Asexual reproduction makes a clone with exactly the same DNA as its one parent. Identical twins grew from one fertilized egg that split, so they share their DNA. At a crime scene people leave cells behind: skin, saliva, blood, hair roots. Gel electrophoresis turns that DNA into a pattern of bands, a DNA fingerprint: electricity pulls the DNA pieces through a gel to the positive end, and small pieces travel furthest. A match needs every band to match. A child gets every band from the mother or the father. DNA evidence has limits: twins, contamination, and it can’t say when or why the DNA got there.',
      words: ['asexual reproduction', 'sexual reproduction', 'clone', 'DNA fingerprint', 'gel electrophoresis', 'forensic identification', 'genotype', 'phenotype', 'evidence', 'dominant', 'recessive', 'probability'],
      pages: 'Grade 7 Sciences textbook, chapter 3, pages 82–84 (DNA fingerprinting and the bank robbery)',
      reading: { title: 'Can DNA tell us who did it?', minSeconds: 60, paras: [
        'Almost everyone’s DNA is unique. In sexual reproduction, two parents’ gametes join, so every child gets a new mix of DNA. A brother and a sister from the same parents still have different DNA. In asexual reproduction there is only one parent, so the offspring is a clone: it has exactly the same DNA. A strawberry plant that grows from a runner is a clone.',
        'Identical twins are the exception. They grew from ONE fertilized egg that split in two, so they have the same DNA as each other. (Their DNA is still a new mix compared with their parents.) Non-identical twins grew from two eggs and two sperm, so their DNA is different.',
        'Forensic identification means using science to find out who was at a crime scene. People leave cells everywhere: skin cells inside a glove, saliva on a cup, blood, a hair with its root. Every one of those cells has DNA in its nucleus.',
        'To make a DNA fingerprint, scientists take the DNA out of the cells and cut it into pieces. The pieces go into small holes (wells) at one end of a gel. Then they switch on the electricity. DNA pieces have a negative charge, so they are pulled toward the positive end. Small pieces slip through the gel faster and travel furthest. Big pieces stay near the wells. The pattern of bands is the DNA fingerprint.',
        'To compare two samples, line them up band by band. A match needs EVERY band to match. If a suspect has 4 of the 5 crime scene bands, that is not a match. A child gets each band from the mother or the father, so parents’ DNA can help when the suspect is missing.',
        'A witness can only see phenotypes: the traits you can see, like red curly hair. DNA shows the genotype: the alleles a person has. Many people share a phenotype, so traits alone can’t prove who did it.',
        'DNA evidence has limits. Identical twins have the same DNA fingerprint. A sample can be contaminated with someone else’s DNA, for example by reusing a pipette tip. And DNA only shows that someone’s cells got there, not when, how or why. Good forensic scientists use a new tip for every sample, run all the samples on one gel and repeat the test.'
      ], source: 'Lesson 6 · Grade 7 Sciences, chapter 3, pages 82–84' },
      palQ: { q: 'Fizz wants to know: where do the SMALLEST DNA pieces end up in a gel?', c: ['Furthest from the wells, near the positive end', 'Right next to the wells', 'Outside the gel', 'In the middle, always'], a: 0, hint: 'Small pieces slip through fastest.' },
      people: [
        { crew: 'mira', at: [16, 15], facing: 'left', briefing: true,
          lines: ['Welcome to Forensic Point. Normally the lighthouse guides every ship through the Echo Isles.', 'Last night someone smashed a case at Pearl & Co. and stole the Echo Pearl: the lens that makes the lighthouse shine. Since then the fog has closed in, and we can’t sail on.', 'The police found a glove at the scene. Read the logbook first: it explains how DNA can point to a person.', 'Then help the dock: the fog monsters out here are asking about last lesson. After that, the crime scene, the DNA lab and the police station, in that order.', 'Keep your worksheet open. The logbook stops match its questions.'] },
        { crew: 'pip', at: [13, 14], facing: 'right',
          lines: ['I’ve been reading detective stories all morning. I suspect everyone. Even Fizz.', 'Tip: a DNA match needs every band. Close isn’t good enough in court.', 'Why did the DNA strand go to the police? It wanted to turn itself in. Then it unzipped.'] }
      ],
      pal: [12, 15],
      props: [{ kind: 'crimescene', at: [2, 4] }, { kind: 'dnalab', at: [12, 1] }, { kind: 'police', at: [21, 4] }],
      pieces: [{ id: 'casecoffee', label: '☕', name: 'Ariel’s evidence coffee', tool: true, use: 'Sealed in an evidence bag. The cup has Ariel’s cheek cells on it. And extra foam.' }],
      things: [
        { id: 'dolly', at: [25, 13], look: 'sheep', name: 'A very calm sheep', lines: ['A sheep with a name tag: DOLLY.', 'Dolly (1996–2003) from the Roslin Institute in Scotland was the first mammal cloned from an adult cell. She had exactly the same DNA as the sheep the cell came from.', 'She says “Baa.” Then she says “Baa” again. Same DNA, same joke.'] },
        { id: 'jeffreys', at: [11, 9], look: 'note', name: 'A brass plaque', lines: ['FORENSIC POINT HISTORY PLAQUE.', '1984: Alec Jeffreys, a scientist at the University of Leicester in England, saw that DNA band patterns are different for almost every person. He called it DNA fingerprinting.', '1988: it was used to catch a criminal for the first time, and it also cleared an innocent man who had been accused. Evidence works both ways.'] },
        { id: 'wanted', at: [18, 10], look: 'wanted', name: 'A WANTED poster', lines: ['WANTED: THE RUST MITE.', 'Last seen at Rust Harbour, eating the iron off the boats. Crime: corrosion in the first degree.', 'Reward: 3 sea glass. Do NOT leave it out in the rain.'] },
        { id: 'jokes', at: [20, 12], look: 'board', name: 'The harbor joke board', lines: ['FORENSIC POINT JOKE BOARD. Add yours!', '“Why did the gel go to therapy? Too much separation.”', '“I told my twin a secret. Now our DNA knows.”', '“The robber left a glove at the scene. Police say he’s handed himself in. Well, half a hand.”'] },
        { id: 'tape', at: [3, 9], look: 'tape', name: 'Police tape', lines: ['POLICE LINE. DO NOT CROSS.', 'Somebody has stuck a sticky note on it: “Investigators wear gloves and masks. Your own DNA is the easiest thing to leave behind.”'] },
        { id: 'sleuth', at: [10, 2], look: 'goldchest', name: 'A dusty chest behind the lab', chest: true, glass: 4, lines: ['A dusty chest, hidden behind the DNA lab…'], opened: ['A checked cap, a magnifying glass and four pieces of sea glass. Someone has scratched on the lid: “It’s elementary. It’s DNA.”'] }
      ],
      glass: [[9, 6], [20, 2], [27, 11], [9, 16], [24, 15], [16, 18], [2, 12]],
      potions: [[11, 12], [19, 6]],
      missions: [
        { id: 'clones', kind: 'evidence', at: [9, 12], station: 'board', crew: 'mira', topic: 'Clone or unique',
          title: 'Clone or unique?', prompt: 'The harbor school left its sorting board out. Count the parents first: one parent makes a clone, two parents make a new mix.',
          table: { caption: 'Eight living things', head: ['', 'What happens'], rows: [['A', 'A bacterium splits into two'], ['B', 'A strawberry plant sends out a runner; a new plant grows'], ['C', 'A piece of potato grows a new potato plant'], ['D', 'A rose cutting grows roots'], ['E', 'Identical twins: one fertilized egg splits in two'], ['F', 'A brother and a sister with the same parents'], ['G', 'Non-identical twins: two eggs, two sperm'], ['H', 'A baby and its mother']] },
          qs: [
            { q: 'B: the strawberry plant from a runner is…', c: ['a clone: asexual reproduction, one parent', 'unique: sexual reproduction', 'half clone, half unique', 'not alive'], a: 0, hint: 'How many parents does a runner have?' },
            { q: 'F: a brother and a sister with the same parents have…', c: ['different DNA: each is a new mix from sexual reproduction', 'exactly the same DNA', 'no DNA from their father', 'the same DNA as their mother'], a: 0, hint: 'Two parents, a new mix each time.' },
            { q: 'E: identical twins have the same DNA as…', c: ['each other, but a new mix compared with their parents', 'their mother', 'their father', 'nobody: they are both unique'], a: 0, hint: 'The same DNA as WHO? One egg split in two.' },
            { q: 'G: non-identical twins are…', c: ['unique: two eggs and two sperm', 'clones of each other', 'clones of their mother', 'identical twins with different hair'], a: 0, hint: 'Born the same day, but from two eggs.' },
            { q: 'So why can DNA point to one person?', c: ['Sexual reproduction makes almost everyone’s DNA unique', 'Everyone’s DNA is the same', 'DNA changes every day', 'Only criminals have DNA'], a: 0, hint: 'Unique, except identical twins.' }
          ],
          makes: 'Clone report' }
      ],
      stops: [
        { id: 'q2', at: [7, 12], requires: 'Clone report', title: 'Logbook stop (worksheet Q2): clone or unique', minSeconds: 30, minChars: 60,
          task: 'Use the sorting board and the logbook.',
          ask: 'Explain why sexual reproduction makes almost every person’s DNA unique, but asexual reproduction makes a clone. Then explain why identical twins are the exception.',
          frame: 'Sexual reproduction ___, so ___. Asexual reproduction ___. Identical twins ___.' }
      ],
      challenge: { sp: 'helixel', kind: 'helixel', name: 'Helixel', at: [23, 10], crew: 'pip', topic: 'DNA fingerprints',
        intro: ['✊ Hm-hm. Helixel, consulting detective. I’m a double helix with a cap. The cap is for thinking.', 'Beat me in a battle and I’ll join your crew. Every crew needs a detective.'],
        joinLine: 'The game is afoot. And so am I. Mostly coil, but still.',
        q: 'Helixel’s band pattern matches the crime scene in 5 of 5 bands. Helixel has an identical twin, Helixa. What can the DNA tell us?', c: ['It was Helixel OR Helixa: twins share a DNA fingerprint', 'It was definitely Helixel', 'It was definitely Helixa', 'Nothing: twins have no DNA'], a: 0, hint: 'Same egg, same DNA.',
        more: [{ q: 'Which of these does NOT carry DNA you could test?', c: ['A plastic button', 'A hair with its root', 'Saliva on a cup', 'Skin cells inside a glove'], a: 0, hint: 'DNA is inside cells.' },
               { q: 'Why does a forensic scientist wear gloves and a mask?', c: ['So their own DNA doesn’t contaminate the evidence', 'To look serious', 'To stay warm', 'Because DNA is poisonous'], a: 0, hint: 'Your own cells fall off all the time.' },
               { q: 'A DNA match shows that a person’s cells were at the scene. What can it NOT tell us?', c: ['When or why the cells got there', 'Whose cells they were', 'That the cells had DNA', 'That the bands matched'], a: 0, hint: 'DNA can be left days before.' }] },
      fog: [
        { name: 'Coin Toss Crab', kind: 'crab', elem: 'tide', at: [4, 11], crew: 'mira', tier: 1,
          intro: ['Heads I win, tails you lose! I’m the Coin Toss Crab. I flip my shell for every decision.', 'Last lesson you played the coin-toss game. Let’s see what stuck.'],
          q: 'You toss a coin. What is the probability of heads?', c: ['50%', '25%', '100%', '75%'], a: 0, hint: 'Two sides, one is heads.',
          more: [{ q: 'Two parents are both Bb for eye color. What is the probability their child is bb?', c: ['25%', '50%', '0%', '100%'], a: 0, hint: 'Draw the Punnett square: one box in four.' },
                 { q: 'A Punnett square shows…', c: ['the possible genotypes of the offspring', 'exactly what the next baby will look like', 'the parents’ DNA fingerprints', 'how many children a family will have'], a: 0, hint: 'POSSIBLE, with probabilities.' }] },
        { name: 'Dominant Duke', kind: 'mite', elem: 'metal', at: [22, 13], crew: 'mira', tier: 1,
          intro: ['Bow down! I am the Dominant Duke. One copy of me and everyone notices.', 'My cousin Recessive Rex only shows up when there are two of him. Shy guy.'],
          q: 'An allele that shows in the phenotype even if there is only one copy is…', c: ['dominant', 'recessive', 'a clone', 'a gamete'], a: 0, hint: 'That’s me. The Duke.',
          more: [{ q: 'B = brown eyes (dominant), b = blue eyes (recessive). A person who is Bb has…', c: ['brown eyes', 'blue eyes', 'one brown and one blue eye', 'no eye color'], a: 0, hint: 'One B is enough.' },
                 { q: 'Which genotype gives blue eyes?', c: ['bb', 'Bb', 'BB', 'bB'], a: 0, hint: 'A recessive allele needs two copies.' }] },
        { name: 'Same-Same', kind: 'cellblob', elem: 'critter', at: [19, 15], crew: 'pip', tier: 1,
          intro: ['I’m Same-Same. I’m a skin cell. My brother is a nerve cell. We have the same DNA! We just use different genes.', 'Confusing? Let’s check.'],
          q: 'Your skin cell and your nerve cell have…', c: ['the same DNA, but they use different genes', 'completely different DNA', 'no DNA at all', 'half your DNA each'], a: 0, hint: 'Same DNA, different cells.',
          more: [{ q: 'So could police use a skin cell OR a blood cell to make your DNA fingerprint?', c: ['Yes: every cell with a nucleus has the same DNA', 'Only skin cells work', 'Only blood works', 'No: each cell has different DNA'], a: 0, hint: 'All your cells came from one fertilized egg.' }] },
        { name: 'Glove Goblin', kind: 'smudge', elem: 'toxic', at: [18, 7], crew: 'tavi', tier: 2, requires: 'Glove sample',
          intro: ['Give me back my glove! …I mean, which glove? I’ve never seen a glove.', 'Fine. Ask me about it. I dare you.'],
          q: 'Why can a glove left at a crime scene give a DNA fingerprint?', c: ['Skin cells rub off inside it, and every cell has DNA', 'Gloves are made of DNA', 'The glove remembers fingerprints', 'Gloves only keep dirt'], a: 0, hint: 'What falls off your hands?',
          more: [{ q: 'The glove goes into an evidence bag with a label. Why the label?', c: ['So everyone knows where, when and who collected it', 'To make it look nice', 'To keep the DNA warm', 'Labels make DNA last forever'], a: 0, hint: 'In court, people will ask where the evidence came from.' },
                 { q: 'Why does the glove go in a PAPER bag, not a plastic one?', c: ['Paper lets it dry out; damp plastic lets mold and bacteria break the DNA down', 'Paper is cheaper', 'Plastic bags are see-through', 'DNA sticks to paper'], a: 0, hint: 'Wet evidence goes moldy in plastic.' }] },
        { name: 'Band Bandit', kind: 'gelbug', elem: 'spark', at: [8, 13], crew: 'kenji', tier: 2, requires: 'Gel result',
          intro: ['Ha! I swapped two bands on your gel when nobody was looking. Or did I?', 'Prove you can read a gel, detective.'],
          q: 'Band 1 is at the top of the gel, near the wells. Band 1 is…', c: ['the biggest DNA piece', 'the smallest DNA piece', 'the newest DNA', 'a mistake'], a: 0, hint: 'Big pieces move slowly.',
          more: [{ q: 'The crime scene has bands 1, 3, 4, 6 and 8. A suspect has bands 1, 3, 4, 6 and 7. Match?', c: ['No: band 7 is not band 8', 'Yes: 4 bands match', 'Yes: it’s close', 'Only if the suspect is guilty'], a: 0, hint: 'Every band must match.' },
                 { q: 'Two lanes have bands at exactly the same heights. That means the DNA pieces are…', c: ['the same sizes', 'different sizes', 'from different people for sure', 'not DNA'], a: 0, hint: 'How far a piece travels depends on its size.' }] },
        { name: 'Ariel the Mermaid', kind: 'mermaid', at: [3, 16], still: true, water: true, bonus: true, drops: 'casecoffee', glass: 3, crew: 'pip', tier: 2,
          intro: ['Oh! Hi! It’s me again, Ariel. I left my coffee cup on the dock last night, and now the police want it.', 'Am I a suspect? I was at the Pea Garden all night! Ask me anything. I have nothing to hide.'],
          q: 'Why do the police want Ariel’s coffee cup?', c: ['Her saliva on the cup has cheek cells with her DNA', 'Coffee is evidence of a crime', 'The cup has fingerprints made of DNA', 'They want the coffee'], a: 0, hint: 'What’s on a cup after you drink from it?',
          more: [{ q: 'Ariel says: “My sister Marina is my identical twin.” What does that mean for the DNA on the cup?', c: ['It could be Ariel’s or Marina’s: identical twins share DNA', 'It must be Ariel’s', 'Twins have no DNA', 'It must be Marina’s'], a: 0, hint: 'One egg, two mermaids.' },
                 { q: 'Ariel’s DNA was on the dock. Does that prove she stole the Pearl?', c: ['No: it shows she was there, not when or what she did', 'Yes: DNA never lies', 'Yes, mermaids are always guilty', 'No: mermaid DNA doesn’t count'], a: 0, hint: 'She already told you she left her cup there.' }] }
      ],
      /* RPG v3 hook (the battles and shops thread, 16 Dec 2026): wild monsters in this island's grass, sand and
         water. They ask questions that go a little past the lesson, so students keep learning. Ignored until that
         update is merged. */
      wildMons: [
        { id: 'hairball', name: 'Hairball Harry', elem: 'critter', hab: 'grass', look: 'mite',
          intro: ['Pfft! I’m Hairball Harry. I shed everywhere. Detectives love me.'],
          qs: [{ q: 'A hair falls out with its root. Why do forensic scientists want the root?', c: ['The root has cells with a nucleus, so it has DNA', 'The root is the shiny part', 'Hair without a root grows back', 'Roots show your age'], a: 0, hint: 'DNA lives in the nucleus of cells.', fact: 'A cut hair with no root has very little nuclear DNA. A pulled hair with its root can give a full DNA fingerprint.', lvl: 1 },
               { q: 'A tiny sample has very little DNA. Scientists use PCR first. What does PCR do?', c: ['Makes millions of copies of the DNA pieces', 'Cuts DNA into pieces', 'Turns DNA into protein', 'Colors the bands'], a: 0, hint: 'Not enough DNA? Copy it.', fact: 'PCR (polymerase chain reaction) copies a piece of DNA again and again, so even a few cells can be tested.', lvl: 2 }] },
        { id: 'sandsleuth', name: 'Sand Sleuth', elem: 'stone', hab: 'sand', look: 'crab',
          intro: ['I’m the Sand Sleuth. I collect footprints. And crumbs. Mostly crumbs.'],
          qs: [{ q: 'A child has a band that is NOT in the mother’s DNA fingerprint. Where did it come from?', c: ['The father', 'The mother', 'Nowhere: it’s a mistake', 'The child made it'], a: 0, hint: 'Every band comes from one parent or the other.', fact: 'This is how DNA tests can show who a child’s parents are: every band must come from one of them.', lvl: 1 },
               { q: 'Some countries keep a database of people’s DNA fingerprints. What is one worry about that?', c: ['Privacy: who can see your DNA and what they use it for', 'DNA databases make people sick', 'It changes people’s DNA', 'There is no worry at all'], a: 0, hint: 'Your DNA says a lot about you and your family.', fact: 'Next lesson you’ll argue this one for real: should governments hold your DNA?', lvl: 2 }] },
        { id: 'tidetracer', name: 'Tide Tracer', elem: 'tide', hab: 'water', look: 'jelly',
          intro: ['Blub. I’m the Tide Tracer. The sea washes evidence away, but not always all of it.'],
          qs: [{ q: 'Why can DNA from a wet, old sample be hard to read?', c: ['Water, heat and time break DNA into tiny pieces', 'Water turns DNA into salt', 'Old DNA turns into a different person’s DNA', 'Wet DNA moves to the wrong end of the gel'], a: 0, hint: 'DNA is a long molecule. What happens to long things over time?', fact: 'Damaged DNA can give missing bands, so scientists are careful about what a partial pattern can prove.', lvl: 2 },
               { q: 'Mitochondria have their own small DNA, and you get them only from your mother. So your mitochondrial DNA matches…', c: ['your mother’s, your siblings’ and your grandmother’s on your mother’s side', 'only your father’s', 'nobody’s', 'every person on Earth'], a: 0, hint: 'Passed down the mother’s line.', fact: 'Mitochondrial DNA helped identify very old remains, because it lasts longer and is shared down the mother’s line.', lvl: 3 }] }
      ],
      doors: [
        { id: 'scene-door', at: [5, 8], out: [5, 9], enter: 'scene', look: 'doorway', name: 'Pearl & Co., the crime scene', crew: 'mira', after: true,
          locked: 'The police won’t let us in yet. Do the reading, meet Fizz, sort the clones, write in the logbook and help the dock with its monsters first.' },
        { id: 'lab-door', at: [15, 6], out: [15, 7], enter: 'lab', look: 'doorway', name: 'the DNA lab', crew: 'kenji', after: true,
          needs: 'Glove sample', needsLines: ['The lab won’t open without a sample to test.', 'We need the glove from the crime scene, bagged and labeled.'] },
        { id: 'police-door', at: [24, 8], out: [24, 9], enter: true, look: 'doorway', name: 'the police station', crew: 'pip', after: true,
          needs: 'Gel result', needsLines: ['The police want proof before they talk to us.', 'Run the gel in the DNA lab first and bring them the result.'] }
      ],
      rooms: {
        scene: {
          name: 'Pearl & Co., the crime scene', map: 'room', start: [6, 8], wash: [0xffd400, 0.06],
          props: [{ kind: 'showcase', at: [5, 2] }, { kind: 'rug', at: [9, 5] }],
          people: [
            { crew: 'kenji', at: [9, 7], facing: 'left',
              lines: ['Careful where you step. This is a crime scene now.', 'The display case is smashed and the Echo Pearl is gone. The thief dropped a glove by the window.', 'Before we touch anything: gloves and a mask. Our own skin cells fall off all the time, and we don’t want OUR DNA on the evidence.', 'Use the evidence kit to bag the glove. Do it in the right order.'] }
          ],
          things: [
            { id: 'witness', at: [10, 2], look: 'note', name: 'A witness statement', lines: ['WITNESS STATEMENT, Old Saw, ship’s cook, 11:45 pm:', '“I saw someone run out of the shop. Red, curly hair. Freckles. When they stepped under the streetlight, they sneezed three times. Bright light makes my nephew sneeze too.”', 'Underneath, in pencil: “The witness was also eating a donut.”'] },
            { id: 'ticket', at: [2, 6], look: 'note', name: 'A soggy ferry ticket', lines: ['A soggy ticket: FORENSIC POINT FERRY · 11:40 pm.', 'No name on it. It could belong to anyone who took the late ferry.', 'A clue, but not proof. Keep it in mind.'] },
            { id: 'prints', at: [11, 5], look: 'note', name: 'Fingerprint powder on the glass', lines: ['Someone dusted the broken glass with black powder. There are fingerprints from a right hand.', 'A sticky note: “Sent to the police station. Real fingerprints, not DNA fingerprints!”'] }
          ],
          glass: [[1, 1], [12, 1], [1, 8]],
          missions: [
            { id: 'bag', kind: 'assemble', at: [8, 4], station: 'swabkit', crew: 'kenji', topic: 'Collecting evidence',
              title: 'Bag the evidence', prompt: 'Put the steps for collecting the glove in the right order.',
              cards: [{ id: 'photo', label: 'Photograph', name: 'the glove where it lies' }, { id: 'gear', label: 'Put on', name: 'gloves and a mask' }, { id: 'pick', label: 'Pick up', name: 'the glove with tweezers' }, { id: 'seal', label: 'Seal', name: 'it in a paper evidence bag' }, { id: 'label', label: 'Label', name: 'place, time, your name' }],
              need: ['photo', 'gear', 'pick', 'seal', 'label'], ordered: true, orderHint: 'First record where it is. Last, write on the bag.',
              hint: 'Photograph before you touch. Protect the evidence from YOUR DNA before you pick it up.',
              then: { q: 'Why does Kenji pick the glove up with tweezers, not his hands?', c: ['So his own skin cells don’t get onto the glove', 'Because the glove is hot', 'Tweezers make DNA stronger', 'To keep the glove clean for the owner'], a: 0, hint: 'Contamination.' },
              makes: 'Glove sample' },
            { id: 'clues', kind: 'evidence', at: [4, 4], station: 'board', crew: 'kenji', topic: 'Weighing clues', requires: 'Glove sample', locked: ['Bag the glove first. Clues can wait; evidence can’t.'],
              title: 'What do the clues tell us?', prompt: 'Read the clues in the shop: the witness statement, the ferry ticket and the fingerprint powder. Then sort out what each one can and can’t tell us.',
              table: { caption: 'The clues so far', head: ['Clue', 'What we know'], rows: [['The glove', 'Skin cells inside: DNA for the lab'], ['The witness', 'Red curly hair, freckles, sneezed three times in the streetlight'], ['The ferry ticket', '11:40 pm, no name'], ['Fingerprints', 'A right hand on the broken glass, sent to the police station']] },
              qs: [
                { q: 'Which clue can point to ONE person most strongly?', c: ['The DNA from the glove', 'The ferry ticket', 'The red hair', 'The time'], a: 0, hint: 'Almost everyone’s DNA is unique.' },
                { q: 'Red curly hair and freckles are the thief’s…', c: ['phenotype: traits you can see', 'genotype', 'DNA fingerprint', 'alleles'], a: 0, hint: 'A witness can only SEE them.' },
                { q: 'Why isn’t the ferry ticket proof?', c: ['It has no name, so anyone on the late ferry could have dropped it', 'Tickets are always fake', 'It was wet', 'Ferries don’t run at night'], a: 0, hint: 'Who does it belong to?' }
              ],
              makes: 'Case file' }
          ],
          fog: [
            { name: 'Smudge', kind: 'smudge', elem: 'toxic', at: [2, 3], crew: 'kenji', tier: 1,
              intro: ['Hello-o-o. I’m Smudge. I get my grubby cells on EVERYTHING.', 'Bare hands? Sneezing on the evidence? Yes please.'],
              q: 'What is contamination of a DNA sample?', c: ['Someone else’s DNA getting into the sample', 'The DNA getting too cold', 'The sample being labeled', 'The sample being photographed'], a: 0, hint: 'Like me, getting in where I shouldn’t.',
              more: [{ q: 'An investigator sneezes on the glove. What could happen?', c: ['Their DNA could show up in the test', 'Nothing: sneezes have no cells', 'The glove’s DNA disappears', 'The bands get brighter'], a: 0, hint: 'Saliva has cells.' }] },
            { name: 'Fiber Fiend', kind: 'mite', elem: 'shade', at: [11, 7], crew: 'kenji', tier: 2,
              intro: ['I’m the Fiber Fiend. I hide in carpets and crack the case. Or the case cracks me.', 'Let’s talk science words.'],
              q: 'Forensic identification means…', c: ['using science to find out who was at a crime scene', 'taking photos of criminals', 'reading fingerprints only', 'guessing who did it'], a: 0, hint: 'Science + crime scene.',
              more: [{ q: 'Facts or results that support an idea are called…', c: ['evidence', 'a phenotype', 'a clone', 'a gamete'], a: 0, hint: 'What detectives collect.' },
                     { q: 'Which of these would NOT give a DNA fingerprint?', c: ['A cotton thread from a shirt', 'A drop of blood', 'Saliva on a cup', 'A hair with its root'], a: 0, hint: 'Cotton thread is made of plant fiber, with no cells left in it.' }] }
          ],
          doors: [{ id: 'scene-out', at: [6, 9], exit: true, look: 'doorway', name: 'back outside', after: true, locked: 'Not yet. Bag the glove and check the clues first.' }]
        },
        lab: {
          name: 'the DNA lab', map: 'forensiclab', start: [7, 9], wash: [0x7fe0f0, 0.06],
          props: [{ kind: 'labbench', at: [2, 1] }, { kind: 'labbench', at: [11, 1] }, { kind: 'dnamodel', at: [14, 3] }],
          people: [
            { crew: 'kenji', at: [7, 7], facing: 'up',
              lines: ['Welcome to the lab. I’m a ship’s doctor, but cells are cells.', 'First we turn the glove’s skin cells into a DNA fingerprint: take the DNA out, cut it up and run it on a gel.', 'Then we line up the crime scene bands with our four suspects, band by band.', 'And one more thing: two other labs tested this glove too, and they disagree. We’ll work out which result to trust.'] }
          ],
          things: [
            { id: 'franklin', at: [1, 4], look: 'note', name: 'A framed photo of an X-ray pattern', lines: ['PHOTO 51, 1952. Rosalind Franklin took this X-ray picture of DNA in London.', 'The X shape in the middle was one of the best clues that DNA is a helix.', 'Without her picture, nobody would have built the double-helix model on that shelf.'] },
            { id: 'tips', at: [14, 8], look: 'note', name: 'A jar of pipette tips', lines: ['A big jar of fresh pipette tips. The label says: ONE TIP, ONE SAMPLE. NO EXCEPTIONS.', 'Under it, smaller: “This means you, Smudge.”'] }
          ],
          glass: [[1, 1], [14, 1], [1, 9], [14, 9]],
          potions: [[10, 9]],
          missions: [
            { id: 'run', kind: 'assemble', at: [5, 3], station: 'gelbox', crew: 'kenji', topic: 'Gel electrophoresis',
              title: 'Make a DNA fingerprint', prompt: 'Put the lab steps in order, from the glove to the bands.',
              cards: [{ id: 'cells', label: 'Collect', name: 'skin cells from the glove' }, { id: 'extract', label: 'Take out', name: 'the DNA from the cells' }, { id: 'cut', label: 'Cut', name: 'the DNA into pieces' }, { id: 'load', label: 'Load', name: 'the pieces into the wells' }, { id: 'power', label: 'Switch on', name: 'the electricity' }, { id: 'bands', label: 'Read', name: 'the pattern of bands' }],
              need: ['cells', 'extract', 'cut', 'load', 'power', 'bands'], ordered: true, orderHint: 'Glove on the left, bands on the right.',
              hint: 'You can’t cut DNA until it’s out of the cells. You can’t read bands until the electricity has pulled the pieces through.',
              then: { q: 'DNA pieces have a negative charge. Which way do they move in the gel?', c: ['Toward the positive end', 'Toward the negative end', 'They don’t move', 'Up, out of the gel'], a: 0, hint: 'Opposite charges attract.' },
              makes: 'Gel run' },
            { id: 'match', kind: 'evidence', at: [9, 3], station: 'board', crew: 'kenji', topic: 'Band match', requires: 'Gel run', locked: ['The gel hasn’t run yet. Make the DNA fingerprint at the gel box first.'],
              title: 'Band match', prompt: 'Here is the gel. Line up each crime scene band with each suspect, row by row. Row 1 is the biggest piece, row 8 the smallest.',
              gel: { rows: 8, lanes: [{ label: 'Crime scene', bands: [1, 3, 4, 6, 8] }, { label: 'Suspect 1', bands: [1, 3, 5, 6, 8] }, { label: 'Suspect 2', bands: [2, 3, 4, 6, 7] }, { label: 'Suspect 3', bands: [1, 3, 4, 6, 8] }, { label: 'Suspect 4', bands: [1, 2, 4, 6, 8] }] },
              qs: [
                { q: 'How many of the 5 crime scene bands does suspect 1 have?', c: ['4', '5', '3', '2'], a: 0, hint: 'Check rows 1, 3, 4, 6 and 8 in suspect 1’s lane.', fact: 'Suspect 1 has band 5 where the crime scene has band 4.' },
                { q: 'How many of the 5 crime scene bands does suspect 2 have?', c: ['3', '5', '4', '1'], a: 0, hint: 'Suspect 2 has no band in row 1 or row 8.' },
                { q: 'Suspect 4 has 4 of the 5 bands. Is that a match?', c: ['No: a match needs every band', 'Yes: 4 is nearly all of them', 'Yes, if band 1 matches', 'We can’t tell from a gel'], a: 0, hint: 'Close isn’t a match.' },
                { q: 'Which suspect matches all 5 crime scene bands?', c: ['Suspect 3', 'Suspect 1', 'Suspect 2', 'Suspect 4'], a: 0, hint: 'Look for the lane that is exactly the same.' },
                { q: 'Band 8 is the furthest from the wells. Why?', c: ['It is the smallest piece, so it moved fastest through the gel', 'It is the biggest piece', 'It went in last', 'It has no charge'], a: 0, hint: 'Small pieces slip through.' }
              ],
              makes: 'Gel result' },
            { id: 'words', kind: 'vocab', at: [12, 5], station: 'note', crew: 'kenji', topic: 'Lesson 6 words',
              title: 'The lab word wall', prompt: 'The labels fell off the lab’s word wall. Tap a word, then the meaning that matches it.',
              pairs: [['clone', 'A living thing with exactly the same DNA as another'], ['DNA fingerprint', 'The pattern of DNA bands that belongs to one person'], ['gel electrophoresis', 'Electricity pulls DNA pieces through a gel; small pieces travel furthest'],
                      ['forensic identification', 'Using science to find out who was at a crime scene'], ['genotype', 'The alleles a person has'], ['phenotype', 'The trait you can see']],
              hint: 'Clue words: exactly the same, pattern, electricity, crime scene, alleles, see.',
              makes: 'Lab badge' },
            { id: 'trust', kind: 'evidence', at: [12, 7], station: 'swabkit', crew: 'kenji', topic: 'Trustworthy results', requires: 'Gel result', locked: ['Do the band match first.'],
              title: 'Which result do you trust?', prompt: 'Two other labs tested the same glove and got different answers. Compare their methods.',
              table: { caption: 'Two labs, two answers', head: ['', 'Lab A', 'Lab B'], rows: [['Pipette tips', 'A new tip for every sample', 'One tip for all the samples'], ['Gel', 'All samples on ONE gel', 'Two gels, run on different days'], ['Repeats', 'Tested twice, same result', 'Tested once'], ['Result', 'Glove matches suspect 3', 'Glove matches suspect 1']] },
              qs: [
                { q: 'Which lab’s result is more trustworthy?', c: ['Lab A', 'Lab B', 'Both the same', 'Neither: gels never work'], a: 0, hint: 'Which method gives the samples the fewest chances to go wrong?' },
                { q: 'How could Lab B’s single pipette tip give a wrong match?', c: ['DNA from one sample stays on the tip and gets into the next one', 'The tip makes the gel run faster', 'Tips change the DNA’s charge', 'It couldn’t: tips are clean'], a: 0, hint: 'Contamination.' },
                { q: 'Why is it better to run every sample on ONE gel?', c: ['All bands travel in exactly the same conditions, so they can be lined up fairly', 'One gel is cheaper', 'Two gels make twice the DNA', 'It doesn’t matter'], a: 0, hint: 'A fair comparison: change only one thing.' }
              ],
              makes: 'Lab report' }
          ],
          stops: [
            { id: 'q4', at: [2, 7], requires: 'Gel run', title: 'Logbook stop (worksheet Q4): how the gel works', minSeconds: 30, minChars: 60,
              task: 'Use what you know about charge and size.',
              ask: 'Explain how gel electrophoresis turns DNA into bands: why the DNA moves toward the positive end, and why small pieces travel further than big ones.',
              frame: 'DNA moves to the positive end because ___. Small pieces travel further because ___.' },
            { id: 'q9', at: [13, 8], requires: 'Lab report', title: 'Logbook stop (worksheet Q9): which result do you trust?', minSeconds: 30, minChars: 60,
              task: 'Look at the two labs’ methods again.',
              ask: 'Evaluate the two methods: which result is more trustworthy? Give two reasons from the table, and explain how Lab B’s method could give a wrong match.',
              frame: 'Lab ___ is more trustworthy because ___ and ___. Lab B could get a wrong match because ___.' }
          ],
          fog: [
            { name: 'Gel Bug', kind: 'gelbug', elem: 'spark', at: [10, 6], crew: 'kenji', tier: 1,
              intro: ['Bzzt. I’m the Gel Bug. Plug me in and my stripes start moving.', 'Which way? That depends on what you know.'],
              q: 'The wells are at the negative end of the gel. Where does the DNA go when the power is on?', c: ['Toward the positive end, away from the wells', 'It stays in the wells', 'Toward the negative end', 'Out of the top of the gel'], a: 0, hint: 'DNA is negative. Opposites attract.',
              more: [{ q: 'What do we call the pattern of bands from one person?', c: ['a DNA fingerprint', 'a Punnett square', 'a phenotype', 'a gamete'], a: 0, hint: 'It isn’t made with ink.' }] },
            { name: 'Snip', kind: 'enzymite', elem: 'metal', at: [4, 8], crew: 'kenji', tier: 2,
              intro: ['Snip snip! I cut DNA into pieces. Long strands, short strands, I don’t judge.', 'Do you know why scientists want me?'],
              q: 'Why is the DNA cut into pieces before it goes on the gel?', c: ['Pieces of different sizes travel different distances and make bands', 'Whole DNA is too dangerous', 'Cutting makes more DNA', 'So it fits in the evidence bag'], a: 0, hint: 'No pieces, no bands.',
              more: [{ q: 'Two people’s DNA is cut in the same way. Why do they get different band patterns?', c: ['Their DNA is different, so the pieces are different sizes', 'The gel is different every time', 'They ate different food', 'They don’t: everyone has the same bands'], a: 0, hint: 'Unique DNA, unique pieces.' },
                     { q: 'Where is the DNA inside a skin cell?', c: ['In the nucleus', 'In the cell membrane only', 'Outside the cell', 'In the cell wall'], a: 0, hint: 'The control center of the cell.' }] },
            { name: 'Pipette Pixie', kind: 'electron', elem: 'gust', at: [13, 3], crew: 'kenji', tier: 2,
              intro: ['Squeeze! Release! I’m the Pipette Pixie. I move tiny drops from tube to tube.', 'Use me well and your result is trustworthy. Use me badly and… oops.'],
              q: 'A trustworthy DNA test should…', c: ['use a new tip for each sample, run samples on one gel, and repeat', 'use one tip for all samples to save time', 'test once and stop', 'run each sample on a different day'], a: 0, hint: 'Think about Lab A.',
              more: [{ q: 'A test is repeated and gives the same result. That makes the result more…', c: ['reliable', 'expensive', 'colorful', 'random'], a: 0, hint: 'You can trust it more.' },
                     { q: 'One sample is contaminated. What might you see on the gel?', c: ['Extra bands that don’t belong to the suspect', 'No change at all', 'The gel melts', 'All the bands turn red'], a: 0, hint: 'Someone else’s DNA adds someone else’s bands.' }] }
          ],
          doors: [{ id: 'lab-out', at: [7, 10], exit: true, look: 'doorway', name: 'back outside', after: true, locked: 'The case isn’t solved in here yet. Finish the lab work first.' }]
        }
      },
      inside: {
        name: 'the police station', map: 'policestation', start: [8, 10], wash: [0x5aa9ff, 0.05],
        enterLine: 'The police station. The gel result points to suspect 3. Talk to me before you do anything.', enterCrew: 'pip',
        props: [{ kind: 'lineup', at: [6, 1] }, { kind: 'corkboard', at: [13, 1] }],
        people: [
          { crew: 'pip', at: [4, 9], facing: 'right',
            lines: ['Suspect 3 is Finn Marlow, a fisherman. His DNA matches the glove in every band. Case closed?', 'Not so fast. Finn says he was out at sea all night, and the harbor log agrees.', 'And look who’s sitting in the holding cell: his identical twin brother, Flynn.', 'Check the line-up against the witness, then work out what DNA can and can’t tell us about twins.'] },
          { crew: 'oldsaw', at: [12, 9], facing: 'left',
            lines: ['I’m the witness! Old Saw, ship’s cook. Red curly hair, freckles, three big sneezes under the streetlight. I’d swear to it.', 'I brought donuts. Police stations run on donuts. And evidence.', 'Funny thing about those Marlow boys. Their dad sneezes in bright light too. Runs in the family.'] }
        ],
        things: [
          { id: 's1', at: [6, 3], look: 'sus1', name: 'Suspect 1: Captain Barnacle', lines: ['SUSPECT 1: Captain Barnacle, harbor master.', 'Straight grey hair. No freckles. Doesn’t sneeze in bright light.', '“I was asleep. I always am at 11:40. Ask my parrot.”'] },
          { id: 's2', at: [7, 3], look: 'sus2', name: 'Suspect 2: Coral Reyes', lines: ['SUSPECT 2: Coral Reyes, owner of Pearl & Co.', 'Curly black hair. No freckles.', '“Why would I rob my own shop? The insurance? …Forget I said that.”'] },
          { id: 's3', at: [8, 3], look: 'sus3', name: 'Suspect 3: Finn Marlow', lines: ['SUSPECT 3: Finn Marlow, fisherman.', 'Red curly hair, freckles. Sneezes in bright light.', '“I was out on my boat all night! Check the harbor log!”'] },
          { id: 's4', at: [9, 3], look: 'sus4', name: 'Suspect 4: Professor Gull', lines: ['SUSPECT 4: Professor Gull, bird scientist.', 'Straight brown hair. Wears sunglasses at night.', '“The Echo Pearl? I was watching owls. Owls have alibis too, you know.”'] },
          { id: 's3b', at: [15, 7], look: 'sus3b', name: 'Flynn Marlow, in the holding cell', lines: ['FLYNN MARLOW, Finn’s identical twin brother.', 'Red curly hair, freckles. Sneezes in bright light. Looks exactly like Finn.', '“A voice in the fog told me the Pearl would make me rich. It sounded like… me.”'] },
          { id: 'log', at: [2, 6], look: 'note', name: 'The harbor log', lines: ['HARBOR LOG, last night: 9:00 pm, the boat SALTY FINN goes out. Skipper: F. Marlow. Back at 6:00 am.', 'Which F. Marlow? The log just says F.'] },
          { id: 'printcard', at: [15, 4], look: 'note', name: 'A fingerprint card', lines: ['FINGERPRINT CARD. Prints from the broken glass at Pearl & Co.', 'Compared with Finn: NO MATCH. Compared with Flynn: MATCH.', 'A note in red: “Identical twins share their DNA, but NOT their fingerprints. Fingerprints form in the womb, and each baby’s are different.”'] },
          { id: 'donuts', at: [2, 3], look: 'donuts', name: 'A box of donuts', lines: ['A box of donuts from Old Saw. One is missing.', 'There are crumbs on the desk. And a tiny trail of sprinkles leading to Pip.', 'You decide not to run a DNA test on the sprinkles.'] }
        ],
        glass: [[1, 1], [16, 1], [16, 10], [1, 10]],
        potions: [[11, 4]],
        missions: [
          { id: 'traits', kind: 'evidence', at: [4, 5], station: 'board', crew: 'pip', topic: 'Trait evidence',
            title: 'Trait evidence', prompt: 'Compare the witness with the line-up. The witness can only see phenotypes.',
            table: { caption: 'The line-up', head: ['', 'Hair', 'Freckles', 'Sneezes in bright light'], rows: [['The thief (witness)', 'red, curly', 'yes', 'yes, three times'], ['Suspect 1', 'grey, straight', 'no', 'no'], ['Suspect 2', 'black, curly', 'no', 'no'], ['Suspect 3: Finn', 'red, curly', 'yes', 'yes'], ['Suspect 4', 'brown, straight', 'no', 'no'], ['Flynn (Finn’s twin)', 'red, curly', 'yes', 'yes']] },
            qs: [
              { q: 'Which people fit everything the witness saw?', c: ['Finn and Flynn', 'Only Finn', 'Suspects 1 and 2', 'Nobody'], a: 0, hint: 'Check every column for each row.' },
              { q: 'Why can’t traits alone prove who the thief was?', c: ['Many people share the same phenotype', 'Traits change every day', 'Witnesses can see genotypes', 'Hair color isn’t a trait'], a: 0, hint: 'How many people on Earth have red curly hair?' },
              { q: 'Finn, Flynn and their father all sneeze in bright light. What does that suggest?', c: ['The trait is inherited, passed down in their genes', 'Sneezing is contagious', 'It proves they are all thieves', 'Bright light changes DNA'], a: 0, hint: 'It runs in the family.' }
            ],
            makes: 'Trait report' },
          { id: 'twins', kind: 'evidence', at: [12, 5], station: 'gelbox', crew: 'pip', topic: 'Identical twins', requires: 'Trait report', locked: ['Check the trait evidence on the board first.'],
            title: 'The twin problem', prompt: 'Kenji ran Flynn’s DNA as well. Here are the glove, Finn and Flynn on one gel.',
            gel: { rows: 8, lanes: [{ label: 'Glove', bands: [1, 3, 4, 6, 8] }, { label: 'Finn', bands: [1, 3, 4, 6, 8] }, { label: 'Flynn', bands: [1, 3, 4, 6, 8], col: '#b98cf0' }] },
            qs: [
              { q: 'Finn’s and Flynn’s bands are exactly the same. Why?', c: ['They are identical twins from one fertilized egg', 'The lab made a mistake', 'They live in the same house', 'All brothers have the same DNA'], a: 0, hint: 'One egg split in two.' },
              { q: 'So what can the DNA from the glove tell us?', c: ['It came from Finn OR Flynn, but not which one', 'It was definitely Finn', 'It was definitely Flynn', 'Nothing at all'], a: 0, hint: 'Same DNA fingerprint, two people.' },
              { q: 'Which other evidence can tell the twins apart?', c: ['The real fingerprints on the glass and the harbor log', 'Their hair color', 'Their phenotypes', 'Another DNA test'], a: 0, hint: 'Check the fingerprint card. Identical twins have different fingerprints.' },
              { q: 'The fingerprints match Flynn, not Finn. What is the best conclusion?', c: ['Flynn is most likely the thief: DNA narrowed it to the twins, the fingerprints picked one', 'Finn is the thief because his DNA matched first', 'Both twins did it', 'DNA evidence is useless'], a: 0, hint: 'Put all the evidence together.' }
            ],
            makes: 'Case closed' }
        ],
        stops: [
          { id: 'q8', at: [2, 9], requires: 'Case closed', title: 'Logbook stop (like worksheet Q8): who took the Pearl?', minSeconds: 30, minChars: 70,
            task: 'Use the gel, the trait evidence, the fingerprint card and the harbor log.',
            ask: 'Who took the Echo Pearl? Justify your judgment with the DNA evidence and one other piece of evidence, and say what limits how sure you can be.',
            frame: 'I think ___ took the Pearl because the DNA ___. The ___ also shows ___. I can’t be completely sure because ___.' },
          { id: 'q10', at: [15, 10], requires: 'Case closed', title: 'Logbook stop (worksheet Q10): case-file notes', minSeconds: 30, minChars: 70,
            task: 'These notes become panel 1 of your case-file poster next lesson.',
            ask: 'Summarize how DNA fingerprinting helped solve this case, and give two limits of DNA evidence. Which limit matters most in a real court? Why?',
            frame: 'Scientists use DNA fingerprinting to solve crimes by ___. One limit is ___. Another is ___. The one that matters most is ___ because ___.' }
        ],
        fog: [
          { name: 'Alibi Ghost', kind: 'cloudling', elem: 'shade', at: [14, 9], crew: 'pip', tier: 2,
            intro: ['Wooo. I’m the Alibi Ghost. I was somewhere else at the time. Probably.', 'DNA says I was here. But WHEN?'],
            q: 'Finn’s DNA is on a glove at the shop. Finn says he visited the shop last week. What does the DNA prove?', c: ['Only that his cells got onto the glove, not when', 'That he robbed the shop last night', 'That he is lying', 'Nothing: gloves don’t hold DNA'], a: 0, hint: 'DNA has no clock.',
            more: [{ q: 'An alibi is…', c: ['evidence that a person was somewhere else when the crime happened', 'a kind of DNA', 'a fingerprint', 'a type of gel'], a: 0, hint: 'Like the harbor log for one of the twins.' },
                   { q: 'Coral owns Pearl & Co. Her DNA is all over the shop. Is that suspicious?', c: ['No: it’s her shop, so her cells are expected there', 'Yes: it proves she did it', 'Yes: DNA only appears at crimes', 'No: shop owners have no DNA'], a: 0, hint: 'Where would you expect to find her DNA anyway?' }] },
          { name: 'Copycat', kind: 'chromo', elem: 'mind', at: [3, 7], crew: 'pip', tier: 2,
            intro: ['Meow-meow. I’m Copycat. Copy-cat. Copy… you get it.', 'Same as you, same as you. Let’s see if you can tell us apart.'],
            q: 'Which two people have the same DNA fingerprint?', c: ['Identical twins', 'A mother and her baby', 'A brother and a sister', 'Non-identical twins'], a: 0, hint: 'From one fertilized egg.',
            more: [{ q: 'A mother and her baby share…', c: ['about half their DNA bands', 'all their DNA bands', 'none of their DNA bands', 'only the biggest band'], a: 0, hint: 'The other half comes from the father.' },
                   { q: 'Do identical twins have the same real fingerprints (from their fingers)?', c: ['No: fingerprints form in the womb and each baby’s are different', 'Yes, exactly the same', 'Only on the left hand', 'Twins have no fingerprints'], a: 0, hint: 'Check the fingerprint card.' }] }
        ],
        doors: [{ id: 'station-out', at: [8, 11], exit: true, look: 'doorway', name: 'back outside' }]
      },
      boss: { name: 'The Mimic', at: [8, 6], inside: true, crew: 'pip',
        intro: ['Hssss. I am the Mimic, the fog that copies voices. I whispered to Flynn in his own voice and he did the rest.', 'You cannot copy DNA by talking. But you can twist what it means. Answer me, detective.'],
        q: 'The DNA from the glove matches Finn in every band. Why isn’t that enough to convict Finn?', c: ['His identical twin Flynn has the same DNA fingerprint', 'DNA matches are never correct', 'He has red hair', 'The gel was too small'], a: 0, hint: 'Who else has exactly the same bands?',
        more: [{ q: 'Which is NOT a limit of DNA evidence?', c: ['Almost everyone’s DNA is unique', 'Identical twins share DNA', 'Samples can be contaminated', 'DNA can’t show when it got there'], a: 0, hint: 'One of these is why DNA evidence WORKS.' },
               { q: 'A witness describes red curly hair. That tells the police the thief’s…', c: ['phenotype', 'genotype', 'DNA fingerprint', 'blood type'], a: 0, hint: 'What you can see.' },
               { q: 'Best detective work uses…', c: ['DNA plus other evidence: traits, fingerprints, times, alibis', 'DNA alone', 'only what witnesses say', 'whoever looks guilty'], a: 0, hint: 'Each kind of evidence has limits. Together they’re stronger.' },
               { q: 'Should DNA evidence alone be enough to convict someone?', c: ['No: it can point to a person, but twins, contamination and timing mean it needs other evidence', 'Yes, always', 'Yes, unless it’s raining', 'No: DNA is never used in court'], a: 0, hint: 'Think about everything that went wrong in this case.' }] }
    }
  ]
};
