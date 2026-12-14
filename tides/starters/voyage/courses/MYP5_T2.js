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
      pal: [13, 13],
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
      /* Glowstone Isle (Dillon, 14 Dec 2026): lesson 6 review first (alpha, beta, gamma, the Geiger–Müller tube,
         half-life and the decay game), then lesson 7 learning inside the observatory (scale of the Universe and light).
         Part 1: three ray stands, each a Geiger–Müller absorber test plus questions, charge the alpha, beta and gamma
         cores in turn; the ray cannon uses them to shatter the three crystal locks on the observatory door.
         Part 2: the observatory has its own reading (lesson 7) and its own monsters; the boss waits inside.
         Lesson 6 is the Criterion C cornerstone, so the island is for lesson 7 (or after lesson 6 as homework),
         never during the cornerstone itself. Content: unit plan MYP5_T2 lessons 6 and 7, textbook ch 9 pp 258–263
         and ch 10 pp 264–271. */
      id: 'L06', lessons: '6–7', uses: { 6: 'review', 7: 'learning' }, name: 'Glowstone Isle', map: 'glowstone', start: [15, 17],
      quiz: [
        {"topic": "Radiation", "q": "Which radiation is stopped by a sheet of paper?", "c": ["Alpha", "Beta", "Gamma", "None of them"], "a": 0, "hint": "The heavy, short-range one."},
        {"topic": "Radiation", "q": "Which radiation is the most strongly ionising?", "c": ["Alpha", "Beta", "Gamma", "They are all the same"], "a": 0, "hint": "Hits hard, doesn’t get far."},
        {"topic": "Half-life", "q": "A source has a half-life of 3 hours. What fraction is left after 9 hours?", "c": ["One eighth", "One third", "One half", "None"], "a": 0, "hint": "9 hours = 3 half-lives: ½ × ½ × ½."},
        {"topic": "Light and distance", "q": "A light year measures…", "c": ["distance", "time", "speed", "brightness"], "a": 0, "hint": "How far light goes in a year."},
        {"topic": "Light and distance", "q": "A galaxy’s light is red-shifted. The galaxy is…", "c": ["moving away from us", "moving towards us", "standing still", "getting hotter"], "a": 0, "hint": "Stretched waves: moving away."},
        {"topic": "The Big Bang", "q": "Which of these supports the Big Bang model?", "c": ["The cosmic microwave background", "The phases of the Moon", "The seasons", "Tides"], "a": 0, "hint": "A faint glow from every direction in the sky."}
      ],
      brief: 'Unstable nuclei decay at random and give out ionising radiation. Alpha (a helium nucleus, +2) ionises most strongly, travels a few cm in air and is stopped by paper. Beta (a fast electron, −1) is in between and is stopped by a few mm of aluminium. Gamma (an electromagnetic wave, no mass, no charge) ionises least, travels furthest and is only reduced by thick lead or concrete. Half-life is the time for half the unstable nuclei to decay. Inside the observatory: an astronomical unit and a light year measure distance; light takes time to reach us, so we see the past; red-shift shows galaxies moving away, which supports the Big Bang.',
      words: ['ionising radiation', 'alpha particle', 'beta particle', 'gamma radiation', 'Geiger–Müller tube', 'background radiation', 'half-life', 'radioactive decay', 'astronomical unit', 'light year', 'electromagnetic radiation', 'red-shift', 'Doppler effect', 'Big Bang', 'nucleosynthesis'],
      pages: 'Sciences MYP 4 and 5 textbook, chapter 9 pages 258–263 (radiation) and chapter 10 pages 264–271 (the Universe)',
      reading: { title: 'Alpha, beta, gamma and half-life (lesson 6 recap)', minSeconds: 75, paras: [
        'Some atoms have an unstable nucleus. Sooner or later it decays and gives out radiation. This radiation is ionising: it knocks electrons off the atoms it passes, turning them into ions. That is what makes it useful, and what makes it dangerous to living cells. There are three kinds: alpha, beta and gamma.',
        'Alpha (α) is 2 protons and 2 neutrons stuck together: a helium nucleus, charge +2, heavy. It is the most strongly ionising, so it uses up its energy fast. It only travels a few centimetres in air and a sheet of paper (or your skin) stops it. Think of a cannonball: it hits very hard, but it doesn’t get far.',
        'Beta (β) is a fast-moving electron that comes out of the nucleus when a neutron turns into a proton. Charge −1, almost no mass. It ionises less than alpha but more than gamma. It travels about a metre in air, passes through paper, and is stopped by a few millimetres of aluminium.',
        'Gamma (γ) is an electromagnetic wave, like light but with far more energy. No mass, no charge. It is the least ionising but the most penetrating: it crosses a room of air and goes through paper and aluminium. Thick lead or concrete only reduces it.',
        'A Geiger–Müller tube counts how many ionising particles or rays reach it: the count rate. Put absorbers in between and watch what stops each kind. The count never drops to zero, because background radiation from rocks, space, food and medical scans is always around us.',
        'Uses: gamma kills cancer cells (radiotherapy) and sterilises sealed medical equipment; beta checks the thickness of paper and foil; alpha sources sit inside smoke alarms. Stay safe with sources: use tongs, keep your distance, keep the time short.',
        'Half-life is the time it takes for half the unstable nuclei in a sample to decay. Nobody can say when ONE nucleus will decay, just as nobody can say which die will roll a 6. But a large number of them always follows the same curve. In the decay game, each die has a 1 in 6 chance each round, so about half are gone after roughly 4 rounds.'
      ], source: 'Lesson 6 recap · Sciences MYP 4 and 5, chapter 9' },
      palQ: { q: 'Fizz wants to know: which radiation is a fast-moving electron from the nucleus?', c: ['Beta', 'Alpha', 'Gamma', 'Background'], a: 0, hint: 'Charge −1, almost no mass.' },
      people: [
        { crew: 'tavi', at: [17, 15], facing: 'left', briefing: true,
          lines: ['Welcome to Glowstone Isle. The rocks here glow, so mind where you step.', 'The old observatory up the hill was sealed with three crystal locks. Only the right ray cracks each one.', 'Charge the three ray stands first: alpha, then beta, then gamma. Each stand has a Geiger–Müller tube so you can test the ray before you trust it.', 'Then fire the ray cannon at the door. Inside is today’s lesson: how far away things are in space, and what their light tells us.', 'Read the logbook first. It’s the lesson 6 recap.'] },
        { crew: 'pip', at: [11, 14], facing: 'right',
          lines: ['Tip: alpha hits hardest but only up close. Gamma reaches furthest but hardly ionises anything. Beta sits in the middle.', 'The tube clicks for every ray that reaches it. Background radiation means the count never gets to zero.'] }
      ],
      pal: [12, 16],
      props: [{ kind: 'observatory', at: [13, 2] }],
      things: [
        { id: 'safety', at: [20, 15], look: 'board', name: 'Radiation safety notice', lines: ['RADIATION SAFETY. Handle sources with tongs. Keep them in their lead-lined box. Don’t point them at anyone.', 'Scribbled underneath: “Time, distance, shielding.”'] },
        { id: 'becquerel', at: [5, 8], look: 'note', name: 'A dusty notebook', lines: ['Paris, 1896. Henri Becquerel left uranium salts on a photographic plate wrapped in black paper, in a drawer.', 'When he developed the plate, it was fogged anyway. Something came out of the uranium and went straight through the paper.', 'That was the discovery of radioactivity.'] },
        { id: 'leadbox', at: [25, 15], look: 'goldchest', name: 'Lead-lined chest', chest: true, glass: 4, lines: ['A heavy lead-lined chest. Whatever was in here, the lead kept it in…'], opened: ['Four pieces of sea glass. No source, luckily.'] }
      ],
      glass: [[4, 7], [26, 7], [10, 4], [20, 4], [6, 14], [23, 10], [18, 16]],
      potions: [[3, 11], [26, 12]],
      missions: [
        { id: 'standA', kind: 'raystand', at: [8, 12], station: 'standa', crew: 'tavi', topic: 'Alpha',
          title: 'The alpha stand', prompt: 'Test the alpha source. Put each absorber between it and the Geiger–Müller tube and watch the count rate.',
          ray: { name: 'Alpha', sym: 'α', col: '#ff6f61', look: 'blobs' }, counts: { none: 860, paper: 22, aluminium: 21, lead: 20 },
          qs: [
            { q: 'Which absorber was the first to bring the count rate down to about the background count?', c: ['A sheet of paper', '3 mm aluminium', '2 cm lead', 'None of them'], a: 0, hint: 'Look at the table: the count dropped as soon as the paper went in.' },
            { q: 'What is an alpha particle?', c: ['2 protons and 2 neutrons: a helium nucleus', 'A fast electron from the nucleus', 'An electromagnetic wave', 'A single proton'], a: 0, hint: 'Heavy, with a charge of +2.' },
            { q: 'Even with 2 cm of lead in the way, the tube still counts about 20 per minute. Why?', c: ['Background radiation from rocks, space and food is always there', 'Some alpha leaks through the lead', 'The lead is giving out alpha', 'The tube is broken'], a: 0, hint: 'It counts that much with no source at all.' },
            { q: 'Alpha is the most strongly ionising radiation. Why does that give it such a short range?', c: ['It loses its energy fast by ionising the air particles it hits', 'The source pulls it back', 'It is too light to travel far', 'Air is a good conductor'], a: 0, hint: 'Every ion it makes costs it energy.' }
          ],
          makes: 'Alpha core' },
        { id: 'standB', kind: 'raystand', at: [16, 12], station: 'standb', crew: 'tavi', topic: 'Beta', requires: 'Alpha core', locked: ['This stand is cold. Charge the alpha stand first, over on the west side.'],
          title: 'The beta stand', prompt: 'Now the beta source. Same test: try every absorber and watch the count rate.',
          ray: { name: 'Beta', sym: 'β', col: '#5aa9ff', look: 'dots' }, counts: { none: 640, paper: 615, aluminium: 24, lead: 21 },
          qs: [
            { q: 'Which absorber stopped beta?', c: ['3 mm aluminium', 'A sheet of paper', 'Only the lead', 'Nothing stopped it'], a: 0, hint: 'Paper hardly changed the count.' },
            { q: 'What is a beta particle?', c: ['A fast-moving electron given out by the nucleus', 'A helium nucleus', 'An electromagnetic wave', 'A neutron'], a: 0, hint: 'A neutron turns into a proton and shoots this out.' },
            { q: 'What is the charge on a beta particle?', c: ['−1', '+2', '0', '+1'], a: 0, hint: 'Same as any electron.' },
            { q: 'How does beta’s ionising power compare with the other two?', c: ['Less than alpha, more than gamma', 'More than alpha', 'Less than gamma', 'All three ionise the same'], a: 0, hint: 'It’s the one in the middle, for range too.' }
          ],
          makes: 'Beta core' },
        { id: 'standG', kind: 'raystand', at: [24, 12], station: 'standg', crew: 'tavi', topic: 'Gamma', requires: 'Beta core', locked: ['Cold. Charge the beta stand in the middle first.'],
          title: 'The gamma stand', prompt: 'Last one: the gamma source. Try every absorber. Watch what the lead does.',
          ray: { name: 'Gamma', sym: 'γ', col: '#ffd35c', look: 'wave' }, counts: { none: 480, paper: 478, aluminium: 465, lead: 250 },
          qs: [
            { q: '2 cm of lead cut the gamma count to about half. What does that show?', c: ['Gamma is very penetrating: thick lead reduces it but doesn’t stop it', 'Lead makes gamma', 'Gamma is stopped by paper', 'Gamma is strongly ionising'], a: 0, hint: 'It didn’t get anywhere near the background count.' },
            { q: 'What is gamma radiation?', c: ['An electromagnetic wave with no mass and no charge', 'A fast electron', 'A helium nucleus', 'A beam of neutrons'], a: 0, hint: 'A relative of light.' },
            { q: 'Hospitals sterilise syringes that are already sealed in plastic packs. Why use gamma?', c: ['It passes through the packaging and kills the microbes inside', 'It is stopped by plastic', 'It is the most ionising radiation', 'It makes the syringes glow'], a: 0, hint: 'The pack stays sealed, so the radiation has to get through it.' },
            { q: 'Rank them from most to least penetrating.', c: ['Gamma, beta, alpha', 'Alpha, beta, gamma', 'Beta, gamma, alpha', 'Alpha, gamma, beta'], a: 0, hint: 'Penetrating is the opposite order to ionising.' }
          ],
          makes: 'Gamma core' },
        { id: 'cannon', kind: 'rays', at: [12, 8], station: 'raygun', crew: 'tavi', topic: 'Using the rays', requires: 'Gamma core', locked: ['The cannon needs all three cores. Charge the alpha, beta and gamma stands first.'],
          title: 'Break the seal', breaks: 'obs-door',
          prompt: 'Three crystal locks seal the observatory door. Pick a lock, then fire the ray that will shatter it.',
          rule: 'Rule of the locks: a crystal shatters only when it is hit by the most strongly ionising ray that can actually reach it. Distance through air and anything in the way both count.',
          rays: [
            { id: 'alpha', name: 'Alpha', sym: 'α', col: '#ff6f61', look: 'blobs', core: 'Alpha core', ion: 3, range: 5, stoppedBy: ['paper', 'aluminium', 'lead'], stopLine: 'A single sheet of paper stops alpha.', rangeLine: 'Alpha ionises so strongly that it uses up its energy in a few centimetres of air.' },
            { id: 'beta', name: 'Beta', sym: 'β', col: '#5aa9ff', look: 'dots', core: 'Beta core', ion: 2, range: 100, stoppedBy: ['aluminium', 'lead'], stopLine: 'A few millimetres of aluminium stop beta.', rangeLine: 'Beta only gets about a metre through air.' },
            { id: 'gamma', name: 'Gamma', sym: 'γ', col: '#ffd35c', look: 'wave', core: 'Gamma core', ion: 1, range: 100000, stoppedBy: [], stopLine: '', rangeLine: '' }
          ],
          targets: [
            { name: 'The red lock', where: '2 cm away, nothing in front', cm: 2, shield: 'none', shieldName: '', win: 'Alpha! Up close nothing ionises harder. The red crystal cracks right through.' },
            { name: 'The blue lock', where: '50 cm away, behind a sheet of paper', cm: 50, shield: 'paper', shieldName: 'the sheet of paper', win: 'Beta slips through the paper and still packs a punch. Crack!' },
            { name: 'The gold lock', where: '5 m away, behind 5 mm of aluminium', cm: 500, shield: 'aluminium', shieldName: '5 mm of aluminium', win: 'Only gamma gets that far, through aluminium too. Shattered!' }
          ],
          doneText: 'The seal is gone. The way into the observatory is open.',
          then: { q: 'Alpha is the most strongly ionising ray. Why couldn’t it open the gold lock?', c: ['Paper and aluminium stop it, and it only travels a few cm in air', 'It is too weak to ionise anything', 'It has no charge', 'Gamma rays block it'], a: 0, hint: 'Ionising strongly and travelling far don’t go together.' },
          makes: 'Observatory unsealed' }
      ],
      stops: [
        { id: 'dice', at: [7, 9], title: 'Logbook stop: the decay game', minSeconds: 30, minChars: 60,
          task: 'Your group started with 60 dice and took out every die that showed a 6 each round. Dice left after rounds 0 to 6: 60, 50, 42, 35, 29, 24, 20.',
          ask: 'Estimate the half-life in rounds. Then explain why you can’t predict when one die will “decay”, but you can predict what the whole group does.',
          frame: 'After about ___ rounds, half the dice had decayed, so the half-life is about ___ rounds. One die is ___, but a large group ___' }
      ],
      challenge: { sp: 'nucling', kind: 'nucling', name: 'Nucling', at: [26, 14], crew: 'tavi', topic: 'Radioactive decay',
        intro: ['✊ I’m Nucling, an unstable nucleus. I might decay in a second, or in a thousand years. Even I don’t know.', 'Beat me in a battle and I’ll join your crew. Ready?'],
        joinLine: 'Random alone, unstoppable together. Let’s go!',
        q: 'In beta decay, a neutron in the nucleus turns into…', c: ['a proton and a fast electron (the beta particle)', 'an alpha particle', 'two neutrons', 'a gamma ray and nothing else'], a: 0, hint: 'The nucleus gains a proton.',
        more: [{ q: 'When a nucleus gives out an alpha particle, it loses…', c: ['2 protons and 2 neutrons', '1 electron', 'nothing, only energy', '1 neutron'], a: 0, hint: 'An alpha particle IS a helium nucleus.' },
               { q: 'Gamma rays often come out along with alpha or beta. What does the nucleus lose when it gives out gamma?', c: ['Energy, but no particles', '2 protons', 'An electron', 'Its whole charge'], a: 0, hint: 'Gamma has no mass and no charge.' },
               { q: 'Why do we call radioactive decay random?', c: ['You can’t predict when any one nucleus will decay', 'It only happens on some days', 'Every nucleus decays at once', 'It depends on the temperature'], a: 0, hint: 'Like one die: maybe this roll, maybe the next.' }] },
      fog: [
        { name: 'Geiger Bat', kind: 'bat', at: [21, 8], crew: 'pip', tier: 1,
          intro: ['Click. Click-click. I’m the Geiger Bat. I hear every ionising event on this island.', 'Bet you don’t know what I’m counting.'],
          q: 'What does a Geiger–Müller tube measure?', c: ['The count rate: how many ionising particles or rays reach it each minute', 'The temperature of a source', 'The half-life, directly', 'The mass of an atom'], a: 0, hint: 'Count rate.',
          more: [{ q: 'Background radiation comes from…', c: ['natural and human sources all around us: rocks, space, food, medical scans', 'only nuclear power stations', 'only the source on the bench', 'nowhere: it’s a fault in the tube'], a: 0, hint: 'It’s there even with no source.' }] },
        { name: 'Decay Dice Mite', kind: 'mite', at: [9, 15], crew: 'tavi', tier: 2,
          intro: ['I’m the Decay Dice Mite. I roll all day. Every time I get a 6, one of my legs drops off.', 'Half-life questions. Let’s see if you played the decay game properly.'],
          q: 'What is the half-life of a radioactive isotope?', c: ['The time for half the unstable nuclei in a sample to decay', 'Half the time it takes for all of them to decay', 'The time for one nucleus to decay', 'Half the mass of the atom'], a: 0, hint: 'Half the nuclei, not half the time.',
          more: [{ q: 'A sample has 800 unstable nuclei and a half-life of 2 days. How many are left after 6 days?', c: ['100', '200', '400', '0'], a: 0, hint: '6 days = 3 half-lives: 800 → 400 → 200 → 100.' },
                 { q: 'In the decay game, a die decays when it shows a 6. Can you predict which die decays next?', c: ['No: each die is random, but a large group follows a pattern', 'Yes: the one rolled first', 'Yes: the heaviest die', 'Yes: every die decays after six rolls'], a: 0, hint: 'Random for one, predictable for many.' },
                 { q: 'Why does the decay game use lots of dice and not just three?', c: ['A large number gives a smooth, predictable decay curve', 'Dice only decay in groups', 'Fewer dice decay faster', 'It makes the half-life longer'], a: 0, hint: 'Same reason Mendel counted thousands of peas.' }] },
        { name: 'Lead-Shell Crab', kind: 'crab', at: [25, 9], crew: 'tavi', tier: 2,
          intro: ['I’m the Lead-Shell Crab. Twenty centimetres of lead on my back. Nothing gets through. Well, almost nothing.', 'Answer my questions on how people USE radiation.'],
          q: 'Doctors aim gamma rays at a tumour from outside the body. Why gamma?', c: ['It penetrates the body to reach the tumour and kills the cancer cells', 'Skin stops it', 'It has the shortest range', 'It is a heavy particle'], a: 0, hint: 'It has to get through to the tumour.',
          more: [{ q: 'Smoke alarms contain an alpha source. Why is it safe on your ceiling?', c: ['A few cm of air and the alarm’s case stop alpha, so it can’t reach you', 'Alpha is not ionising', 'Alpha passes through people harmlessly', 'The alarm turns alpha into light'], a: 0, hint: 'Short range.' },
                 { q: 'Why is an alpha source most dangerous if it gets INSIDE the body?', c: ['It is strongly ionising, so all its energy goes into damaging nearby cells', 'It travels through the whole body', 'It turns into gamma', 'It isn’t dangerous inside'], a: 0, hint: 'Outside, your skin stops it. Inside, nothing does.' },
                 { q: 'Which is the safe way to handle a radioactive source?', c: ['Tongs, arm’s length, as short a time as possible', 'Pick it up to look closely', 'Keep it in your pocket', 'Leave it out of its box'], a: 0, hint: 'Time, distance, shielding.' }] }
      ],
      doors: [
        { id: 'obs-door', at: [15, 6], out: [15, 7], enter: true, look: 'sealdoor', name: 'the Skyglass Observatory', crew: 'tavi', after: true,
          locked: 'Lesson 6 first. Clear everything out here before the observatory.',
          needs: 'Observatory unsealed', needsLines: ['Sealed tight: three crystal locks, red, blue and gold.', 'We need the ray cannon, and the cannon needs all three cores from the ray stands.'] }
      ],
      inside: {
        name: 'the Skyglass Observatory', map: 'dome', start: [8, 10],
        enterLine: 'Dust everywhere, but the big telescope still works. Talk to Mira before you touch anything.', enterCrew: 'pip',
        reading: { title: 'Light from far away (lesson 7)', minSeconds: 75, paras: [
          'Space is so big that kilometres stop being useful. Inside the Solar System astronomers use the astronomical unit (AU): the average distance from Earth to the Sun, about 150 million km.',
          'For stars and galaxies they use the light year (ly). It is a DISTANCE, not a time: how far light travels in one year, about 9.5 million million km. Light moves at 300 000 km every second. Proxima Centauri, the nearest star after the Sun, is about 4.2 light years away.',
          'Light takes time to reach us, so everything we see in the sky is in the past. We see the Moon as it was about 1.3 seconds ago, the Sun about 8 minutes ago, Proxima Centauri 4.2 years ago, and the Andromeda Galaxy about 2.5 million years ago. The further away, the further back in time.',
          'Light is electromagnetic radiation. When a source moves away from you, its waves get stretched out. You hear it when an ambulance drives off and the siren drops in pitch: that is the Doppler effect. Stretched light has a longer wavelength, so it shifts towards the red end of the spectrum: red-shift. A source coming towards you is blue-shifted.',
          'In 1929 Edwin Hubble found that light from almost every distant galaxy is red-shifted, and the further away the galaxy, the bigger the red-shift. So galaxies are moving apart: the Universe is expanding.',
          'Run that backwards and everything was once squeezed together, very hot and dense, about 13.8 billion years ago: the Big Bang. The evidence: the red-shift of galaxies; the cosmic microwave background, a faint glow left over from the early Universe that comes from every direction; and the amount of hydrogen and helium made in the first few minutes (nucleosynthesis). Heavier elements were made much later, inside stars.'
        ], source: 'Lesson 7 · Sciences MYP 4 and 5, chapter 10' },
        props: [{ kind: 'bigscope', at: [7, 1] }],
        people: [
          { crew: 'mira', at: [6, 9], facing: 'right', briefing: true,
            lines: ['You blasted the door? Well, nobody else had the key. Welcome to the Skyglass Observatory.', 'Out there you revised lesson 6. In here it’s lesson 7: how far away things are in space, and what their light tells us.', 'Read this first. The star creatures in here won’t make any sense without it.'] },
          { crew: 'pip', at: [12, 9], facing: 'left',
            lines: ['A light year sounds like a time, but it’s a distance. Don’t let the star creatures trick you.', 'The cards for the telescope: one is on the floor, the creatures carry the rest.'] }
        ],
        pieces: [
          { id: 'moon', at: [2, 8], label: 'M', name: 'Moon card' },
          { id: 'sun', label: 'S', name: 'Sun card' },
          { id: 'prox', label: 'P', name: 'Proxima Centauri card' },
          { id: 'andro', label: 'A', name: 'Andromeda Galaxy card' }
        ],
        things: [
          { id: 'hubble', at: [15, 4], look: 'note', name: 'An astronomer’s notebook', lines: ['1929, copied from Edwin Hubble: the further away a galaxy is, the faster it is moving away from us.', 'Underneath, in pencil: “So yesterday the Universe was smaller. And the day before, smaller still…”'] }
        ],
        glass: [[1, 1], [16, 1], [16, 9], [1, 10]],
        potions: [[15, 6]],
        missions: [
          { id: 'rank', kind: 'assemble', at: [11, 3], station: 'telescope', crew: 'mira', topic: 'Light and distance',
            title: 'What the telescope sees', prompt: 'Line up the four cards by how long their light takes to reach Earth, shortest first.',
            need: ['moon', 'sun', 'prox', 'andro'], ordered: true, orderHint: 'Shortest light travel time on the left.',
            hint: 'Moon about 1.3 seconds, Sun about 8 minutes, Proxima Centauri about 4.2 years, Andromeda about 2.5 million years.',
            then: { q: 'Which of these do you see as it was furthest back in time?', c: ['The Andromeda Galaxy', 'The Moon', 'The Sun', 'Proxima Centauri'], a: 0, hint: 'Longest light travel time = furthest in the past.' },
            makes: 'Telescope log' },
          { id: 'chart', kind: 'vocab', at: [3, 2], station: 'starchart', crew: 'mira', topic: 'Lesson 7 words',
            title: 'Label the star chart', prompt: 'The labels fell off the star chart. Tap a word, then the meaning that matches it.',
            pairs: [['astronomical unit', 'The average distance from Earth to the Sun, about 150 million km'], ['light year', 'The distance light travels in one year'],
                    ['electromagnetic radiation', 'Light and its relatives: radio, microwaves, X-rays, gamma'], ['red-shift', 'Light stretched to longer wavelengths because its source is moving away'],
                    ['Doppler effect', 'The change in wavelength when a wave’s source moves'], ['Big Bang', 'The Universe began hot and dense about 13.8 billion years ago and has expanded since'],
                    ['nucleosynthesis', 'Making new atomic nuclei, like hydrogen and helium just after the Big Bang']],
            hint: 'Clue words: Earth to Sun, one year, light and relatives, stretched, source moves, began, new nuclei.',
            makes: 'Star chart' }
        ],
        stops: [
          { id: 'pastlight', at: [14, 2], title: 'Logbook stop: looking back in time', minSeconds: 30, minChars: 60,
            task: 'Think it through as if you were explaining it to the person next to you.',
            ask: 'Explain why looking at a distant galaxy means looking back in time. Use the term light year correctly, and give one example with a number.',
            frame: 'Light travels ___. A galaxy ___ light years away means ___, so we see it as it was ___' }
        ],
        fog: [
          { name: 'Lumen the Light Year', kind: 'cloudling', drops: 'sun', at: [3, 5], crew: 'mira', tier: 1,
            intro: ['I’m Lumen. Everyone thinks I’m a length of time. I’m not.', 'Get my units right and I’ll hand over the Sun card.'],
            q: 'A light year is a unit of…', c: ['distance: how far light travels in a year', 'time: one year', 'speed: how fast light goes', 'brightness'], a: 0, hint: 'Lumen just told you what it isn’t.',
            more: [{ q: 'An astronomical unit (AU) is…', c: ['the average distance from Earth to the Sun, about 150 million km', 'the distance light travels in a year', 'the width of the Milky Way', 'the distance to the Moon'], a: 0, hint: 'Good for the Solar System.' },
                   { q: 'Which unit suits the distance to Proxima Centauri best?', c: ['Light years', 'Kilometres', 'Metres', 'Seconds'], a: 0, hint: 'About 4.2 of them.' }] },
          { name: 'The Doppler Wisp', kind: 'electron', drops: 'prox', at: [14, 7], crew: 'mira', tier: 2,
            intro: ['Neeee-ow! I’m the Doppler Wisp. I sound different coming and going.', 'Waves, stretching and squashing. Prove you get it and the Proxima card is yours.'],
            q: 'An ambulance siren sounds lower once it has passed you and is driving away. What happened to the sound waves?', c: ['They got stretched to a longer wavelength', 'They sped up', 'They got squashed to a shorter wavelength', 'They stopped'], a: 0, hint: 'Moving away stretches the waves.',
            more: [{ q: 'Light from a galaxy moving away from us shifts towards…', c: ['the red end: longer wavelength (red-shift)', 'the blue end: shorter wavelength', 'ultraviolet only', 'nothing: light can’t shift'], a: 0, hint: 'Same stretching as the siren.' },
                   { q: 'Light from a star moving towards us would be…', c: ['blue-shifted', 'red-shifted', 'unchanged', 'turned into sound'], a: 0, hint: 'Squashed waves, shorter wavelength.' }] },
          { name: 'The Red-Shift Raptor', kind: 'raptor', drops: 'andro', at: [9, 6], crew: 'mira', tier: 2,
            intro: ['RAWR. I’m the Red-Shift Raptor. Everything I chase runs away from me, and the further it is, the faster it runs.', 'Sounds like the Universe, doesn’t it? The Andromeda card, if you can explain it.'],
            q: 'Hubble found that the more distant a galaxy is, the bigger its red-shift. What does that tell us?', c: ['The Universe is expanding: galaxies are moving apart', 'Distant galaxies are hotter', 'The Milky Way is shrinking', 'Light slows down as it travels'], a: 0, hint: 'Red-shift means moving away.',
            more: [{ q: 'You look at the Sun (through a safe filter!). You see it as it was about…', c: ['8 minutes ago', '8 seconds ago', '8 years ago', 'right now'], a: 0, hint: 'It’s in the reading.' },
                   { q: 'Andromeda is about 2.5 million light years away. The light you see from it tonight left it…', c: ['about 2.5 million years ago', 'tonight', '2.5 years ago', '2.5 billion years ago'], a: 0, hint: 'One light year of distance = one year of travel.' }] }
        ],
        doors: [{ id: 'dome-exit', at: [8, 11], exit: true, look: 'doorway', name: 'the way back outside' }]
      },
      boss: { name: 'The Big Bang Echo', at: [8, 5], inside: true, crew: 'mira',
        q: 'Which of these is evidence for the Big Bang?', c: ['The red-shift of distant galaxies', 'The phases of the Moon', 'Day and night', 'The seasons'], a: 0, hint: 'Galaxies moving apart.',
        intro: ['I am the Big Bang Echo. I’ve been ringing for 13.8 billion years, from every direction at once.', 'Five questions on where everything came from. Ready?'],
        more: [{ q: 'The faint microwave glow that comes from every direction in the sky is…', c: ['the cosmic microwave background, left over from the early Universe', 'light reflected off the Moon', 'signals from mobile phones', 'gamma rays from the Sun'], a: 0, hint: 'An echo from the beginning.' },
               { q: 'Nucleosynthesis in the first few minutes after the Big Bang made mostly…', c: ['hydrogen and helium', 'iron and gold', 'carbon and oxygen', 'uranium'], a: 0, hint: 'The two lightest elements.' },
               { q: 'About how old is the Universe?', c: ['13.8 billion years', '4.6 billion years', '13.8 million years', '6,000 years'], a: 0, hint: '4.6 billion is the age of the Earth.' },
               { q: 'Why does looking further out into space mean looking further back in time?', c: ['Light takes longer to reach us from further away', 'Telescopes are slow', 'Distant stars are older than near ones', 'Space bends time backwards'], a: 0, hint: 'Light travel time.' }] }
    }
  ]
};
