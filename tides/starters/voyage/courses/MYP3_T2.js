/* Tides of Inquiry voyage · MYP 3 Sciences (grade 8) · Term 2: Nutrition and Energy.
   Open it with ?course=MYP3_T2. Same island parts as courses/MYP4_T2.js (the key is at the top of that file).

   The Gut Tower: a giant head on the market island. Walk in through the mouth, take the stairs down through the
   stomach and the helper organs into the small intestine, deliver each nutrient to the right blood vessel,
   and follow the glucose into a cell for respiration (lesson 4). Words from grade 8 lessons 1–4
   (school_data/exports/materials/MYP3_T2/vocab and the unit plan). No "villi": the class hasn't met it. */
window.VOYAGE = {
  id: 'myp3-t2', grade: 3,
  course: 'MYP 3 Sciences',
  world: 'Nutrition and Energy',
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
      id: 'L04', lessons: '3–4', name: 'the Gut Tower', theme: 'body', map: 'market', start: [15, 17],
      brief: 'Digestion breaks food into small molecules. Physical digestion (chewing, churning) makes smaller pieces; chemical digestion uses enzymes and acid. Amylase starts on starch in the mouth; pepsin starts on protein in the stomach; enzymes from the pancreas finish the job in the small intestine, and bile from the liver helps with fats. The small molecules diffuse into the blood in the small intestine. Cells use glucose and oxygen in aerobic respiration to release energy as ATP.',
      words: ['physical digestion', 'chemical digestion', 'enzyme', 'bolus', 'chyme', 'amylase', 'pepsin', 'absorption', 'diffusion', 'aerobic respiration', 'mitochondria', 'ATP'],
      pages: 'Sciences textbook, chapter 3, pages 66–73 (figure 3.14, page 65)',
      reading: { title: 'From your plate to your toe', minSeconds: 60, paras: [
        'A cell in your toe needs amino acids from the chicken in your lunch. But a piece of chicken is far too big to get into your blood. Food has to be broken down into small molecules first: that is digestion.',
        'Physical digestion breaks food into smaller pieces, by chewing or churning. Chemical digestion breaks the molecules apart with enzymes and acid. Each enzyme fits only one kind of food molecule, like a key fits one lock.',
        'The path: mouth, esophagus, stomach, small intestine, large intestine. In the mouth, chewing is physical digestion and the enzyme amylase starts on starch. The chewed ball you swallow is a bolus. In the stomach, churning and gastric acid work on it, and pepsin starts on protein. The watery mixture that leaves the stomach is chyme.',
        'The liver, gallbladder and pancreas are helpers: food never passes through them. The pancreas sends enzymes that finish digesting carbohydrates, proteins and fats. The liver makes bile, which helps with fats, and the gallbladder stores it until it is needed.',
        'In the small intestine (about 7 metres long, folded up inside you) the small molecules diffuse through the gut wall into the blood: absorption. Glucose, amino acids, and fatty acids with glycerol all go this way. The large intestine absorbs water. Fibre is not absorbed; it passes out.',
        'The blood carries glucose to every cell. In the mitochondria, aerobic respiration uses glucose and oxygen and releases energy, carried by a molecule called ATP. Carbon dioxide and water are left over. Without oxygen, anaerobic respiration releases much less energy.'
      ], source: 'Lessons 3 and 4 · Sciences textbook, chapter 3' },
      palQ: { q: 'Fizz is starving and wants quick energy. Which food is mostly carbohydrate?', c: ['Rice', 'Chicken', 'Butter', 'Water'], a: 0, hint: 'Which one is mostly starch?' },
      people: [
        { crew: 'mira', at: [15, 14], facing: 'down', briefing: true,
          lines: ['See that giant head at the top of the market? That’s the Gut Tower.', 'Food goes in through the mouth and comes out as energy for every cell. Today you follow it all the way.', 'Read the logbook first. Then pack a lunchbox at the stall and walk in through the mouth.'] },
        { crew: 'oldsaw', at: [8, 12], facing: 'right',
          lines: ['Best chicken rice in the market. Thirty years I’ve been cooking it.', 'Never once thought about where it goes afterwards. Mind you don’t get digested in there.'] }
      ],
      pal: [26, 13],
      props: [{ kind: 'head', at: [11, 3] }, { kind: 'awning', at: [5, 10] }, { kind: 'table', at: [6, 11] }, { kind: 'barrel', at: [9, 13] }, { kind: 'awning', at: [21, 10] }, { kind: 'table', at: [22, 11] }],
      glass: [[4, 8], [27, 11], [11, 13], [22, 14], [3, 12]],
      pieces: [
        { id: 'rice', label: 'C', name: 'a bowl of rice', at: [3, 9] },
        { id: 'chicken', label: 'P', name: 'grilled chicken', at: [23, 12] },
        { id: 'oil', label: 'F', name: 'peanut oil', at: [12, 14] }
      ],
      missions: [
        { id: 'lunch', kind: 'assemble', at: [19, 9], station: 'forge', crew: 'oldsaw',
          title: 'Pack the lunchbox', prompt: 'One food for each macronutrient. Put them in the order on the box: carbohydrate, then protein, then fat.',
          need: ['rice', 'chicken', 'oil'], ordered: true, orderHint: 'Carbohydrate on the left, then protein, then fat.',
          hint: 'Rice is mostly starch. Chicken builds muscle. Oil stores energy.',
          then: { q: 'Which macronutrient is used to build and repair the body?', c: ['Protein', 'Carbohydrate', 'Fat', 'Fibre'], a: 0, hint: 'Think muscles and skin.' },
          makes: 'Lunchbox' }
      ],
      stops: [
        { id: 'label', at: [8, 9], title: 'Logbook stop: your own lunch', minSeconds: 30, minChars: 40,
          task: 'Think of something you ate today.',
          ask: 'Name one food you ate today. Which macronutrient is it mostly, and what does your body use that nutrient for?',
          frame: 'I ate ___. It is mostly ___, which my body uses for ___' }
      ],
      fog: [
        { name: 'Sugar Sprite', kind: 'food', at: [24, 8], crew: 'mira', story: 'I’m all rice and noodles. Pure fuel. Catch me if you can!', q: 'Which macronutrient gives the body energy, like rice and bread?', c: ['Carbohydrate', 'Protein', 'Fibre', 'Water'], a: 0, hint: 'Starch is one of these.' }
      ],
      doors: [
        { id: 'mouth-door', at: [14, 8], out: [14, 9], enter: 'mouth', look: 'none', name: 'the mouth' }
      ],
      rooms: {
        mouth: {
          name: 'the mouth', map: 'gutroom', start: [8, 8], wash: [0xff6f8a, 0.15],
          enterLine: 'We’re in the mouth! Chewing starts here, and so does the first enzyme.', enterCrew: 'pip',
          people: [
            { crew: 'tavi', at: [3, 6], facing: 'right',
              lines: ['I’m measuring saliva. Glamorous, I know.', 'Saliva has amylase in it. It starts breaking starch down before you even swallow.', 'The stairs on the right go down the esophagus to the stomach.'] }
          ],
          glass: [[2, 2], [13, 1]],
          doors: [
            { id: 'mouth-out', at: [8, 9], out: [8, 8], exit: true, look: 'doorway' },
            { id: 'esophagus', at: [15, 4], out: [14, 4], enter: 'stomach', look: 'ladder', name: 'the esophagus' }
          ],
          fog: [
            { name: 'Chompy Bolus', kind: 'food', at: [5, 3], crew: 'pip', story: 'I was a mouthful of chicken rice. Then the teeth happened. Now I’m a soggy ball.', q: 'The ball of chewed food you swallow is called…', c: ['a bolus', 'chyme', 'gastric acid', 'an enzyme'], a: 0, hint: 'Chyme comes later, from the stomach.' },
            { name: 'Starch Smudge', kind: 'food', at: [11, 6], crew: 'tavi', story: 'Something in this spit is snipping my starch into pieces. Rude.', q: 'Which enzyme starts the chemical digestion of starch in the mouth?', c: ['Amylase', 'Pepsin', 'Bile', 'Gastric acid'], a: 0, hint: 'It’s in saliva, and it only fits starch.' }
          ]
        },
        stomach: {
          name: 'the stomach', map: 'gutroom', start: [2, 4], wash: [0x9be04a, 0.3],
          enterLine: 'Ugh, the acid. Keep moving. Churn, churn, churn.', enterCrew: 'pip',
          glass: [[13, 1], [2, 8]],
          potions: [[3, 7]],
          stops: [
            { id: 'twokinds', at: [7, 1], title: 'Logbook stop: two kinds of digestion', minSeconds: 30, minChars: 40,
              task: 'Use one example from the mouth and one from the stomach.',
              ask: 'Explain the difference between physical and chemical digestion. Give one example of each.',
              frame: 'Physical digestion is ___, for example ___. Chemical digestion is ___, for example ___' }
          ],
          doors: [
            { id: 'stomach-up', at: [0, 4], out: [1, 4], enter: 'mouth', look: 'ladder', name: 'back up to the mouth' },
            { id: 'stomach-down', at: [15, 6], out: [14, 6], enter: 'organs', look: 'ladder', name: 'down to the small intestine' }
          ],
          fog: [
            { name: 'Chicken Chunk', kind: 'food', at: [6, 4], crew: 'mira', story: 'Amylase tried to digest me in the mouth. Didn’t work. I’m PROTEIN.', q: 'Where does the chemical digestion of protein begin, and with which enzyme?', c: ['In the stomach, with pepsin', 'In the mouth, with amylase', 'In the large intestine, with bile', 'In the liver, with acid'], a: 0, hint: 'Each enzyme fits one kind of molecule. Which one fits protein?' },
            { name: 'Chyme Slime', kind: 'food', at: [10, 6], crew: 'pip', story: 'Churned, soaked in acid, and now I’m soup. Off to the small intestine.', q: 'The watery food mixture that leaves the stomach is called…', c: ['chyme', 'a bolus', 'bile', 'fibre'], a: 0, hint: 'Bolus goes mouth to stomach. What comes out?' },
            { name: 'Churn Golem', kind: 'organ', at: [12, 2], crew: 'mira', story: 'I squeeze. I churn. I do it all day. Nobody thanks me.', q: 'The stomach churning food into smaller pieces is…', c: ['physical digestion', 'chemical digestion', 'absorption', 'respiration'], a: 0, hint: 'No enzyme involved: just squeezing.' }
          ]
        },
        organs: {
          name: 'the helper organs', map: 'gutroom', start: [2, 4], wash: [0x6a2a8a, 0.18],
          enterLine: 'These are the helpers. Food never comes through here, but nothing gets fully digested without them.', enterCrew: 'mira',
          glass: [[2, 7], [13, 4]],
          doors: [
            { id: 'organs-up', at: [0, 4], out: [1, 4], enter: 'stomach', look: 'ladder', name: 'back up to the stomach' },
            { id: 'organs-down', at: [15, 6], out: [14, 6], enter: true, look: 'ladder', name: 'the small intestine' }
          ],
          fog: [
            { name: 'Lord Liver', kind: 'organ', at: [4, 2], crew: 'mira', story: 'I am the LIVER. Biggest organ in here. I make something very important for fat, and I do not get enough credit.', q: 'What does the liver make that helps digest fats?', c: ['Bile', 'Amylase', 'Pepsin', 'Chyme'], a: 0, hint: 'It’s green-yellow and gets stored next door.' },
            { name: 'Gall', kind: 'organ', at: [8, 6], crew: 'pip', story: 'The liver makes it. I just keep it. Like a fridge. A small, grumpy fridge.', q: 'Where is bile stored until it is needed?', c: ['The gallbladder', 'The stomach', 'The pancreas', 'The mouth'], a: 0, hint: 'Gall is a short name for something.' },
            { name: 'Pancreas Pete', kind: 'organ', at: [12, 2], crew: 'mira', story: 'I send a whole team of enzymes down the pipe. Carbs, proteins, fats: we finish them all.', q: 'What do the enzymes from the pancreas do in the small intestine?', c: ['Finish digesting carbohydrates, proteins and fats', 'Store bile', 'Absorb water', 'Make the food into a bolus'], a: 0, hint: 'The pancreas is a helper for ALL three macronutrients.' },
            { name: 'Grease Blob', kind: 'food', at: [11, 7], hp: 3, crew: 'mira', story: 'I’m a big blob of fat and NOTHING breaks me up. Nothing! …Is that bile?', q: 'Which two things work together to digest fat in the small intestine?', c: ['Bile from the liver and enzymes from the pancreas', 'Amylase and saliva', 'Pepsin and gastric acid', 'Fibre and water'], a: 0, hint: 'One helper makes bile; another sends enzymes.' }
          ]
        }
      },
      inside: {
        name: 'the small intestine', map: 'gut', start: [1, 2],
        enterLine: 'The small intestine. Seven metres of it, folded up. The nutrients get into the blood here: carry each parcel to the right blood vessel.', enterCrew: 'pip',
        glass: [[26, 3], [3, 8], [26, 13], [14, 18]],
        potions: [[1, 10]],
        pieces: [
          { id: 'glu', label: 'G', name: 'glucose (from starch)', at: [10, 2] },
          { id: 'aa', label: 'AA', name: 'amino acids (from protein)', at: [21, 3] },
          { id: 'fa', label: 'FA', name: 'fatty acids and glycerol (from fat)', at: [13, 8] },
          { id: 'fib', label: 'Fb', name: 'fibre (from vegetables)', at: [22, 12] }
        ],
        missions: [
          { id: 'v-energy', kind: 'assemble', at: [16, 2], station: 'beacon', crew: 'mira',
            title: 'Blood vessel: to the muscles', prompt: 'This blood goes to your muscle cells. They need the fuel for respiration. Which parcel goes in?',
            need: ['glu'], hint: 'Respiration uses one small sugar molecule.',
            then: { q: 'How does the glucose get from the gut into the blood?', c: ['By diffusion through the gut wall', 'It is pumped by the stomach', 'Through the liver', 'It stays in the gut'], a: 0, hint: 'From where there are many particles to where there are few.' },
            makes: 'Glucose delivered' },
          { id: 'v-build', kind: 'assemble', at: [8, 7], station: 'beacon', crew: 'mira',
            title: 'Blood vessel: to the growing cells', prompt: 'This blood goes to cells that are building new muscle and repairing skin. Which parcel do they need?',
            need: ['aa'], hint: 'Proteins are built from small building blocks.',
            makes: 'Amino acids delivered' },
          { id: 'v-store', kind: 'assemble', at: [20, 12], station: 'beacon', crew: 'mira',
            title: 'Blood vessel: to the energy store', prompt: 'This vessel leads to the body’s long-term energy store, the one that also keeps you warm. Which parcel?',
            need: ['fa'], hint: 'What is fat broken down into?',
            makes: 'Fat delivered' },
          { id: 'colon', kind: 'assemble', at: [3, 17], station: 'forge', crew: 'pip',
            title: 'The large intestine', prompt: 'You’re carrying the last parcel to the end of the small intestine. Put it through.',
            need: ['fib'], hint: 'There’s only one parcel left, and no blood vessel took it.',
            then: { q: 'Fibre reaches the large intestine. What happens next?', c: ['Water is absorbed, and the fibre passes out', 'The fibre is absorbed into the blood', 'Pepsin digests the fibre', 'The fibre goes back to the stomach'], a: 0, hint: 'The large intestine absorbs one thing. Fibre is not absorbed at all.' },
            makes: 'Fibre passed on' }
        ],
        stops: [
          { id: 'toe', at: [14, 12], title: 'Logbook stop: plate to toe', minSeconds: 30, minChars: 60,
            task: 'The question from the start of the lesson. Use the words: pepsin, amino acids, small intestine, diffusion, blood.',
            ask: 'How does the protein in a piece of chicken get to a cell in your toe?',
            frame: 'First, pepsin ___. Then in the small intestine ___. The amino acids diffuse ___' }
        ],
        doors: [
          { id: 'gut-up', at: [0, 2], out: [1, 2], enter: 'organs', look: 'ladder', name: 'back up to the helper organs' },
          { id: 'gut-out', at: [0, 18], out: [1, 18], exit: true, look: 'doorway', name: 'the way out' }
        ],
        fog: [
          { name: 'Gut Gatekeeper', kind: 'organ', at: [4, 3], crew: 'mira', story: 'Halt! Nothing passes into the blood without my say-so. Answer me this.', q: 'Where are most nutrients absorbed?', c: ['The small intestine', 'The stomach', 'The large intestine', 'The mouth'], a: 0, hint: 'The usual mistake is “the stomach”.' },
          { name: 'Diffusion Drifter', kind: 'food', at: [24, 8], crew: 'pip', story: 'Loads of us in the gut, hardly any in the blood. So off we drift.', q: 'Diffusion is particles moving…', c: ['from where there are many to where there are few', 'from where there are few to where there are many', 'only when an enzyme pushes them', 'only in the stomach'], a: 0, hint: 'Think of a smell spreading across a room.' },
          { name: 'ATP Imp', kind: 'cellblob', at: [6, 13], crew: 'mira', story: 'I carry energy around the cell. Tiny, but everything runs on me.', q: 'Which molecule do cells use to carry energy?', c: ['ATP', 'Glucose', 'Bile', 'Fibre'], a: 0, hint: 'Three letters.' },
          { name: 'Mito', kind: 'cellblob', at: [18, 17], crew: 'mira', story: 'Hand me glucose and oxygen and I’ll power anything. I’m the cell’s power station.', q: 'Where in the cell does aerobic respiration release most of the energy?', c: ['The mitochondria', 'The nucleus', 'The cell membrane', 'The stomach'], a: 0, hint: 'Mito is short for something.' }
        ]
      },
      boss: { name: 'The Energy Thief', at: [10, 17], inside: true, crew: 'mira', q: 'Glucose reaches a muscle cell. In aerobic respiration, glucose + oxygen →', c: ['carbon dioxide + water + energy (ATP)', 'oxygen + glucose + water', 'protein + fat', 'starch + bile'], a: 0, hint: 'Breathing out is the clue to one of the products.' }
    }
  ]
};
