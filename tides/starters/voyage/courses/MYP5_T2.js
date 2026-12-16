/* Tides of Inquiry voyage · MYP 5 Sciences (grade 10) · Term 2: Coded to Continue (inheritance and Earth's place in the Universe).
   Open it with ?course=MYP5_T2. Same island parts as courses/MYP4_T2.js (the key is at the top of that file).

   The Shrink Lab is shared with MYP 2 (courses/MYP2_T2.js): same maps and places, different words and harder questions.
   Vocabulary comes from the grade 10 lessons 1–4 (school_data/exports/materials/MYP5_T2/vocab and the unit plan):
   diploid, haploid, tetrad, chiasma, crossing over, cytokinesis, allele, dominant, recessive, Punnett grid. */
window.VOYAGE = {
  id: 'myp5-t2', grade: 5,
  course: 'MYP 5 Sciences',
  world: 'Coded to Continue · Inheritance',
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
        {"topic": "Cell division", "q": "A diploid cell has…", "c": ["two sets of chromosomes", "one set of chromosomes", "no chromosomes", "four sets"], "a": 0, "hint": "Di = two."},
        {"topic": "Cell division", "q": "Meiosis produces…", "c": ["four different haploid cells", "two identical diploid cells", "one diploid cell", "four identical diploid cells"], "a": 0, "hint": "Gametes: half and different."},
        {"topic": "Genetics", "q": "A Pp plant is crossed with a pp plant. What fraction of offspring are predicted to be white?", "c": ["1 in 2", "1 in 4", "3 in 4", "None"], "a": 0, "hint": "Half the boxes are pp."},
        {"topic": "Genetics", "q": "An organism shows the recessive phenotype. Its genotype must be…", "c": ["homozygous recessive", "heterozygous", "homozygous dominant", "impossible to tell"], "a": 0, "hint": "Recessive only shows with two copies."},
        {"topic": "Genetics", "q": "Two Pp parents have only 4 offspring and all are purple. This shows that…", "c": ["small samples rarely match the predicted ratio exactly", "the 3:1 prediction is wrong", "white is dominant", "the parents were pp"], "a": 0, "hint": "Probability needs big numbers."},
        {"topic": "Cell division", "q": "Crossing over happens between…", "c": ["homologous chromosomes in meiosis", "sister chromatids in mitosis", "two gametes", "two different cells"], "a": 0, "hint": "At a chiasma, in a tetrad."}
      ],
      brief: 'Mitosis: one diploid cell makes two identical diploid cells, for growth and repair. Meiosis: homologous pairs cross over and separate, then the chromatids separate, giving four different haploid gametes. Two gametes make a diploid zygote. A Punnett grid crosses the parents’ gametes to predict genotype and phenotype ratios; a small sample rarely matches the prediction exactly.',
      words: ['diploid', 'haploid', 'tetrad', 'chiasma', 'crossing over', 'cytokinesis', 'allele', 'dominant', 'recessive', 'homozygous', 'heterozygous', 'genotype', 'phenotype', 'Punnett grid'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 9, pages 238–251',
      reading: { title: 'From one cell to the next generation', minSeconds: 60, paras: [
        'Mitosis keeps the chromosome number. In interphase the DNA is copied, so each chromosome is two sister chromatids. In prophase the nuclear membrane breaks down and the chromosomes condense. In metaphase they line up singly on the equator. In anaphase spindle fibres pull the sister chromatids to opposite poles. Telophase builds two nuclei, and cytokinesis divides the cytoplasm. Result: two identical diploid (2n) cells, for growth and repair.',
        'Meiosis halves it. In meiosis I the homologous chromosomes pair up side by side as a tetrad and swap sections at a chiasma: crossing over. Then the PAIRS are pulled apart, so the number halves. In meiosis II the sister chromatids are pulled apart. Result: four haploid (n) gametes, all genetically different.',
        'Two haploid gametes join at fertilisation to make a diploid zygote. That is why a human sperm and egg carry 23 chromosomes each, not 46.',
        'Alleles are versions of a gene. A dominant allele (P) is expressed with one copy; a recessive allele (p) only with two. PP and pp are homozygous; Pp is heterozygous. The genotype is the alleles; the phenotype is the trait you see.',
        'A Punnett grid puts one parent’s gametes across the top and the other’s down the side. For Pp × Pp the grid gives PP, Pp, Pp, pp: a 1:2:1 genotype ratio and a 3:1 phenotype ratio.',
        'A grid predicts probabilities, not exact counts. Toss a coin 10 times and you rarely get exactly 5 heads; with 1000 tosses you get close to half. Small families, like small samples, often miss the predicted ratio. And if one phenotype survives better, its allele becomes more common in the population each generation: its allele frequency rises.'
      ], source: 'Lessons 3 and 4 · Sciences MYP 4 and 5, chapter 9' },
      palQ: { q: 'Fizz wants to know: Fizz’s body cells are diploid. What does that mean?', c: ['Two sets of chromosomes (2n)', 'One set of chromosomes (n)', 'No chromosomes', 'Four sets of chromosomes'], a: 0, hint: 'Di- means two.' },
      people: [
        { crew: 'kenji', at: [15, 14], facing: 'down', briefing: true,
          lines: ['Welcome to the Shrink Lab. I run the microscopes.', 'The phase monsters inside our sample cell have broken out of their phases. A couple of meiosis monsters got in too.', 'Read the logbook first. Then go into the lab, step onto the microscope stage, and shrink down.', 'The cell is your lesson 3 review: mitosis and meiosis. Build the mitosis model, then come back out to the pea garden for today’s lesson, Mendel and Punnett grids.'] },
        { crew: 'pip', at: [6, 9], facing: 'right',
          lines: ['Each mitosis monster drops a phase card. The sorting door wants them in order.', 'The pea garden out the back is where the Punnett grids are. The gardener swears her plants follow the maths. Mostly.'] }
      ],
      pal: [8, 11],
      // swim-only places (Dillon, 9 Dec 2026), same layout as MYP 2's Shrink Lab: an islet and a whirlpool down to the grotto
      size: [30, 24],
      stamp: [{ at: [20, 18], rows: [
        '  ----  ',
        ' -....- ',
        '-..,,..-',
        '-.,,F,.-',
        ' -....- ',
        '  ----  '] }],
      challenges: [
        { sp: 'peapod', kind: 'peapod', name: 'Podling', at: [25, 13], crew: 'kenji', requires: 'Mitosis model', topic: 'Genetics words',
          intro: ['✊ I’m Podling. Every pea in my pod has a different genotype, and I know every one of them.', 'Beat me in a battle and I’ll join your crew. Ready?'],
          joinLine: 'Dominant in battle, recessive in nothing. Let’s go!',
          q: 'A pea plant is Pp. P (purple) is dominant to p (white). What is its phenotype?', c: ['Purple', 'White', 'Pale purple', 'Pp'], a: 0, hint: 'One dominant allele is enough to show.',
          more: [{ q: 'Which genotype is homozygous recessive?', c: ['pp', 'PP', 'Pp', 'P'], a: 0, hint: 'Two copies of the recessive allele.' },
                 { q: 'Pp × Pp: what fraction of the offspring are predicted to be white?', c: ['1 in 4', '2 in 4', '3 in 4', 'None'], a: 0, hint: 'Only pp is white.' },
                 { q: 'A gamete is haploid. That means it has…', c: ['one set of chromosomes', 'two sets of chromosomes', 'no chromosomes', 'four sets of chromosomes'], a: 0, hint: 'Half of diploid.' },
                 { q: 'Which word describes the alleles an organism has, like Pp?', c: ['Genotype', 'Phenotype', 'Haploid', 'Chiasma'], a: 0, hint: 'Geno = genes. Pheno = what shows.' }] },
        { sp: 'tidepup', kind: 'tidepup', name: 'Tidepup', at: [6, 15], crew: 'pip', topic: 'Cell division (review)',
          intro: ['✊ Splash! I’m Tidepup. I started as one diploid zygote, like you.', 'Beat me and I’ll carry you across the sea. There’s an islet out there, and a whirlpool that goes all the way down.'],
          joinLine: 'Hop on! Walk into the water and I’ll swim you anywhere.',
          q: 'Mitosis makes two daughter cells that are…', c: ['diploid and identical to the parent', 'haploid and all different', 'haploid and identical', 'diploid and all different'], a: 0, hint: 'Mitosis is for growth and repair: exact copies.',
          more: [{ q: 'Where do homologous chromosomes swap pieces during crossing over?', c: ['At a chiasma', 'At the cell wall', 'At the centrosome', 'In the cytoplasm'], a: 0, hint: 'The point where the chromatids cross.' },
                 { q: 'A tetrad is…', c: ['a homologous pair, four chromatids together', 'four cells after meiosis', 'a type of allele', 'a Punnett grid'], a: 0, hint: 'Tetra = four: four chromatids.' },
                 { q: 'Which step splits the cytoplasm at the very end of cell division?', c: ['Cytokinesis', 'Crossing over', 'Interphase', 'Fertilisation'], a: 0, hint: 'Cyto = cell, kinesis = movement.' }] }
      ],
      props: [{ kind: 'microscope', at: [12, 4] }, { kind: 'bush', at: [26, 9] }, { kind: 'peas', at: [20, 9] }, { kind: 'peas', at: [21, 9] }, { kind: 'peas', at: [22, 9] }, { kind: 'peas', at: [19, 13] }, { kind: 'peas', at: [20, 13] }, { kind: 'peas', at: [22, 13] }, { kind: 'peas', at: [23, 13] }],
      things: [
        { id: 'gardensign', at: [19, 11], look: 'board', name: 'Garden sign', lines: ['PEA GARDEN. Flower colour: P (purple) is dominant to p (white).', 'Scribbled underneath: “Last year 4 seeds from two purple parents gave 4 purple plants. Does that prove anything?”'] }
      ],
      glass: [[4, 8], [27, 11], [11, 14], [22, 14], [16, 3], [22, 20], [25, 21]],
      potions: [[7, 13], [24, 19]],
      missions: [
        { id: 'cross', kind: 'punnett', at: [23, 10], station: 'forge', crew: 'kenji', requires: 'Mitosis model', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'],
          title: 'Cross two purple plants', p1: 'Pp', p2: 'Pp', key: { P: 'purple (dominant)', p: 'white (recessive)' },
          prompt: 'Both parents are heterozygous purple plants (Pp). Build the Punnett grid.',
          hint: 'Each box takes the allele above it and the allele beside it. Write the dominant allele first: Pp, not pP.',
          then: { q: 'What phenotype ratio does this grid predict?', c: ['3 purple : 1 white', '1 purple : 1 white', '1 purple : 2 white', 'all purple'], a: 0, hint: 'Any box with at least one P is purple.' },
          makes: 'Pp × Pp grid' },
        { id: 'testcross', kind: 'punnett', at: [21, 12], station: 'beacon', crew: 'kenji', requires: 'Mitosis model', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'],
          title: 'The test cross', p1: 'Pp', p2: 'pp', key: { P: 'purple', p: 'white' },
          prompt: 'A purple plant could be PP or Pp. Cross it with a white plant (pp). Here’s the grid if the purple parent is Pp.',
          hint: 'Parent 2 can only give p. So every box has a p from the side.',
          then: { q: 'The real offspring were about half white. What was the purple parent’s genotype?', c: ['Pp', 'PP', 'pp', 'You can’t tell from offspring'], a: 0, hint: 'A PP parent can only give P. Could white offspring appear then?' },
          makes: 'Test cross grid' },
        { id: 'seeds', kind: 'vocab', at: [26, 11], station: 'beacon', crew: 'kenji', requires: 'Mitosis model', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'],
          title: 'Label the seed packets', prompt: 'The gardener’s seed packets lost their labels. Tap a word, then the meaning that matches it.', topic: 'Genetics words',
          pairs: [['dominant', 'An allele that shows even with only one copy'], ['recessive', 'An allele that only shows with two copies'], ['genotype', 'The alleles an organism has, like Pp'],
                  ['phenotype', 'The trait you can see, like purple flowers'], ['haploid', 'One set of chromosomes, like a gamete'], ['diploid', 'Two sets of chromosomes, like a body cell'],
                  ['crossing over', 'Homologous chromosomes swap pieces in meiosis']],
          hint: 'Clue words: shows, only with two, alleles, see, one set, two sets, swap.',
          makes: 'Seed packets' },
        { id: 'breeder', kind: 'punnett', at: [18, 12], station: 'forge', crew: 'kenji', requires: 'Mitosis model', locked: ['The garden comes after the cell. Sort the phase cards inside the cell first.'],
          title: 'Pea breeder’s challenge', hint: 'Each box takes the allele above it and the allele beside it. Dominant allele first.',
          key: { P: 'purple', p: 'white' },
          crosses: [{ p1: 'PP', p2: 'pp' }, { p1: 'Pp', p2: 'pp' }, { p1: 'Pp', p2: 'Pp' }, { p1: 'pp', p2: 'Pp' }],
          makes: 'Breeder’s badge' }
      ],
      stops: [
        { id: 'ratios', requires: 'Mitosis model', at: [19, 9], title: 'Logbook stop: prediction vs reality', minSeconds: 30, minChars: 60,
          task: 'Think about the coin practical and the garden sign.',
          ask: 'Two Pp plants have only 4 offspring, and all 4 are purple. Does this disprove the 3:1 prediction? Explain using probability and sample size.',
          frame: 'It does / does not disprove it, because ___. With a bigger sample ___' }
      ],
      fog: [
        { name: 'Allele Imp', requires: 'Mitosis model', kind: 'chromo', at: [5, 12], crew: 'pip', tier: 2, intro: ["I’m the Allele Imp. One copy of me and I show. I don’t need backup.", "Dominant, recessive, genotype, phenotype: get the words right."], more: [{q:  "Purple (P) is dominant over white (p). What colour is a pp plant?", c:  ["White", "Purple", "Pale purple", "You can’t tell"], a:  0, hint:  "Recessive shows only with two copies."}, {q:  "The alleles an organism carries, like Pp, are its…", c:  ["genotype", "phenotype", "gamete", "chromosome number"], a:  0, hint:  "Geno = genes."}], q: 'An allele that is expressed with only one copy is…', c: ['dominant', 'recessive', 'homozygous', 'haploid'], a: 0, hint: 'It dominates.' },
        { name: 'Frequency Phantom', requires: 'Mitosis model', kind: 'cellblob', at: [25, 8], crew: 'kenji', tier: 3, intro: ["The Frequency Phantom. Every winter the white-furred hares survive and the brown ones don’t.", "Watch what happens to my numbers. And watch out: I’m the toughest thing in this garden."], more: [{q:  "Pp × Pp predicts 1 white in 4. A family of four has no white offspring. Why isn’t that surprising?", c:  ["Small samples often miss the predicted ratio", "The grid must be wrong", "The white allele disappeared", "One parent must be PP"], a:  0, hint:  "Think of tossing a coin only four times."}, {q:  "Why does a Punnett grid give probabilities, not exact counts?", c:  ["Each offspring is a separate chance event, like a coin toss", "Grids are only rough drawings", "Alleles change every generation", "Only half of the gametes have DNA"], a:  0, hint:  "Each fertilisation is a new toss."}, {q:  "Which gets closest to exactly half heads?", c:  ["1000 coin tosses", "10 coin tosses", "4 coin tosses", "1 coin toss"], a:  0, hint:  "Bigger samples get closer to the prediction."}], q: 'If one phenotype survives better each generation, what happens to its allele frequency?', c: ['It rises', 'It falls', 'It stays exactly the same', 'It drops to zero'], a: 0, hint: 'Survivors pass their alleles on.' }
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
            { name: 'Mitosis Mussel', bonus: true, kind: 'crab', at: [6, 5], crew: 'pip', tier: 2, intro: ['I split, and split, and split again. Every copy of me is diploid and identical.', 'Know how? Prove it.'],
              q: 'In which phase of mitosis do the chromosomes line up across the middle of the cell?', c: ['Metaphase', 'Prophase', 'Anaphase', 'Telophase'], a: 0, hint: 'M for middle.',
              more: [{ q: 'In which phase are the sister chromatids pulled to opposite poles?', c: ['Anaphase', 'Metaphase', 'Prophase', 'Interphase'], a: 0, hint: 'A for apart.' },
                     { q: 'What is mitosis for?', c: ['Growth and repair', 'Making gametes', 'Crossing over', 'Making haploid cells'], a: 0, hint: 'New cells the same as the old ones.' }] },
            { name: 'Gamete Jelly', bonus: true, kind: 'jelly', at: [15, 7], crew: 'pip', tier: 2, intro: ['I drift about with only one set of chromosomes.', 'Haploid, and proud of it.'],
              q: 'Two haploid gametes join. What do they make?', c: ['A diploid zygote', 'A haploid zygote', 'Four gametes', 'A tetrad'], a: 0, hint: 'One set + one set = two sets.',
              more: [{ q: 'Why are the four gametes from one meiosis all different?', c: ['Crossing over and the way the pairs separate', 'Mitosis makes mistakes', 'They lose all their DNA', 'They are all identical'], a: 0, hint: 'Swapping pieces, then shuffling the pairs.' },
                     { q: 'A human body cell has 46 chromosomes. How many does a human gamete have?', c: ['23', '46', '92', '12'], a: 0, hint: 'Haploid: half.' }] }
          ],
          doors: [{ id: 'grotto-up', at: [10, 12], exit: true, look: 'whirlpool', name: 'the whirlpool back up' }]
        },
        lab: {
          name: 'the Shrink Lab', map: 'room', start: [6, 8],
          enterLine: 'That’s the shrink microscope. Stand in front of the stage and step on.', enterCrew: 'mira',
          props: [{ kind: 'microscope', at: [6, 1] }, { kind: 'shelf', at: [1, 1] }, { kind: 'table', at: [10, 1] }, { kind: 'plant', at: [12, 4] }, { kind: 'table', at: [1, 5] }],
          people: [
            { crew: 'mira', at: [9, 5], facing: 'left',
              lines: ['A human egg cell has 23 chromosomes. A skin cell has 46.', 'So which division made each one? Keep that in mind when you meet the monsters in there.'] }
          ],
          glass: [[2, 8], [12, 8]],
          stops: [
            { id: 'meiosis8', at: [11, 6], title: 'Logbook stop: 2n = 8', minSeconds: 30, minChars: 50,
              task: 'A cell with 2n = 8 goes through meiosis.',
              ask: 'How many chromosomes are in each gamete, and why are the four gametes not identical?',
              frame: 'Each gamete has ___ chromosomes because ___. They differ because ___' }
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
        enterLine: 'We’re inside a diploid cell. The nucleus is that purple dome. Mitosis monsters first, then the meiosis pair at the bottom.', enterCrew: 'pip',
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
            title: 'The sorting door', prompt: 'Put the mitosis phase cards in order.',
            need: ['I', 'P', 'M', 'A', 'T'], ordered: true, orderHint: 'First on the left.',
            hint: 'Copy, condense, equator, poles, two nuclei. Press R to reopen the reading.',
            then: { q: 'A 2n = 4 cell goes through mitosis. How many chromosomes are in each daughter cell?', c: ['4', '2', '8', '1'], a: 0, hint: 'Mitosis keeps the number the same.' },
            makes: 'Mitosis model' }
        ],
        doors: [{ id: 'unshrink', at: [2, 19], out: [2, 18], enter: 'lab', look: 'ladder', name: 'the way back up the microscope' }],
        fog: [
          { name: 'Inny the Interphase', kind: 'chromo', drops: 'I', at: [4, 12], crew: 'mira', tier: 1, intro: ["Inny, the Interphase. Everyone says I’m resting.", "I’ve replicated every DNA molecule in this nucleus. Long thin threads everywhere. Exhausting."], more: [{q:  "Why must interphase come before mitosis?", c:  ["So each daughter cell receives a complete copy of the DNA", "So the cell can become haploid", "So crossing over can happen", "So the nucleus can disappear"], a:  0, hint:  "Two cells, two complete copies."}], q: 'What happens in interphase, before mitosis begins?', c: ['The DNA is copied, making two sister chromatids per chromosome', 'The chromosomes line up on the equator', 'The cell divides into four', 'Crossing over happens'], a: 0, hint: 'The cell needs two of everything before it can split.' },
          { name: 'Pro the Prophase', kind: 'chromo', drops: 'P', at: [5, 4], crew: 'mira', tier: 1, intro: ["Pro, the Prophase. My nuclear membrane just fell apart around me.", "Finally condensed enough for you to see me."], more: [{q:  "In which phase do chromosomes first become visible under a light microscope?", c:  ["Prophase", "Interphase", "Telophase", "Cytokinesis"], a:  0, hint:  "They condense and thicken."}], q: 'Which of these happens in prophase?', c: ['The nuclear membrane breaks down and chromosomes condense', 'Sister chromatids reach the poles', 'Two nuclei form', 'The cytoplasm divides'], a: 0, hint: 'Pro = before. Getting ready.' },
          { name: 'Meta the Metaphase', kind: 'chromo', drops: 'M', at: [16, 4], crew: 'pip', tier: 1, intro: ["Meta, the Metaphase. On the equator. Single file.", "Spindle fibres, grab a centromere each and hold."], more: [{q:  "In metaphase, what attaches to each centromere?", c:  ["Spindle fibres", "The nuclear membrane", "Another gamete", "Ribosomes"], a:  0, hint:  "Meta just gave them an order."}], q: 'In mitosis metaphase, the chromosomes line up…', c: ['singly on the equator', 'in homologous pairs on the equator', 'at the poles', 'inside the nucleus'], a: 0, hint: 'Pairs line up together only in meiosis I.' },
          { name: 'Ana the Anaphase', kind: 'chromo', drops: 'A', at: [25, 8], crew: 'pip', tier: 1, intro: ["I’m Ana, the Anaphase.", "The spindle fibres pulled me from my sister chromatid at the centromere. Identical twins, torn to opposite poles."], more: [{q:  "In anaphase, the spindle fibres pull the chromatids towards…", c:  ["opposite poles of the cell", "the equator", "the nucleus", "the same pole"], a:  0, hint:  "As far apart as possible."}], q: 'What is separated in anaphase of mitosis?', c: ['Sister chromatids', 'Homologous pairs', 'Gametes', 'Nuclei'], a: 0, hint: 'Ana’s story says who she was pulled away from.' },
          { name: 'Telo the Telophase', kind: 'chromo', drops: 'T', at: [24, 13], crew: 'mira', tier: 1, intro: ["Telo, the Telophase. Two nuclear membranes, rebuilt from scratch.", "Two homes. Somebody has to do it."], more: [{q:  "Mitosis produces…", c:  ["two genetically identical diploid cells", "four haploid gametes", "two haploid cells", "one cell with double the chromosomes"], a:  0, hint:  "Growth and repair need exact copies."}], q: 'What happens in telophase?', c: ['Two nuclei form, one at each pole', 'The DNA is copied', 'Chromosomes condense', 'Crossing over'], a: 0, hint: 'Tel- means end.' },
          { name: 'Kinesis', kind: 'cellblob', at: [15, 16], crew: 'kenji', tier: 2, intro: ["Kinesis. Telophase builds the nuclei and takes the credit.", "I do the real work: I split the whole cytoplasm in two."], more: [{q:  "Cytokinesis happens straight after which phase?", c:  ["Telophase", "Prophase", "Metaphase", "Interphase"], a:  0, hint:  "The last phase of mitosis."}, {q:  "What is the result of cytokinesis?", c:  ["Two separate cells, each with its own nucleus", "One cell with two nuclei", "Four gametes", "A tetrad"], a:  0, hint:  "The cytoplasm divides too."}], q: 'What is cytokinesis?', c: ['Division of the cytoplasm into two cells', 'Copying of DNA', 'Pairing of homologous chromosomes', 'Joining of two gametes'], a: 0, hint: 'Cyto = cell. Kinesis = movement.' },
          { name: 'The Crossover Twins', kind: 'chromo', at: [21, 16], crew: 'mira', tier: 3, intro: ["We’re the Crossover Twins. We lay side by side as a tetrad and swapped tips at a chiasma.", "Now we argue about whose DNA is whose.", "Meiosis I is OUR show. Four questions, if you dare."], more: [{q:  "In meiosis I, homologous chromosomes pair up as a…", c:  ["tetrad", "zygote", "gamete", "spindle"], a:  0, hint:  "Tetra- means four chromatids."}, {q:  "The point where chromatids cross over and swap sections is called a…", c:  ["chiasma", "centromere", "pole", "nucleus"], a:  0, hint:  "The Twins told you in their intro."}, {q:  "What is separated in meiosis I?", c:  ["Homologous pairs", "Sister chromatids", "Nuclei", "Gametes"], a:  0, hint:  "Meiosis II separates the sisters."}], q: 'Why does crossing over matter?', c: ['It mixes alleles between homologous chromosomes, so every gamete is different', 'It doubles the chromosome number', 'It repairs damaged DNA', 'It only happens in mitosis'], a: 0, hint: 'Brothers and sisters are not identical. Why?' },
          { name: 'Hal the Haploid', kind: 'chromo', at: [9, 16], crew: 'kenji', tier: 2, intro: ["Hal the Haploid. I used to be part of a diploid cell.", "Now I’m haploid: one set. Half of what I was. Don’t laugh."], more: [{q:  "Meiosis of one diploid cell produces…", c:  ["four haploid gametes, all genetically different", "two identical diploid cells", "four identical diploid cells", "one haploid gamete"], a:  0, hint:  "Two divisions, halved, mixed."}, {q:  "A human gamete is haploid. How many chromosomes does it have?", c:  ["23", "46", "92", "12"], a:  0, hint:  "Half of 46."}], q: 'Why must gametes be haploid?', c: ['So that two gametes make a diploid zygote, not double the number', 'So they can divide by mitosis', 'Because they have no DNA', 'So that they are identical'], a: 0, hint: 'Sperm 46 + egg 46 = 92? Why not?' }
        ]
      },
      boss: { name: 'The Pea Baron', at: [15, 11], crew: 'kenji', q: 'Two purple pea plants have about 1 white offspring in every 4. What are the parents’ genotypes?', c: ['Pp and Pp', 'PP and pp', 'PP and Pp', 'pp and pp'], a: 0, hint: 'White needs pp, so both parents must carry p.', intro: ["I am the Pea Baron. Every pea in this garden is mine.", "Answer five questions on inheritance, or my peas stay a mystery forever."], more: [{q:  "What genotype ratio does Pp × Pp give?", c:  ["1 PP : 2 Pp : 1 pp", "3 PP : 1 pp", "1 PP : 1 pp", "All Pp"], a:  0, hint:  "Count each genotype in the four boxes."}, {q:  "Which genotype is heterozygous?", c:  ["Pp", "PP", "pp", "P"], a:  0, hint:  "Two different alleles."}, {q:  "A recessive allele is only expressed when…", c:  ["the organism has two copies of it", "there is one copy of it", "there is a dominant allele too", "the organism is haploid"], a:  0, hint:  "Think pp."}, {q:  "Two haploid gametes join at fertilisation. The result is a…", c:  ["diploid zygote", "haploid zygote", "tetrad", "chiasma"], a:  0, hint:  "n + n = ?"}] }
    },
    {
      // Pea Garden mini island (Dillon, 10 Dec 2026): the genetics crosses on their own, open from the start,
      // so a class can jump straight in for review. Played in lesson 5 as a review of lesson 4 (Dillon, 11 Dec 2026).
      id: 'G04', lessons: '5', uses: { 5: 'review' }, open: true, mini: true, name: 'the Pea Garden', map: 'garden', start: [15, 16],
      quiz: [
        {"topic": "Genetics", "q": "PP × pp. What are all the offspring?", "c": ["Pp, purple", "pp, white", "PP, purple", "Half purple, half white"], "a": 0, "hint": "P from one side, p from the other."},
        {"topic": "Genetics", "q": "A purple plant has the genotype Pp. Its phenotype is…", "c": ["purple", "white", "pale purple", "Pp"], "a": 0, "hint": "Phenotype = what you see. P is dominant."},
        {"topic": "Genetics", "q": "Pp × pp predicts what phenotype ratio?", "c": ["1 purple : 1 white", "3 purple : 1 white", "all purple", "all white"], "a": 0, "hint": "Half the boxes are Pp, half pp."},
        {"topic": "Genetics", "q": "Which genotype is homozygous dominant?", "c": ["PP", "Pp", "pp", "P"], "a": 0, "hint": "Two of the same, both capitals."},
        {"topic": "Cell division", "q": "A gamete is haploid. That means it has…", "c": ["one set of chromosomes", "two sets of chromosomes", "no chromosomes", "four sets"], "a": 0, "hint": "n, not 2n."},
        {"topic": "Genetics", "q": "Why do we cross an unknown purple plant with a white (pp) plant?", "c": ["White offspring show the purple parent carries p", "White plants grow faster", "pp makes every offspring purple", "It changes the purple plant’s genotype"], "a": 0, "hint": "That is the test cross."}
      ],
      brief: 'A dominant allele (P) shows with one copy; a recessive allele (p) only with two. PP and pp are homozygous, Pp is heterozygous. The genotype is the alleles; the phenotype is what you see. Meiosis gives haploid gametes with one allele each. A Punnett grid crosses the parents’ gametes to predict genotype and phenotype ratios. A test cross with pp shows whether a purple plant is PP or Pp.',
      words: ['allele', 'dominant', 'recessive', 'homozygous', 'heterozygous', 'genotype', 'phenotype', 'haploid', 'diploid', 'Punnett grid', 'test cross'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 9, pages 246–251',
      reading: { title: 'Crosses in the pea garden', minSeconds: 45, paras: [
        'Flower colour in these peas is one gene with two alleles. P (purple) is dominant: one copy is enough to show. p (white) is recessive: it only shows in a pp plant.',
        'The genotype is the pair of alleles (PP, Pp or pp). The phenotype is what you see (purple or white). PP and pp are homozygous; Pp is heterozygous.',
        'Body cells are diploid (2n), so they carry two alleles. Meiosis makes haploid (n) gametes with ONE allele each. A Pp plant makes P gametes and p gametes in equal numbers.',
        'A Punnett grid puts one parent’s gametes across the top and the other’s down the side. Pp × Pp gives PP, Pp, Pp, pp: a 1:2:1 genotype ratio and a 3:1 phenotype ratio.',
        'A purple plant could be PP or Pp. Cross it with pp: if any offspring are white, the purple parent must be Pp. That is a test cross. Remember the grid gives probabilities, so small samples can miss the ratio.'
      ], source: 'Lesson 4 review · Sciences MYP 4 and 5, chapter 9' },
      palQ: { q: 'Fizz is Pp for a spotty gene, and spots (P) are dominant. Does Fizz have spots?', c: ['Yes, one dominant allele is enough', 'No, it needs PP', 'Only half of Fizz', 'You can’t tell'], a: 0, hint: 'Dominant shows with one copy.' },
      people: [
        { crew: 'kenji', at: [17, 14], facing: 'left', briefing: true,
          lines: ['Welcome to the Pea Garden! I’m the gardener today.', 'This little island is all about crosses: dominant and recessive alleles, genotypes, phenotypes and Punnett grids.', 'Stuck on a cross? The chalkboard right by the dock shows a worked example, step by step.', 'Read the logbook first, then build the grids at the stations.', 'Garden monsters have moved into the beds. Beat them, and the Pea Pest will come out last.'] },
        { crew: 'pip', at: [4, 7], facing: 'right',
          lines: ['Tip: write the dominant allele first. Pp, not pP.', 'Any box with at least one P is purple.'] }
      ],
      pal: [14, 13],  // one tile east of the chalkboard: at [13, 13] Fizz sat on the board and couldn't be talked to (Dillon, 16 Dec 2026)
      props: [{ kind: 'peas', at: [4, 9] }, { kind: 'peas', at: [5, 9] }, { kind: 'peas', at: [6, 9] }, { kind: 'peas', at: [7, 9] }, { kind: 'peas', at: [8, 9] },
              { kind: 'peas', at: [6, 11] }, { kind: 'peas', at: [7, 11] }, { kind: 'peas', at: [8, 11] }, { kind: 'peas', at: [9, 11] },
              { kind: 'peas', at: [17, 10] }, { kind: 'peas', at: [18, 10] }, { kind: 'peas', at: [19, 10] }, { kind: 'peas', at: [20, 10] },
              { kind: 'peas', at: [16, 12] }, { kind: 'peas', at: [17, 12] }, { kind: 'peas', at: [18, 12] }, { kind: 'bush', at: [24, 7] }, { kind: 'bush', at: [3, 11] }],
      things: [
        { id: 'gardensign', at: [14, 7], look: 'board', name: 'Garden sign', lines: ['PEA GARDEN. Flower colour: P (purple) is dominant to p (white).', 'Pencilled underneath: “The tall purple one by the shed: PP or Pp? Somebody test it.”'] },
        { id: 'chalk', at: [13, 13], look: 'board', name: 'Gardener’s chalkboard: a worked example', lines: [
          'WORKED EXAMPLE. Pp × pp (P = purple, dominant; p = white, recessive).',
          'Step 1. Gametes (meiosis, haploid). Pp gives P or p. pp gives p or p.',
          'Step 2. Grid: P, p across the top; p, p down the side. Each box = allele above + allele beside, dominant first.',
          'Step 3. Boxes: Pp, Pp, pp, pp. Each box is 25%.',
          'Step 4. Genotype ratio 1 Pp : 1 pp (50% : 50%). Phenotype ratio 1 purple : 1 white, because any box with a P is purple.',
          'Step 5. Use it. Out of 80 seeds, expect about 40 white. It is a probability, so a real count may be a bit off.',
          'Your turn: build the Pp × Pp cross by hand first, then the test cross, then the breeder’s challenge.'] },
        { id: 'mendel', at: [16, 7], look: 'mendel', name: 'Statue of Gregor Mendel', lines: ['A statue of Gregor Mendel (1822–1884), a friar and scientist at St Thomas’s Abbey in Brno, in what is now the Czech Republic.', 'Between 1856 and 1863 he grew and crossed thousands of pea plants and counted the offspring of every cross.', 'From the 3 : 1 ratios he worked out that heritable factors (alleles) come in pairs, that one can be dominant, and that the pair separates into the gametes.', 'He published in 1866. Almost nobody noticed until 1900, sixteen years after he died. Now he’s called the father of genetics.'] },
        { id: 'hive', at: [6, 4], look: 'hive', name: 'Mendel’s beehive', lines: ['Mendel kept bees as well as peas, and he tried breeding them too.', 'It didn’t work. A queen bee mates in mid-air, far from the hive, so he couldn’t choose the parents. Peas were much easier.'] },
        { id: 'notebook', at: [23, 12], look: 'note', name: 'A soggy notebook', lines: ['Seed shape: round (R) is dominant to wrinkled (r). Mendel’s count for Rr × Rr: 5,474 round, 1,850 wrinkled.', '5,474 ÷ 1,850 = 2.96. Not exactly 3 : 1, but very close, because he counted thousands of seeds. Small samples miss the ratio; big ones get close.'] },
        { id: 'seedtin', at: [3, 10], look: 'goldchest', name: 'Old seed tin', chest: true, glass: 4, lines: ['An old seed tin, half buried under the bush…'], opened: ['Four pieces of sea glass, and one very old, very wrinkled pea.'] }
      ],
      pieces: [{ id: 'coffee', label: '☕', name: 'Ariel’s cup of coffee', tool: true }],
      glass: [[3, 8], [24, 5], [9, 13], [21, 13], [17, 2]],
      potions: [[7, 6], [24, 10]],
      missions: [
        { id: 'cross', kind: 'dragcross', at: [6, 10], station: 'forge', crew: 'kenji',
          title: 'Build the cross by hand', p1: 'Pp', p2: 'Pp', key: { P: 'purple (dominant)', p: 'white (recessive)' },
          prompt: 'Two heterozygous purple plants: Pp × Pp. Drag a seed tile into each of the 4 boxes of the Punnett grid.',
          hint: 'Each box takes the allele above it and the allele beside it. Dominant allele first: Pp, not pP.',
          hint2: 'Each box is 25% of the offspring. Count the boxes for each genotype. Purple = every box with at least one P.',
          then: { q: 'This cross gives 200 seeds. About how many will grow white flowers?', c: ['50', '100', '150', '25'], a: 0, hint: 'White is 25%. What is 25% of 200?' },
          makes: 'Pp × Pp grid' },
        { id: 'testcross', kind: 'punnett', at: [19, 11], station: 'beacon', crew: 'kenji', requires: 'Pp × Pp grid', locked: ['Build the Pp × Pp cross by hand first (the station by the west beds). The test cross uses the same steps.'],
          title: 'Test the tall purple plant', p1: 'PP', p2: 'pp', key: { P: 'purple', p: 'white' },
          prompt: 'The tall purple plant could be PP or Pp. Here is the test cross IF it is PP. Fill the grid.',
          hint: 'A PP parent can only give P; a pp parent can only give p.',
          then: { q: 'The real test cross gave 30 purple and 0 white seeds. What is the tall plant’s genotype?', c: ['Probably PP', 'Pp', 'pp', 'It must be heterozygous'], a: 0, hint: 'A Pp parent would give about half white.' },
          makes: 'Test cross grid' },
        { id: 'seeds', kind: 'vocab', at: [12, 5], station: 'beacon', crew: 'kenji', topic: 'Genetics words',
          title: 'Label the seed packets', prompt: 'The gardener’s seed packets lost their labels. Tap a word, then the meaning that matches it.',
          pairs: [['dominant', 'An allele that shows even with only one copy'], ['recessive', 'An allele that only shows with two copies'], ['genotype', 'The alleles an organism has, like Pp'],
                  ['phenotype', 'The trait you can see, like purple flowers'], ['haploid', 'One set of chromosomes, like a gamete'], ['heterozygous', 'Two different alleles, like Pp'],
                  ['test cross', 'Crossing with pp to find an unknown genotype']],
          hint: 'Clue words: shows, only with two, alleles, see, one set, different, unknown.',
          makes: 'Seed packets' },
        { id: 'breeder', kind: 'punnett', at: [20, 6], station: 'forge', crew: 'kenji', requires: 'Test cross grid', locked: ['Do the test cross at the east beds first. Then the breeder’s challenge opens.'], topic: 'Punnett squares',
          title: 'Pea breeder’s challenge', hint: 'Each box takes the allele above it and the allele beside it. Dominant allele first.',
          key: { P: 'purple', p: 'white' },
          crosses: [{ p1: 'Pp', p2: 'Pp' }, { p1: 'PP', p2: 'Pp' }, { p1: 'pp', p2: 'pp' }, { p1: 'Pp', p2: 'pp' }],
          makes: 'Breeder’s badge' }
      ],
      challenge: { sp: 'peapod', kind: 'peapod', name: 'Podling', at: [23, 9], crew: 'kenji', topic: 'Genetics words',
        intro: ['✊ I’m Podling. This is MY garden, and every pea in my pod is a little different.', 'Beat me in a battle and I’ll join your crew. Ready?'],
        joinLine: 'Every pea is different, and so is every crewmate. Let’s go!',
        q: 'A pea has the genotype pp. What is its phenotype?', c: ['White', 'Purple', 'Pale purple', 'Heterozygous'], a: 0, hint: 'Recessive shows only with two copies.',
        more: [{ q: 'Which genotype is heterozygous?', c: ['Pp', 'PP', 'pp', 'P'], a: 0, hint: 'Two different alleles.' },
               { q: 'How many alleles of this gene does a haploid gamete carry?', c: ['One', 'Two', 'Four', 'None'], a: 0, hint: 'n = one set.' },
               { q: 'Pp × Pp: what genotype ratio does the grid give?', c: ['1 PP : 2 Pp : 1 pp', '3 PP : 1 pp', '1 PP : 1 pp', 'All Pp'], a: 0, hint: 'Count each kind of box.' },
               { q: 'Why are the peas in one pod not all identical?', c: ['Each came from a different combination of gametes', 'They grew at different speeds', 'Mitosis made them different', 'Some peas have no DNA'], a: 0, hint: 'Meiosis makes different gametes.' }] },
      stops: [
        { id: 'testit', at: [9, 7], title: 'Logbook stop: design a test cross', minSeconds: 30, minChars: 60,
          task: 'Think first, then write. Use the sentence frame if it helps.',
          ask: 'You have a purple pea plant and don’t know if it is PP or Pp. Explain how a test cross with a white plant would tell you, and what results you would expect for each genotype.',
          frame: 'I would cross it with ___. If it is PP, the offspring would be ___. If it is Pp, about ___ would be white, because ___' }
      ],
      fog: [
        { name: 'Allele Aphid', kind: 'mite', at: [5, 5], crew: 'pip', tier: 1, intro: ['I’m the Allele Aphid. I nibble recessive alleles. Can you even see them?', 'Dominant, recessive: get the words right.'],
          q: 'A recessive allele shows in the phenotype only when…', c: ['there are two copies of it', 'there is one copy of it', 'a dominant allele is there too', 'the plant is haploid'], a: 0, hint: 'Think pp.',
          more: [{ q: 'The trait you can see, like purple flowers, is the…', c: ['phenotype', 'genotype', 'allele', 'gamete'], a: 0, hint: 'Pheno = shown.' }] },
        { name: 'Basket Beetle', kind: 'crab', at: [22, 11], crew: 'kenji', tier: 2, intro: ['I’m the Basket Beetle. I steal gametes from the baskets.', 'Tell me which ones are which and I might give them back.'],
          q: 'Which gametes can a Pp plant make?', c: ['P and p', 'Only Pp', 'Only P', 'PP and pp'], a: 0, hint: 'Meiosis splits the pair.',
          more: [{ q: 'Gametes are haploid. Two of them join to make a…', c: ['diploid zygote', 'haploid zygote', 'tetrad', 'chiasma'], a: 0, hint: 'n + n = 2n.' },
                 { q: 'One cell goes through meiosis. How many gametes, and are they identical?', c: ['Four, all genetically different', 'Two, identical', 'Four, identical', 'One'], a: 0, hint: 'Crossing over mixes things up.' }] },
        { name: 'Ratio Rat', kind: 'cellblob', at: [11, 3], crew: 'kenji', tier: 2, intro: ['I’m the Ratio Rat. I count every seed in this garden.', 'My numbers never quite match your grids. Know why?'],
          q: 'Pp × Pp has 400 offspring. About how many are white?', c: ['100', '200', '300', '0'], a: 0, hint: '1 in 4.',
          more: [{ q: 'Pp × Pp has only 4 offspring, all purple. What is the best explanation?', c: ['Small samples often miss the predicted ratio', 'The grid is wrong', 'White is dominant', 'One parent was pp'], a: 0, hint: 'Think of 4 coin tosses.' },
                 { q: 'Pp × pp: what fraction of offspring are predicted to be purple?', c: ['1 in 2', '3 in 4', '1 in 4', 'All of them'], a: 0, hint: 'Half the boxes are Pp.' }] },
        { name: 'Ariel the Mermaid', kind: 'mermaid', at: [3, 13], still: true, water: true, bonus: true, drops: 'coffee', glass: 3, crew: 'pip', tier: 2,
          intro: ['Oh, hello! I’m Ariel. I swim between the sea and this garden, and I run entirely on coffee.', 'In my family, a tail (T) is dominant to legs (t). Answer my questions and the coffee’s yours.'],
          q: 'Two Tt merfolk have children. What percentage are predicted to have legs?', c: ['25%', '50%', '75%', '0%'], a: 0, hint: 'Legs need tt: one box in four.',
          more: [{ q: 'A merchild has legs. What is its genotype?', c: ['tt', 'Tt', 'TT', 'It could be any of them'], a: 0, hint: 'A recessive trait only shows with two copies.' },
                 { q: 'Which cross gives 50% Tt and 50% tt?', c: ['Tt × tt', 'Tt × Tt', 'TT × tt', 'TT × Tt'], a: 0, hint: 'One parent can only give t.' },
                 { q: 'Ariel has a tail. To find out if she is TT or Tt, she should have children with…', c: ['a tt merperson (a test cross)', 'a TT merperson', 'another Tt merperson', 'nobody; you can’t tell'], a: 0, hint: 'Cross with the homozygous recessive.' }] }
      ],
      boss: { name: 'The Pea Pest', at: [15, 4], crew: 'kenji', q: 'A purple plant crossed with a white plant gives about half purple, half white. What was the purple parent?', c: ['Pp', 'PP', 'pp', 'You can’t tell'], a: 0, hint: 'White offspring need a p from BOTH parents.',
        intro: ['I am the Pea Pest. I chewed every label in this garden.', 'Cross my peas correctly, or nobody will ever know which seed is which!'],
        more: [{ q: 'Pp × Pp: what phenotype ratio is predicted?', c: ['3 purple : 1 white', '1 purple : 1 white', 'all purple', '1 purple : 3 white'], a: 0, hint: 'Three boxes have at least one P.' },
               { q: 'Which pair is genotype and phenotype, in that order?', c: ['Pp and purple', 'purple and Pp', 'white and pp', 'P and p'], a: 0, hint: 'Alleles first, then what you see.' },
               { q: 'Body cells are diploid. How many alleles for flower colour does a leaf cell carry?', c: ['Two', 'One', 'Four', 'None'], a: 0, hint: '2n.' },
               { q: 'Why does a Punnett grid give probabilities, not exact counts?', c: ['Each fertilisation is a separate chance event', 'Grids are rough drawings', 'Alleles change every year', 'Half the gametes have no DNA'], a: 0, hint: 'Like tossing a coin.' }] }
    },
    {
      /* Glowstone Isle (Dillon, 14 Dec 2026): lesson 6 review first (decay, half-life, alpha, beta, gamma, the
         Geiger–Müller tube), then lesson 7 learning inside the observatory (scale of the Universe, light, red-shift,
         the Big Bang). Merged the same day with Dillon's own design notes (projects/gamification/islands/
         MYP5_T2_L07_glowstone_starfall_NOTES.md on his PC): his readings, keeper lines, monsters, bosses, the
         half-life tunnel, the longest ruler, the spectrum dial and the logbook stops tagged to the Canva worksheet
         (Q3–Q7). Grade 10, mostly ESL: short sentences, US spelling, a hint on every question.
         Order: reading A → half-life tunnel → alpha, beta, gamma stands (Geiger–Müller absorber tests) → the Glow King
         → ray cannon breaks the three crystal locks → inside the observatory: reading B → ruler, spectrum dial, words,
         stops Q6 and Q7 → the Red Giant. Easter egg: Ariel the Mermaid in the south-west shallows. */
      id: 'L06', lessons: '6–7', uses: { 6: 'review', 7: 'learning' }, name: 'Glowstone Isle', map: 'glowstone', start: [15, 17],
      quiz: [
        {"topic": "Radiation", "q": "A nucleus gives out an alpha particle. The alpha particle's charge is…", "c": ["+2", "−1", "0", "+1"], "a": 0, "hint": "2 protons + 2 neutrons."},
        {"topic": "Radiation", "q": "Which radiation is NOT a particle?", "c": ["Gamma", "Alpha", "Beta", "All of them are particles"], "a": 0, "hint": "It's a wave, like light."},
        {"topic": "Half-life", "q": "A sample's count halves every 3 hours. After 9 hours it is…", "c": ["⅛ of the start", "⅓ of the start", "½ of the start", "0"], "a": 0, "hint": "9 hours = 3 half-lives: ½ × ½ × ½."},
        {"topic": "Light and distance", "q": "Neptune is about 4 light hours away. The light we see from Neptune left it…", "c": ["4 hours ago", "4 years ago", "just now", "4 minutes ago"], "a": 0, "hint": "Light hours: how long the light traveled."},
        {"topic": "The Big Bang", "q": "Most of the normal matter in the Universe is…", "c": ["hydrogen and helium", "iron", "carbon", "water"], "a": 0, "hint": "The two lightest elements, made just after the Big Bang."},
        {"topic": "Light and distance", "q": "Which telescope avoids the atmosphere?", "c": ["A space telescope like Hubble", "A telescope in a city", "A telescope at sea level", "Binoculars"], "a": 0, "hint": "The atmosphere blocks much of the spectrum."}
      ],
      brief: 'Some atoms have an unstable nucleus. Sooner or later the nucleus decays: it throws out radiation and becomes more stable. Alpha radiation is a heavy, positive particle (2 protons + 2 neutrons) and is stopped by paper. Beta radiation is a fast electron and is stopped by a few millimeters of aluminum. Gamma radiation is an electromagnetic wave and is only reduced by thick lead or concrete. Half-life is the time for half of the radioactive nuclei in a sample to decay. On the hill, the observatory shows how far away things in space are. The astronomical unit (AU) is the Earth–Sun distance, and the light year is the distance light travels in one year. Light from galaxies is red-shifted, which shows the Universe is expanding: evidence for the Big Bang.',
      words: ['isotope', 'nucleus', 'unstable', 'radioactive decay', 'half-life', 'alpha particle', 'beta particle', 'gamma ray', 'ionizing radiation', 'background radiation', 'Geiger–Müller tube', 'astronomical unit', 'light year', 'electromagnetic spectrum', 'wavelength', 'red-shift', 'Doppler effect', 'Big Bang', 'nucleosynthesis'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 9 (radiation) and chapter 10 pages 263–273 (the Universe)',
      reading: { title: 'What is decaying, and what comes out?', minSeconds: 60, paras: [
        'Every atom has a tiny center called the nucleus, made of protons and neutrons. Atoms of the same element can have different numbers of neutrons. These versions are called isotopes. Carbon-12 and carbon-14 are both carbon: carbon-14 has two extra neutrons.',
        'Most nuclei are stable and never change. Some have too many neutrons, or are too big. These nuclei are unstable, or radioactive. Sooner or later an unstable nucleus throws out radiation and becomes more stable. This is radioactive decay.',
        'Decay happens to one nucleus at a time, and it is random. Nobody can say when one particular nucleus will decay, just as nobody can say which coin will land heads. But a sample has billions of nuclei, so the pattern is very regular. The half-life is the time it takes for half of the radioactive nuclei in a sample to decay. After 1 half-life, ½ is left. After 2 half-lives, ¼ is left. After 3, ⅛ is left.',
        'Only the radioactive isotope decays, not the whole object. In a bone, the calcium and the carbon-12 stay the same. Only the small amount of carbon-14 decays. A living thing keeps taking in carbon-14 from air and food. When it dies, no new carbon-14 comes in. Carbon-14 has a half-life of 5,730 years, so measuring how much is left tells us the age. This is carbon dating. It works up to about 50,000 years. Older fossils are dated using other isotopes, like uranium, in the rocks around them.',
        'Three kinds of radiation come out of nuclei. Alpha (α): 2 protons + 2 neutrons. Heavy, charge +2, stopped by a sheet of paper or a few centimeters of air. Beta (β): a fast electron, made when a neutron in the nucleus turns into a proton. Light, charge −1, stopped by a few millimeters of aluminum. Gamma (γ): an electromagnetic wave, like light but with far more energy. No mass, no charge. Only reduced by thick lead or concrete.',
        'All three are ionizing: they knock electrons off the atoms they hit, which can damage cells and DNA. Alpha is the most ionizing, so it is the most dangerous inside the body (breathed in or swallowed), but the easiest to block. Gamma is the least ionizing but the hardest to block. Uses: alpha in smoke detectors; beta in factory gauges that check the thickness of paper and foil (and carbon-14 is a beta emitter); gamma for killing cancer cells and sterilizing medical tools and food.',
        'A Geiger–Müller tube is a radiation counter: it clicks once for each piece of radiation that enters it. To find out what a source gives off, count first with nothing in the way. The count with no source at all is the background radiation, from rocks, the air and space; subtract it from every reading. Then put paper, then aluminum, then lead between the source and the tube. If paper makes the count drop, the source gives off alpha. If aluminum makes it drop more, there is beta. If some still gets through the aluminum and only lead reduces it, there is gamma.'
      ], source: 'Lesson 6 · Sciences MYP 4 and 5, chapter 9' },
      palQ: { q: 'Fizz wants to know: which radiation is a fast electron from the nucleus?', c: ['Beta', 'Alpha', 'Gamma', 'Background'], a: 0, hint: 'Charge −1, very light.' },
      people: [
        { crew: 'tavi', at: [17, 15], facing: 'left', briefing: true,
          lines: ['Welcome to Glowstone Isle. The rocks here glow because some of their atoms are radioactive.', 'Read the logbook first. It tells you what is decaying and what comes out.', 'Decay monsters have escaped onto the hill. Beat them, then charge the three ray stands: alpha, then beta, then gamma. Start with the half-life tunnel on the west side.', 'The observatory at the top was sealed with three crystal locks. Only the right ray cracks each one. The Glow King guards the hill, so deal with him too.', 'Keep your Canva worksheet open. The logbook stops match its questions.'] },
        { crew: 'pip', at: [11, 14], facing: 'right',
          lines: ['Here’s a secret: not the whole rock decays. Only the unstable nuclei, one at a time.', 'I always carry three sheets: paper, aluminum and lead. Each one stops a different radiation.', 'I told the miners a joke about half-life. Half of them got it. An hour later, half of the rest got it.'] }
      ],
      pal: [12, 16],
      props: [{ kind: 'observatory', at: [13, 2] }],
      pieces: [{ id: 'glowcoffee', label: '☕', name: 'Ariel’s glowing coffee', tool: true, use: 'It glows a little. That’s just the mug. Probably.' }],
      things: [
        { id: 'safety', at: [20, 15], look: 'board', name: 'Radiation safety notice', lines: ['RADIATION SAFETY. Handle sources with tongs. Keep them in their lead-lined box. Don’t point them at anyone.', 'Scribbled underneath: “Time, distance, shielding.”', 'And under that, in different handwriting: “Alpha, beta and gamma walk into a bar. Only gamma gets through the door.”'] },
        { id: 'becquerel', at: [5, 8], look: 'note', name: 'A dusty notebook', lines: ['Paris, 1896. Henri Becquerel left uranium salts on a photographic plate wrapped in black paper, in a drawer.', 'When he developed the plate, it was fogged anyway. Something came out of the uranium and went straight through the paper.', 'That was the discovery of radioactivity. The unit of activity, the becquerel (Bq), is named after him: 1 Bq = 1 decay every second.'] },
        { id: 'leadbox', at: [25, 15], look: 'goldchest', name: 'Lead-lined chest', chest: true, glass: 4, lines: ['A heavy lead-lined chest. Whatever was in here, the lead kept it in…'], opened: ['Four pieces of sea glass. No source, luckily. Lead: the heavy metal that never stops a gig, only gamma.'] },
        { id: 'jokes', at: [19, 14], look: 'board', name: 'The miners’ joke board', lines: ['THE MINERS’ JOKE BOARD. Add yours!', '“An atom lost an electron. Its friend asked, are you sure? It said: I’m positive.” (That’s ionizing.)', '“Never trust an atom. They make up everything.”', '“Why are carbon-14 jokes so old? Because they’re 5,730 years from being half as funny.”', '“I’d tell you a beta joke, but it would go straight through the paper.”'] },
        { id: 'cat', at: [27, 6], look: 'closet', name: 'A sealed crate', lines: ['A wooden crate with a stamp: “PROPERTY OF E. SCHRÖDINGER. CONTENTS: 1 CAT (MAYBE).”', 'You could open it… but then you’d have to know. You leave it shut.', 'Schrödinger (1935) used an imaginary cat in a box with a radioactive atom to show how strange quantum physics is. Nobody ever put a real cat in a box. Promise.'] },
        { id: 'smoke', at: [3, 9], look: 'note', name: 'A broken smoke detector', lines: ['A smoke detector with its cover off. Inside: a tiny americium-241 alpha source.', 'The alpha particles ionize the air in a little gap so a small current flows. Smoke gets in the way, the current drops, and BEEP.', 'Why is it safe on a ceiling? A few centimeters of air and the plastic case stop alpha. It can’t reach you.'] }
      ],
      glass: [[4, 7], [26, 7], [10, 4], [20, 4], [6, 14], [23, 10], [18, 16]],
      potions: [[3, 11], [26, 12]],
      missions: [
        { id: 'tunnel', kind: 'assemble', at: [4, 10], station: 'mine', crew: 'tavi', topic: 'Half-life',
          title: 'The half-life tunnel', prompt: 'A radioactive sample starts with 160 nuclei. Put the counts in order, one half-life at a time.',
          cards: [{ id: 'n160', label: '160', name: 'nuclei' }, { id: 'n80', label: '80', name: 'nuclei' }, { id: 'n40', label: '40', name: 'nuclei' }, { id: 'n20', label: '20', name: 'nuclei' }, { id: 'n10', label: '10', name: 'nuclei' }],
          need: ['n160', 'n80', 'n40', 'n20', 'n10'], ordered: true, orderHint: 'Start on the left, one half-life per arrow.',
          hint: 'Each half-life, half of what is LEFT decays.',
          then: { q: 'After how many half-lives are 20 nuclei left?', c: ['3', '2', '4', '8'], a: 0, hint: 'Count the arrows from 160 to 20.' },
          makes: 'Half-life chart' },
        { id: 'minewords', kind: 'vocab', at: [20, 10], station: 'board', crew: 'pip', topic: 'Lesson 6 words',
          title: 'Mine words', prompt: 'The labels fell off the mine’s word wall. Tap a word, then the meaning that matches it.',
          pairs: [['isotope', 'Same element, different number of neutrons'], ['half-life', 'Time for half the radioactive nuclei to decay'], ['ionizing', 'Knocks electrons off atoms'],
                  ['background radiation', 'Radiation that is always around us, from rocks, air and space'], ['Geiger–Müller tube', 'A counter that clicks for each piece of radiation'], ['radioactive decay', 'An unstable nucleus throws out radiation']],
          hint: 'Clue words: neutrons, half, electrons, always around, clicks, throws out.',
          makes: 'Mine badge' },
        { id: 'standA', kind: 'raystand', at: [8, 12], station: 'standa', crew: 'tavi', topic: 'Alpha', requires: 'Half-life chart', locked: ['This stand is cold. Do the half-life tunnel first, on the west side.'],
          title: 'The alpha stand', prompt: 'Test the alpha source. Put each absorber between it and the Geiger–Müller tube and watch the count rate.',
          ray: { name: 'Alpha', sym: 'α', col: '#ff6f61', look: 'blobs' }, counts: { none: 860, paper: 22, aluminium: 21, lead: 20 },
          qs: [
            { q: 'Which absorber was the first to bring the count rate down to about the background count?', c: ['A sheet of paper', '3 mm aluminum', '2 cm lead', 'None of them'], a: 0, hint: 'Look at the table: the count dropped as soon as the paper went in.' },
            { q: 'What is an alpha particle?', c: ['2 protons and 2 neutrons: a helium nucleus', 'A fast electron from the nucleus', 'An electromagnetic wave', 'A single proton'], a: 0, hint: 'Heavy, with a charge of +2.' },
            { q: 'Even with 2 cm of lead in the way, the tube still counts about 20 per minute. Why?', c: ['Background radiation from rocks, air and space is always there', 'Some alpha leaks through the lead', 'The lead is giving out alpha', 'The tube is broken'], a: 0, hint: 'It counts that much with no source at all.' },
            { q: 'Alpha is the most ionizing radiation. Why does that give it such a short range?', c: ['It loses its energy fast by ionizing the air particles it hits', 'The source pulls it back', 'It is too light to travel far', 'Air is a good conductor'], a: 0, hint: 'Every ion it makes costs it energy.' }
          ],
          makes: 'Alpha core' },
        { id: 'standB', kind: 'raystand', at: [16, 12], station: 'standb', crew: 'tavi', topic: 'Beta', requires: 'Alpha core', locked: ['This stand is cold. Charge the alpha stand first, over on the west side.'],
          title: 'The beta stand', prompt: 'Now the beta source. Same test: try every absorber and watch the count rate.',
          ray: { name: 'Beta', sym: 'β', col: '#5aa9ff', look: 'dots' }, counts: { none: 640, paper: 615, aluminium: 24, lead: 21 },
          qs: [
            { q: 'Which absorber stopped beta?', c: ['3 mm aluminum', 'A sheet of paper', 'Only the lead', 'Nothing stopped it'], a: 0, hint: 'Paper hardly changed the count.' },
            { q: 'What is a beta particle?', c: ['A fast electron from the nucleus', 'A helium nucleus', 'An electromagnetic wave', 'A neutron'], a: 0, hint: 'A neutron turns into a proton and shoots this out.' },
            { q: 'What is the charge on a beta particle?', c: ['−1', '+2', '0', '+1'], a: 0, hint: 'Same as any electron.' },
            { q: 'A factory checks the thickness of paper using…', c: ['a beta source and a detector', 'an alpha source', 'a gamma source', 'a thermometer'], a: 0, hint: 'Paper lets most beta through. Thicker paper lets less through.' }
          ],
          makes: 'Beta core' },
        { id: 'standG', kind: 'raystand', at: [24, 12], station: 'standg', crew: 'tavi', topic: 'Gamma', requires: 'Beta core', locked: ['Cold. Charge the beta stand in the middle first.'],
          title: 'The gamma stand', prompt: 'Last one: the gamma source. Try every absorber. Watch what the lead does.',
          ray: { name: 'Gamma', sym: 'γ', col: '#ffd35c', look: 'wave' }, counts: { none: 480, paper: 478, aluminium: 465, lead: 250 },
          qs: [
            { q: '2 cm of lead cut the gamma count to about half. What does that show?', c: ['Gamma is very penetrating: thick lead reduces it but doesn’t stop it', 'Lead makes gamma', 'Gamma is stopped by paper', 'Gamma is the most ionizing'], a: 0, hint: 'It didn’t get anywhere near the background count.' },
            { q: 'What is gamma radiation?', c: ['An electromagnetic wave with no mass and no charge', 'A fast electron', 'A helium nucleus', 'A beam of neutrons'], a: 0, hint: 'Same family as light.' },
            { q: 'Hospitals sterilize syringes that are already sealed in plastic packs. Why use gamma?', c: ['It passes through the packaging and kills the microbes inside', 'It is stopped by plastic', 'It is the most ionizing radiation', 'It makes the syringes glow'], a: 0, hint: 'The pack stays sealed, so the radiation has to get through it.' },
            { q: 'Rank them from most to least penetrating.', c: ['Gamma, beta, alpha', 'Alpha, beta, gamma', 'Beta, gamma, alpha', 'Alpha, gamma, beta'], a: 0, hint: 'Penetrating is the opposite order to ionizing.' }
          ],
          makes: 'Gamma core' },
        { id: 'cannon', kind: 'rays', at: [12, 8], station: 'raygun', crew: 'tavi', topic: 'Using the rays', requires: 'Gamma core', locked: ['The cannon needs all three cores. Charge the alpha, beta and gamma stands first.'],
          title: 'Break the seal', breaks: 'obs-door',
          prompt: 'Three crystal locks seal the observatory door. Pick a lock, then fire the ray that will shatter it.',
          rule: 'Rule of the locks: a crystal shatters only when it is hit by the most ionizing ray that can actually reach it. Distance through air and anything in the way both count.',
          rays: [
            { id: 'alpha', name: 'Alpha', sym: 'α', col: '#ff6f61', look: 'blobs', core: 'Alpha core', ion: 3, range: 5, stoppedBy: ['paper', 'aluminium', 'lead'], stopLine: 'A single sheet of paper stops alpha.', rangeLine: 'Alpha is so ionizing that it uses up its energy in a few centimeters of air.' },
            { id: 'beta', name: 'Beta', sym: 'β', col: '#5aa9ff', look: 'dots', core: 'Beta core', ion: 2, range: 100, stoppedBy: ['aluminium', 'lead'], stopLine: 'A few millimeters of aluminum stop beta.', rangeLine: 'Beta only gets about a meter through air.' },
            { id: 'gamma', name: 'Gamma', sym: 'γ', col: '#ffd35c', look: 'wave', core: 'Gamma core', ion: 1, range: 100000, stoppedBy: [], stopLine: '', rangeLine: '' }
          ],
          targets: [
            { name: 'The red lock', where: '2 cm away, nothing in front', cm: 2, shield: 'none', shieldName: '', win: 'Alpha! Up close nothing ionizes harder. The red crystal cracks right through.' },
            { name: 'The blue lock', where: '50 cm away, behind a sheet of paper', cm: 50, shield: 'paper', shieldName: 'the sheet of paper', win: 'Beta slips through the paper and still packs a punch. Crack!' },
            { name: 'The gold lock', where: '5 m away, behind 5 mm of aluminum', cm: 500, shield: 'aluminium', shieldName: '5 mm of aluminum', win: 'Only gamma gets that far, through aluminum too. Shattered!' }
          ],
          doneText: 'The seal is gone. The way into the observatory is open.',
          then: { q: 'Alpha is the most ionizing ray. Why couldn’t it open the gold lock?', c: ['Paper and aluminum stop it, and it only travels a few cm in air', 'It is too weak to ionize anything', 'It has no charge', 'Gamma rays block it'], a: 0, hint: 'Ionizing strongly and traveling far don’t go together.' },
          makes: 'Observatory unsealed' }
      ],
      stops: [
        { id: 'q3', at: [7, 9], requires: 'Half-life chart', title: 'Logbook stop (worksheet Q3): the fossil bone', minSeconds: 30, minChars: 50,
          task: 'Carbon-14 has a half-life of 5,730 years.',
          ask: 'A fossil bone has ⅛ of its original carbon-14 left. How many half-lives have passed, and how old is the bone?',
          frame: '___ half-lives have passed because ½ → ¼ → ⅛. The bone is about ___ years old.' },
        { id: 'q4', at: [22, 9], requires: 'Gamma core', title: 'Logbook stop (worksheet Q4): the Geiger counter', minSeconds: 30, minChars: 60,
          task: 'A Geiger–Müller tube shows these counts in 1 minute: background 20; nothing in the way 520; paper 270; aluminum 70; lead 25.',
          ask: 'Which kinds of radiation does the source give off? Use the counts to explain.',
          frame: 'Paper made the count drop, so ___. Aluminum made it drop again, so ___. With lead it is close to background, so ___.' },
        { id: 'q5', at: [10, 10], requires: 'Gamma core', title: 'Logbook stop (worksheet Q5): what is decaying?', minSeconds: 30, minChars: 50,
          task: 'Your friend says: “After one half-life, every atom in the bone is half decayed.”',
          ask: 'What is wrong with this?',
          frame: 'Decay happens to ___ at a time. Only the ___ atoms decay. After one half-life, ___ of them have decayed.' }
      ],
      challenge: { sp: 'nucling', kind: 'nucling', name: 'Nucling', at: [26, 14], crew: 'tavi', topic: 'Radioactive decay',
        intro: ['✊ I’m Nucling, an unstable nucleus. I might decay in a second, or in a thousand years. Even I don’t know.', 'Beat me in a battle and I’ll join your crew. Ready?'],
        joinLine: 'Random alone, unstoppable together. Let’s go!',
        q: 'In beta decay, a neutron in the nucleus turns into…', c: ['a proton and a fast electron (the beta particle)', 'an alpha particle', 'two neutrons', 'a gamma ray and nothing else'], a: 0, hint: 'The nucleus gains a proton.',
        more: [{ q: 'When a nucleus gives out an alpha particle, it loses…', c: ['2 protons and 2 neutrons', '1 electron', 'nothing, only energy', '1 neutron'], a: 0, hint: 'An alpha particle IS a helium nucleus.' },
               { q: 'Gamma rays often come out along with alpha or beta. What does the nucleus lose when it gives out gamma?', c: ['Energy, but no particles', '2 protons', 'An electron', 'Its whole charge'], a: 0, hint: 'Gamma has no mass and no charge.' },
               { q: 'Why do we call radioactive decay random?', c: ['You can’t predict when any one nucleus will decay', 'It only happens on some days', 'Every nucleus decays at once', 'It depends on the temperature'], a: 0, hint: 'Like one coin toss: maybe this one, maybe the next.' }] },
      fog: [
        { name: 'Izzy the Isotope', kind: 'cellblob', at: [4, 13], crew: 'pip', tier: 1,
          intro: ['Hi! I’m Izzy the Isotope. Same me, just a few extra neutrons. Don’t make it weird.', 'Do you know what makes me, me?'],
          q: 'Carbon-12 and carbon-14 are…', c: ['isotopes of the same element', 'different elements', 'ions', 'molecules'], a: 0, hint: 'Same protons, different neutrons.',
          more: [{ q: 'An isotope with an unstable nucleus is called…', c: ['radioactive', 'magnetic', 'stable', 'ionic'], a: 0, hint: 'It decays and gives out radiation.' }] },
        { name: 'Random Ron', kind: 'mite', at: [9, 15], crew: 'tavi', tier: 1,
          intro: ['I’m Random Ron. I’ll decay… now! No. Now? Maybe later.', 'Ask me when I’m going and I genuinely don’t know.'],
          q: 'When will one particular unstable nucleus decay?', c: ['Nobody can predict it: decay is random', 'After exactly one half-life', 'When it is heated', 'When it is observed'], a: 0, hint: 'Like one coin toss.',
          more: [{ q: 'Half-life is the time for…', c: ['half of the radioactive nuclei in a sample to decay', 'every atom to lose half its mass', 'the object to become half as big', 'all the radiation to stop'], a: 0, hint: 'Half the nuclei, not half the atom.' },
                 { q: 'A bone is carbon dated. Which atoms are decaying?', c: ['only the carbon-14 nuclei', 'every atom in the bone', 'the calcium atoms', 'the carbon-12 atoms'], a: 0, hint: 'Only the radioactive isotope decays.' }] },
        { name: 'Halfling', kind: 'jelly', at: [21, 14], crew: 'tavi', tier: 2,
          intro: ['I’m the Halfling. Every time you look away, half of me is gone.', 'Bring your arithmetic. I bring fractions.'],
          q: 'A sample has 80 g of a radioactive isotope. How much is left after 2 half-lives?', c: ['20 g', '40 g', '0 g', '10 g'], a: 0, hint: '80 → 40 → 20.',
          more: [{ q: 'Carbon-14’s half-life is 5,730 years. A bone has ¼ of its carbon-14 left. How old is it?', c: ['about 11,460 years', '5,730 years', '22,920 years', '1,433 years'], a: 0, hint: '¼ = 2 half-lives.' },
                 { q: 'Why does carbon-14 stop being replaced when an organism dies?', c: ['it stops taking in carbon from air and food', 'the carbon-14 turns into calcium', 'the bone becomes stable', 'the sun stops shining on it'], a: 0, hint: 'What does a living thing do that a dead one doesn’t?' }] },
        { name: 'Alpha Grub', kind: 'mite', at: [6, 6], crew: 'tavi', tier: 2, requires: 'Alpha core',
          intro: ['I’m the Alpha Grub. Big, heavy, +2. I hit harder than anything on this hill.', 'Just don’t ask me to get through paper.'],
          q: 'What is an alpha particle?', c: ['2 protons + 2 neutrons', 'a fast electron', 'an electromagnetic wave', 'a single neutron'], a: 0, hint: 'A helium nucleus.',
          more: [{ q: 'What stops alpha radiation?', c: ['a sheet of paper', 'thick lead only', 'nothing', 'a few mm of aluminum only'], a: 0, hint: 'The thinnest absorber.' },
                 { q: 'Alpha is most dangerous when…', c: ['it gets inside the body', 'it is outside the body', 'it hits lead', 'it is in a smoke detector'], a: 0, hint: 'Outside, your skin stops it.' }] },
        { name: 'Beta Bat', kind: 'bat', at: [21, 8], crew: 'pip', tier: 2, requires: 'Beta core',
          intro: ['Squeak! I’m the Beta Bat. Light, fast, and negatively charged. Mostly about you.', 'Paper? I fly straight through it.'],
          q: 'What is a beta particle?', c: ['a fast electron from the nucleus', '2 protons + 2 neutrons', 'a light wave', 'a whole atom'], a: 0, hint: 'Charge −1, very light.',
          more: [{ q: 'What stops beta radiation?', c: ['a few millimeters of aluminum', 'a sheet of paper', 'nothing at all', 'a few cm of air'], a: 0, hint: 'A thin sheet of metal.' },
                 { q: 'Where does a beta particle come from?', c: ['a neutron in the nucleus turns into a proton and shoots out an electron', 'an electron falls off the outside of the atom', 'the nucleus splits in half', 'light hits the atom'], a: 0, hint: 'It comes out of the nucleus, not the electron shells.' }] },
        { name: 'Gamma Ghost', kind: 'cloudling', at: [25, 9], crew: 'tavi', tier: 2, requires: 'Gamma core',
          intro: ['Wooo. I’m the Gamma Ghost. I go through walls. And paper. And aluminum. And you.', 'Only thick lead slows me down. Do you know what I am?'],
          q: 'What is gamma radiation?', c: ['an electromagnetic wave with no mass and no charge', 'a heavy particle', 'a fast electron', 'a helium atom'], a: 0, hint: 'Same family as light.',
          more: [{ q: 'Which use needs gamma rays?', c: ['killing cancer cells and sterilizing medical tools', 'smoke detectors', 'checking paper thickness', 'carbon dating'], a: 0, hint: 'It has to get through skin or packaging.' },
                 { q: 'Which is the MOST penetrating?', c: ['gamma', 'beta', 'alpha', 'they are all the same'], a: 0, hint: 'Ask the ghost.' }] },
        { name: 'Ion Imp', kind: 'electron', at: [20, 5], crew: 'pip', tier: 2,
          intro: ['I’m the Ion Imp. I steal electrons. I’m very positive about it.', 'Explain why I’m dangerous and I’ll give one back.'],
          q: 'Ionizing radiation is harmful because it…', c: ['knocks electrons off atoms and can damage cells and DNA', 'makes things radioactive forever', 'heats the body up', 'is always visible'], a: 0, hint: 'Ion = charged atom.',
          more: [{ q: 'Where does background radiation come from?', c: ['rocks, the air, space and food', 'only nuclear power stations', 'only hospitals', 'nowhere: it is always zero'], a: 0, hint: 'It’s there even with no source on the bench.' },
                 { q: 'Which is the MOST ionizing?', c: ['alpha', 'beta', 'gamma', 'they are all the same'], a: 0, hint: 'The heavy one with charge +2.' }] },
        { name: 'The Glow King', kind: 'crab', at: [18, 9], crew: 'tavi', tier: 3, requires: 'Gamma core',
          intro: ['I am the Glow King, ruler of every radioactive rock on this hill. My crown has a half-life of forever. (It doesn’t.)', 'You charged all three stands? Then prove you understand what they showed you.'],
          q: 'A smoke detector uses an alpha source. Why is it safe on your ceiling?', c: ['alpha is stopped by a few cm of air and the plastic case', 'alpha passes through everything', 'alpha is not ionizing', 'the source has no half-life'], a: 0, hint: 'Short range.',
          more: [{ q: 'A source’s count drops a lot with paper and then hardly changes with aluminum or lead. It gives off…', c: ['alpha only', 'gamma only', 'beta only', 'all three'], a: 0, hint: 'Only paper made a difference.' },
                 { q: 'A count drops with paper, drops again with aluminum, and drops a little more with lead. The source gives off…', c: ['alpha, beta and gamma', 'alpha only', 'gamma only', 'beta and gamma only'], a: 0, hint: 'Each absorber that made a drop tells you one kind.' },
                 { q: 'Which is the safe way to handle a radioactive source?', c: ['Tongs, arm’s length, as short a time as possible', 'Pick it up to look closely', 'Keep it in your pocket', 'Leave it out of its box'], a: 0, hint: 'Time, distance, shielding.' }] },
        { name: 'Ariel the Mermaid', kind: 'mermaid', at: [4, 17], still: true, water: true, bonus: true, drops: 'glowcoffee', glass: 3, crew: 'pip', tier: 2,
          intro: ['Oh, hi again! It’s me, Ariel. I swam all the way from the Pea Garden. My coffee glows here. Is that normal?', 'Answer my questions and you can have it. I think I’ve had enough.'],
          q: 'Caffeine has a half-life of about 5 hours in your body. Ariel drinks 200 mg of caffeine at 7 am. About how much is left at 5 pm?', c: ['50 mg', '100 mg', '0 mg', '25 mg'], a: 0, hint: '10 hours = 2 half-lives.',
          more: [{ q: 'Is caffeine leaving Ariel’s body radioactive decay?', c: ['No: the body breaks it down. Half-life just means the time for half of it to go', 'Yes: coffee is radioactive', 'Yes, but only at night', 'No, caffeine never leaves the body'], a: 0, hint: 'No nucleus is involved.' },
                 { q: 'A label on Ariel’s coffee says “contains a tiny bit of carbon-14”. Should she panic?', c: ['No: all food from living things has a little carbon-14. It’s part of background radiation', 'Yes: throw it in the sea', 'Yes: carbon-14 is gamma', 'No: carbon-14 is not radioactive'], a: 0, hint: 'You eat carbon-14 every day.' }] }
      ],
      doors: [
        { id: 'obs-door', at: [15, 6], out: [15, 7], enter: true, look: 'sealdoor', name: 'the Skyglass Observatory', crew: 'tavi', after: true,
          locked: 'Lesson 6 first. Clear everything out here, the Glow King too, before the observatory.',
          needs: 'Observatory unsealed', needsLines: ['Sealed tight: three crystal locks, red, blue and gold.', 'We need the ray cannon, and the cannon needs all three cores from the ray stands.'] }
      ],
      inside: {
        name: 'the Skyglass Observatory', map: 'dome', start: [8, 10],
        enterLine: 'Dust everywhere, but the big telescope still works. Talk to Mira before you touch anything.', enterCrew: 'pip',
        reading: { title: 'How far, and how do we know?', minSeconds: 60, paras: [
          'Space is too big for kilometers. Astronomers use bigger “rulers”. Inside the Solar System: 1 astronomical unit (AU) = the average distance from Earth to the Sun = 149.6 million km. Neptune is about 30 AU from the Sun.',
          'Light is fast (300,000 km every second), but not instant. Sunlight takes about 8 minutes to reach us, so we see the Sun as it was 8 minutes ago. Light from the nearest star, Proxima Centauri, takes about 4.2 years. Looking far away means looking back in time.',
          'For deep space: 1 light year = the distance light travels in one year, about 9.46 million million km. A light year is a distance, not a time. The center of our galaxy is about 26,000 light years away. The Andromeda Galaxy is about 2.5 million light years away. The farthest galaxies in Hubble’s deep-space photos are more than 13 billion light years away.',
          'Visible light is one small part of the electromagnetic (EM) spectrum. From long to short wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Gamma rays from the hill are the same family as light! The atmosphere blocks much of the spectrum, so telescopes are built on mountain tops or sent into space, like the Hubble Space Telescope (launched 1990).',
          'The Doppler effect: when an ambulance drives away, its siren sounds lower, because the waves are stretched. Light does the same thing: light from an object moving away is stretched to a longer wavelength, toward the red end. This is red-shift.',
          'In 1929 Edwin Hubble found that the light from almost every galaxy is red-shifted, and that the farther away a galaxy is, the bigger its red-shift. So galaxies are moving apart: the Universe is expanding. Run that backward and everything started very close together, very hot and dense: the Big Bang, about 13.8 billion years ago.',
          'Two more pieces of evidence for the Big Bang: (1) a faint microwave “glow” comes from every direction in the sky (the cosmic microwave background), the leftover heat of the early Universe; (2) nucleosynthesis: the first minutes after the Big Bang built the nuclei of the lightest elements, mostly hydrogen and helium, which is what most of the Universe is still made of. Heavier elements were built later, inside stars.'
        ], source: 'Lesson 7 · Sciences MYP 4 and 5, chapter 10, pages 263–273' },
        props: [{ kind: 'bigscope', at: [7, 1] }],
        people: [
          { crew: 'mira', at: [6, 9], facing: 'right', briefing: true,
            lines: ['You made it up! You blasted the door? Well, nobody else had the key. Welcome to the Skyglass Observatory.', 'Down there, nuclei break apart. Up here, we look at where nuclei were first built.', 'And remember gamma rays? They’re part of the same family as light: the electromagnetic spectrum. Our telescopes see all of it.', 'Read the observatory logbook, then find out how far away everything is.'] },
          { crew: 'pip', at: [12, 9], facing: 'left',
            lines: ['A light year sounds like a time, but it’s a distance. Time flies like an arrow. Light years don’t fly anywhere: they’re a length.', 'I tried to read a book about anti-gravity. Couldn’t put it down.'] }
        ],
        things: [
          { id: 'hubble', at: [15, 4], look: 'note', name: 'An astronomer’s notebook', lines: ['1929, copied from Edwin Hubble: the farther away a galaxy is, the faster it is moving away from us.', 'Underneath, in pencil: “So yesterday the Universe was smaller. And the day before, smaller still…”', 'And in the margin: “Every galaxy is leaving. Was it something I said?”'] },
          { id: 'sticky', at: [2, 3], look: 'note', name: 'Mira’s sticky note', lines: ['Note to self: don’t trust the Sun’s selfies. They’re 8 minutes old.', 'Why did the Sun skip school? It already had a million degrees.', 'The Big Bang: the original “it’s been a while”. 13.8 billion years, to be exact.'] }
        ],
        glass: [[1, 1], [16, 1], [16, 9], [1, 10]],
        potions: [[15, 6]],
        missions: [
          { id: 'rank', kind: 'assemble', at: [11, 3], station: 'telescope', crew: 'mira', topic: 'Light and distance',
            title: 'The longest ruler', prompt: 'Point the telescope at each object. Put them in order, nearest to farthest.',
            cards: [{ id: 'moon', label: 'Moon', name: '1.3 light seconds' }, { id: 'sun', label: 'Sun', name: '8 light minutes' }, { id: 'nep', label: 'Neptune', name: '4 light hours' },
                    { id: 'prox', label: 'Proxima Centauri', name: '4.2 light years' }, { id: 'mw', label: 'Milky Way center', name: '26,000 light years' },
                    { id: 'andro', label: 'Andromeda', name: '2.5 million light years' }, { id: 'deep', label: 'Hubble deep field', name: '13 billion light years' }],
            need: ['moon', 'sun', 'nep', 'prox', 'mw', 'andro', 'deep'], ordered: true, orderHint: 'Nearest on the left.',
            hint: 'Light seconds, then minutes, then hours, then years, then thousands, millions, billions.',
            then: { q: 'The light from which object is the OLDEST when it reaches us?', c: ['Hubble deep-field galaxies', 'the Moon', 'the Sun', 'Proxima Centauri'], a: 0, hint: 'Farthest away = longest trip.' },
            makes: 'Star map' },
          { id: 'dial', kind: 'assemble', at: [14, 9], station: 'beacon', crew: 'mira', topic: 'The EM spectrum',
            title: 'The spectrum dial', prompt: 'The telescope’s spectrum dial fell apart. Put the waves back in order: longest wavelength first.',
            cards: [{ id: 'radio', label: 'Radio', name: '' }, { id: 'micro', label: 'Microwave', name: '' }, { id: 'ir', label: 'Infrared', name: '' }, { id: 'vis', label: 'Visible', name: '' },
                    { id: 'uv', label: 'Ultraviolet', name: '' }, { id: 'xray', label: 'X-ray', name: '' }, { id: 'gam', label: 'Gamma', name: '' }],
            need: ['radio', 'micro', 'ir', 'vis', 'uv', 'xray', 'gam'], ordered: true, orderHint: 'Longest wavelength on the left.',
            hint: 'Radio is longest. Gamma, from the hill, is shortest. Visible light is in the middle.',
            then: { q: 'Which wave on the dial has the most energy?', c: ['Gamma', 'Radio', 'Visible', 'Infrared'], a: 0, hint: 'Shortest wavelength, most energy: the one from the hill.' },
            makes: 'Spectrum dial' },
          { id: 'chart', kind: 'vocab', at: [3, 2], station: 'starchart', crew: 'mira', topic: 'Lesson 7 words',
            title: 'Big Bang words', prompt: 'The labels fell off the star chart. Tap a word, then the meaning that matches it.',
            pairs: [['red-shift', 'Light stretched to longer wavelengths because the source moves away'], ['Doppler effect', 'Waves stretched or squashed by movement'],
                    ['Big Bang', 'The Universe began very hot and dense and has been expanding ever since'], ['nucleosynthesis', 'The building of new nuclei, like hydrogen and helium after the Big Bang'],
                    ['light year', 'A distance: how far light travels in a year'], ['astronomical unit', 'The average Earth–Sun distance']],
            hint: 'Clue words: stretched, movement, began, building nuclei, a distance, Earth–Sun.',
            makes: 'Star chart' }
        ],
        stops: [
          { id: 'q6', at: [14, 2], title: 'Logbook stop (worksheet Q6): light travel', minSeconds: 30, minChars: 50,
            task: 'Think it through as if you were explaining it to the person next to you.',
            ask: 'Why is the light year a distance and not a time? Why do astronomers say “looking far away is looking back in time”?',
            frame: 'A light year is how ___ light travels in ___. Because light takes time to travel, we see a star as it was ___.' },
          { id: 'q7', at: [1, 7], requires: 'Star map', title: 'Logbook stop (worksheet Q7): red-shift', minSeconds: 30, minChars: 60,
            task: 'Use the observatory logbook and the Big Bang words.',
            ask: 'What is red-shift, and how is it evidence for the Big Bang? Give one more piece of evidence.',
            frame: 'Red-shift means ___. Farther galaxies are more red-shifted, so ___. Another piece of evidence is ___.' }
        ],
        fog: [
          { name: 'Unit Urchin', kind: 'mite', at: [3, 5], crew: 'mira', tier: 1,
            intro: ['I’m the Unit Urchin. I measure everything. In the wrong units, mostly.', 'Sort out my rulers for me.'],
            q: '1 astronomical unit (AU) is…', c: ['the average Earth–Sun distance', 'the distance light travels in a year', 'the size of the Earth', 'the distance to the Moon'], a: 0, hint: 'Good for the Solar System.',
            more: [{ q: 'Which unit would you use for the distance to Neptune?', c: ['AU', 'light years', 'millimeters', 'degrees'], a: 0, hint: 'Neptune is in the Solar System: about 30 of them.' }] },
          { name: 'Lightyear Lynx', kind: 'cloudling', at: [14, 7], crew: 'mira', tier: 2,
            intro: ['I’m the Lightyear Lynx. Everyone thinks I’m a length of time. I’m not.', 'Get my units right and I’ll let you pass.'],
            q: 'A light year is a unit of…', c: ['distance', 'time', 'speed', 'brightness'], a: 0, hint: 'How far light goes in one year.',
            more: [{ q: 'Light from the Sun takes about 8 minutes to reach us. So we see the Sun…', c: ['as it was 8 minutes ago', 'as it is right now', '8 minutes in the future', '8 years ago'], a: 0, hint: 'The light left the Sun before you saw it.' },
                   { q: 'The Andromeda Galaxy is 2.5 million light years away. The light we see left it…', c: ['2.5 million years ago', '2.5 million seconds ago', 'just now', '2.5 years ago'], a: 0, hint: 'One light year of distance = one year of travel.' }] },
          { name: 'Spectrum Sprite', kind: 'electron', at: [11, 6], crew: 'mira', tier: 2,
            intro: ['I’m the Spectrum Sprite. I come in seven flavors, and you can only see one of them.', 'Line them up for me.'],
            q: 'Which list goes from LONGEST to SHORTEST wavelength?', c: ['radio, microwave, infrared, visible, ultraviolet, X-ray, gamma', 'gamma, X-ray, visible, radio', 'visible, radio, gamma', 'ultraviolet, radio, gamma, infrared'], a: 0, hint: 'Radio first, gamma last.',
            more: [{ q: 'Gamma rays and visible light are both…', c: ['part of the electromagnetic spectrum', 'particles with mass', 'stopped by paper', 'sound waves'], a: 0, hint: 'Same family, different wavelength.' },
                   { q: 'Why is the Hubble Space Telescope in space?', c: ['the atmosphere blocks much of the radiation from space', 'it is closer to the stars', 'it is darker at night there', 'it is cheaper'], a: 0, hint: 'What is between a ground telescope and space?' }] },
          { name: 'Doppler Dolphin', kind: 'jelly', at: [2, 8], crew: 'mira', tier: 2,
            intro: ['Eeee-oww! I’m the Doppler Dolphin. I sound higher coming and lower going.', 'Waves, stretching and squashing. Prove you get it.'],
            q: 'An ambulance drives away from you. Its siren sounds…', c: ['lower, because the waves are stretched', 'higher', 'the same', 'louder'], a: 0, hint: 'Moving away stretches the waves.',
            more: [{ q: 'Light from a galaxy moving away from us is…', c: ['red-shifted to longer wavelengths', 'blue-shifted', 'unchanged', 'turned into gamma rays'], a: 0, hint: 'Same stretching as the siren.' },
                   { q: 'Light from a star moving toward us would be…', c: ['blue-shifted', 'red-shifted', 'unchanged', 'turned into sound'], a: 0, hint: 'Squashed waves, shorter wavelength.' }] }
        ],
        doors: [{ id: 'dome-exit', at: [8, 11], exit: true, look: 'doorway', name: 'the way back outside' }]
      },
      boss: { name: 'The Red Giant', at: [8, 5], inside: true, crew: 'mira',
        q: 'Hubble found that the farther a galaxy is, the bigger its red-shift. This means…', c: ['the Universe is expanding', 'galaxies are moving toward us', 'the Universe is static', 'light gets redder with age'], a: 0, hint: 'Red-shift = moving away.',
        intro: ['I am the Red Giant. I’m not angry, I’m just red-shifted.', 'Five questions on where everything came from. Ready?'],
        more: [{ q: 'Which of these is evidence for the Big Bang?', c: ['the cosmic microwave background', 'the Moon’s phases', 'the seasons', 'the tides'], a: 0, hint: 'A faint glow from every direction.' },
               { q: 'Nucleosynthesis in the first few minutes after the Big Bang made mostly…', c: ['hydrogen and helium', 'iron and gold', 'carbon and oxygen', 'uranium'], a: 0, hint: 'The two lightest elements.' },
               { q: 'About how old is the Universe?', c: ['13.8 billion years', '4.6 billion years', '13.8 million years', '6,000 years'], a: 0, hint: '4.6 billion is the age of the Earth.' },
               { q: 'Why does looking farther out into space mean looking further back in time?', c: ['Light takes longer to reach us from farther away', 'Telescopes are slow', 'Distant stars are older than near ones', 'Space bends time backward'], a: 0, hint: 'Light travel time.' }] }
    }
  ]
};
