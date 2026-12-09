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
        name: 'the inside of a cell', map: 'cell', start: [2, 18],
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
    }
  ]
};
