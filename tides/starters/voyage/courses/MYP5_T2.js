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
    }
  ]
};
