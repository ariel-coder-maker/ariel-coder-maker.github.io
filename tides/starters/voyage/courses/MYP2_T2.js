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
      id: 'L04', lessons: '4', name: 'the Shrink Lab', theme: 'cell', map: 'harbour', start: [15, 17],
      brief: 'Mitosis makes two daughter cells with the same chromosomes as the parent cell: for growth and repair. Meiosis makes gametes (sperm and egg) with half the chromosomes, and every gamete is different. A Punnett square uses the gametes of two parents to predict the alleles their offspring could have.',
      words: ['mitosis', 'sister chromatid', 'centromere', 'meiosis', 'gamete', 'homozygous', 'heterozygous', 'genetic variation', 'Punnett square'],
      pages: 'Sciences textbook, chapter 3, pages 80–87',
      reading: { title: 'Two ways a cell divides', minSeconds: 45, paras: [
        'You began as ONE cell. Now you have about 30 trillion. They came from cell division.',
        'Mitosis first. In interphase the cell copies its DNA, so each chromosome becomes two sister chromatids joined at the centromere. Then come four phases: prophase (the chromosomes get short and thick), metaphase (they line up across the middle), anaphase (centrioles pull the sister chromatids to opposite ends) and telophase (two nuclei form and the cell pinches in two).',
        'The result of mitosis: two daughter cells with the SAME chromosomes as the parent cell. That is how you grow and how a cut heals.',
        'Meiosis is different. It makes gametes: sperm and egg cells. Each gamete gets only HALF the chromosomes, one from each pair. A human body cell has 46 chromosomes; a gamete has 23. When a sperm and an egg join, the new cell has 46 again.',
        'Every gamete is different, because each one gets a different mix of the chromosomes. That is genetic variation, and it is why brothers and sisters are not identical.',
        'Each gene comes in versions called alleles, like B and b. Two of the same (BB or bb) is homozygous. Two different (Bb) is heterozygous. A Punnett square puts one parent’s gametes across the top and the other parent’s down the side, then fills in the boxes to show which alleles the offspring could have.'
      ], source: 'Lessons 3 and 4 · Sciences textbook, chapter 3' },
      palQ: { q: 'Fizz is made of cells too. Which kind of cell division makes Fizz’s body grow bigger?', c: ['Mitosis', 'Meiosis', 'Neither', 'Both, equally'], a: 0, hint: 'Growth needs new cells that are the same as the old ones.' },
      people: [
        { crew: 'kenji', at: [15, 14], facing: 'down', briefing: true,
          lines: ['Welcome to the Shrink Lab. I’m the lab tech.', 'Something is wrong inside our sample cell: the phase monsters have escaped from their phases and are wandering about.', 'Read the logbook first. Then go into the lab, step onto the microscope stage, and shrink down to cell size.'] },
        { crew: 'pip', at: [6, 9], facing: 'right',
          lines: ['I went in yesterday. The monsters in there are HUGE when you’re that small.', 'Each one drops a phase card when you beat it. Put the cards in order at the sorting door.', 'The garden out the back is for the meiosis bit. Gametes and Punnett squares.'] }
      ],
      pal: [8, 11],
      props: [{ kind: 'microscope', at: [12, 4] }, { kind: 'bush', at: [26, 9] }, { kind: 'bush', at: [20, 13] }],
      things: [
        { id: 'gardensign', at: [19, 11], look: 'board', name: 'Garden sign', lines: ['PEA GARDEN. Purple-flower and white-flower plants.', 'Gene for flower colour: allele B or allele b.'] }
      ],
      glass: [[4, 8], [27, 11], [11, 14], [22, 14], [16, 3]],
      potions: [[7, 13]],
      missions: [
        { id: 'gametes', kind: 'punnett', gametes: true, at: [21, 12], station: 'beacon', crew: 'kenji',
          title: 'Fill the gamete baskets', p1: 'Bb', p2: 'bb',
          prompt: 'Meiosis splits each pair, so every gamete gets just ONE allele of this gene. Fill in the two gametes each parent plant can make.',
          hint: 'Parent 1 is Bb. Split the pair: one gamete gets B, the other gets b.',
          then: { q: 'Parent 2 is bb. Which word describes it?', c: ['homozygous', 'heterozygous', 'a gamete', 'a phenotype'], a: 0, hint: 'Two of the SAME allele.' },
          makes: 'Gamete baskets' },
        { id: 'square', kind: 'punnett', at: [23, 10], station: 'forge', crew: 'kenji',
          title: 'Your first Punnett square', p1: 'Bb', p2: 'Bb', given: [0, 3],
          prompt: 'Two Bb pea plants. Their gametes are across the top and down the side. Two boxes are done for you; fill in the other two.',
          hint: 'Each box gets the allele above it AND the allele beside it. B with b is written Bb.',
          then: { q: 'How many of the 4 boxes are heterozygous (Bb)?', c: ['2 of 4', '1 of 4', '3 of 4', '4 of 4'], a: 0, hint: 'Count the boxes with one B and one b.' },
          makes: 'Punnett square' }
      ],
      stops: [
        { id: 'compare', at: [19, 9], title: 'Logbook stop: mitosis or meiosis?', minSeconds: 30, minChars: 40,
          task: 'Think first, then write. Use the sentence frame if it helps.',
          ask: 'Compare mitosis and meiosis. How many cells does each make, and how do they compare with the parent cell?',
          frame: 'Mitosis produces ___ cells, but meiosis produces ___ cells.' }
      ],
      fog: [
        { name: 'Gamete Gnat', kind: 'chromo', at: [5, 12], crew: 'pip', story: 'I’m a gamete. Half the chromosomes, twice the attitude.', q: 'A human body cell has 46 chromosomes. How many does a human gamete have?', c: ['23', '46', '92', '12'], a: 0, hint: 'Meiosis gives each gamete half.' },
        { name: 'Sibling Sprite', kind: 'cellblob', at: [25, 8], crew: 'kenji', story: 'My brother and I have the same parents. So why does he look nothing like me?', q: 'Why are brothers and sisters not identical?', c: ['Each one came from different gametes with a different mix of chromosomes', 'They have different numbers of chromosomes', 'Mitosis made them', 'Only one of them has DNA'], a: 0, hint: 'Every gamete is different. Why?' }
      ],
      doors: [
        { id: 'lab-door', at: [9, 5], out: [9, 6], enter: 'lab', look: 'none', name: 'the Shrink Lab' }
      ],
      rooms: {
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
            { id: 'shrink', at: [6, 3], out: [6, 4], enter: true, look: 'none', name: 'the microscope stage' }
          ]
        }
      },
      inside: {
        name: 'the inside of a cell', map: 'cell', start: [2, 18],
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
          { name: 'Inny the Interphase', kind: 'chromo', drops: 'I', at: [4, 12], crew: 'mira', story: 'Everyone thinks I’m resting. I’m NOT. I’ve been copying every chromosome in this nucleus all day!', q: 'What happens to the DNA in interphase?', c: ['It is copied', 'It is split into gametes', 'It leaves the cell', 'It is destroyed'], a: 0, hint: 'Before a cell can split in two, it needs two of everything.' },
          { name: 'Pro the Prophase', kind: 'chromo', drops: 'P', at: [5, 4], crew: 'mira', story: 'Look at me! Short and thick at last. Two copies of me, joined in the middle.', q: 'The two identical copies of a copied chromosome are called…', c: ['sister chromatids', 'gametes', 'alleles', 'daughter cells'], a: 0, hint: 'Sisters: identical, and joined at the centromere.' },
          { name: 'Meta the Metaphase', kind: 'chromo', drops: 'M', at: [16, 4], crew: 'pip', story: 'Line UP! Across the middle! Everybody! Single file!', q: 'In which phase do the chromosomes line up across the middle of the cell?', c: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase'], a: 0, hint: 'M for middle.' },
          { name: 'Ana the Anaphase', kind: 'chromo', drops: 'A', at: [25, 8], crew: 'pip', story: 'They pulled me away from my sister chromatid. We were exactly the same, and now she’s at the other end of the cell. I miss her.', q: 'In anaphase, what pulls the sister chromatids to opposite ends of the cell?', c: ['The centrioles at each end', 'The nucleus', 'The gametes', 'Nothing: they float apart'], a: 0, hint: 'Something sits at each end of the cell and pulls.' },
          { name: 'Telo the Telophase', kind: 'chromo', drops: 'T', at: [24, 13], crew: 'mira', story: 'Two new nuclei. Two new homes. Then this whole cell pinches in two. Somebody has to do it.', q: 'What forms in telophase?', c: ['Two nuclei, then two daughter cells', 'Four gametes', 'One giant nucleus', 'A new chromosome'], a: 0, hint: 'The cell is almost finished: one becomes two.' }
        ]
      },
      boss: { name: 'The Half-Set Hydra', at: [15, 11], crew: 'kenji', q: 'Which kind of cell division makes gametes, each with half the chromosomes and each one different?', c: ['Meiosis', 'Mitosis', 'Interphase', 'Binary fission'], a: 0, hint: 'Mitosis copies. The other one halves and mixes.' }
    }
  ]
};
