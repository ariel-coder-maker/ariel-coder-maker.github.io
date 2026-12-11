/* Tides of Inquiry voyage · MYP 3 Sciences (grade 8) · Term 2: Nutrition and Energy.
   Open it with ?course=MYP3_T2. Same island parts as courses/MYP4_T2.js (the key is at the top of that file).

   The Gut Tower: a giant head on the market island. Walk in through the mouth, take the stairs down through the
   stomach and the helper organs into the small intestine, deliver each nutrient to the right blood vessel, then on through the
   rest of the gut: ascending, transverse and descending colon, rectum, and back out into the market. That is the review
   (lessons 1–2 macronutrients in the market, lesson 3 digestion). Then a door in the market follows the glucose into a
   muscle cell for respiration and photosynthesis (lesson 4), and the boss waits in the market at the end.
   Digestion is lesson 3 review, so its monsters are easier (tier 1–2); the muscle cell is lesson 4 and the toughest.
   Words from grade 8 lessons 1–4 (school_data/exports/materials/MYP3_T2/vocab and the unit plan). No "villi" yet.

   Every monster talks first (intro), then asks only its own questions (q, then more): tier 1 = 2 HP, tier 2 = 3 HP,
   tier 3 = 4 HP, boss 5. Monsters hold the things you need (drops). Each door opens only when its room is done (after). */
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
      id: 'L04', lessons: '1–4', uses: { 1: 'review', 2: 'review', 3: 'review', 4: 'learning' }, name: 'the Gut Tower', theme: 'body', map: 'market', start: [15, 17],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Digestion", "q": "Chewing food into a bolus is…", "c": ["physical digestion", "chemical digestion", "absorption", "respiration"], "a": 0, "hint": "Teeth change the size, not the molecules."},
        {"topic": "Digestion", "q": "What is chyme?", "c": ["Partly digested food that leaves the stomach", "A type of enzyme", "Chewed food in the mouth", "A blood vessel"], "a": 0, "hint": "It’s soupy and comes out of the stomach."},
        {"topic": "Respiration", "q": "Where in the cell does glycolysis happen?", "c": ["The cytoplasm", "The mitochondria", "The nucleus", "The chloroplast"], "a": 0, "hint": "Before the mitochondria get involved."},
        {"topic": "Respiration", "q": "Which releases more energy?", "c": ["Aerobic respiration", "Anaerobic respiration", "They release the same", "Neither releases energy"], "a": 0, "hint": "With oxygen, the job gets finished."},
        {"topic": "Photosynthesis", "q": "What do chloroplasts use to make glucose?", "c": ["Light, carbon dioxide and water", "Oxygen and glucose", "Blood and oxygen", "Soil and sugar"], "a": 0, "hint": "The reverse of respiration."},
        {"topic": "Photosynthesis", "q": "An organism that makes its own food is an…", "c": ["autotroph", "heterotroph", "enzyme", "herbivore"], "a": 0, "hint": "Auto = self."}
      ],
      challenges: [{ sp: 'enzymite', kind: 'enzymite', name: 'Enzymite', at: [20, 11], crew: 'pip', topic: 'Digestion and respiration',
        intro: ['✊ Chomp! I’m Enzymite. I break big food molecules into small ones.', 'Beat me and I’ll join your crew. Just don’t ask me to digest you.'],
        joinLine: 'My active site fits you perfectly. Let’s go!',
        q: 'What does an enzyme do in chemical digestion?', c: ['Breaks big molecules into small ones', 'Chews food into a bolus', 'Pumps blood to the cells', 'Makes food bigger'], a: 0, hint: 'Chemical, not physical: it changes the molecules.',
        more: [{ q: 'Where do small food molecules diffuse into the blood?', c: ['The small intestine', 'The mouth', 'The stomach', 'The rectum'], a: 0, hint: 'Long, folded and lined with villi.' },
               { q: 'Which part of the cell finishes aerobic respiration?', c: ['The mitochondria', 'The nucleus', 'The cell wall', 'The chloroplast'], a: 0, hint: 'The cell’s power station.' },
               { q: 'Aerobic respiration needs glucose and…', c: ['oxygen', 'carbon dioxide', 'light', 'chlorophyll'], a: 0, hint: 'Aerobic = with air.' }] }],
      brief: 'Digestion breaks food into small molecules, which diffuse into the blood in the small intestine. The blood carries glucose to every cell. In the cytoplasm, glycolysis splits glucose into pyruvate; with oxygen, the mitochondria finish the job in aerobic respiration, releasing energy as ATP and leaving carbon dioxide and water. Without oxygen, anaerobic respiration releases much less energy. Photosynthesis in plants is the reverse: chloroplasts use light, carbon dioxide and water to make glucose and oxygen. The two processes are complementary.',
      words: ['physical digestion', 'chemical digestion', 'enzyme', 'bolus', 'chyme', 'absorption', 'diffusion', 'cellular respiration', 'aerobic respiration', 'anaerobic respiration', 'glycolysis', 'pyruvate', 'mitochondria', 'ATP', 'photosynthesis', 'chlorophyll', 'chloroplasts', 'autotrophs', 'heterotrophs'],
      pages: 'Sciences textbook, chapter 3, pages 66–73 (figure 3.14, page 65)',
      reading: { title: 'From your plate to your toe, and back to the sun', minSeconds: 75, paras: [
        'Quick review from lesson 3. Digestion breaks food into small molecules. Physical digestion (chewing, churning) makes smaller pieces; chemical digestion uses enzymes and acid. Amylase in saliva starts on starch, pepsin in the stomach starts on protein, and the pancreas sends enzymes that finish all three macronutrients in the small intestine. The liver makes bile for fats; the gallbladder stores it.',
        'In the small intestine (about 7 metres long) glucose, amino acids, and fatty acids with glycerol diffuse through the gut wall into the blood: absorption. What is left moves into the large intestine, the colon: up the ascending colon, across the transverse colon, down the descending colon. The colon absorbs water. Fibre is never absorbed, but it gives the gut something to push on and keeps food moving. Waste waits in the rectum until it leaves the body.',
        'Now lesson 4. The blood carries glucose to every cell, for example a muscle cell in your leg. Cellular respiration releases the energy stored in glucose. It starts in the cytoplasm with glycolysis, which splits each glucose molecule into two smaller molecules called pyruvate.',
        'If there is oxygen, the pyruvate goes into the mitochondria. There, aerobic respiration finishes breaking it down and releases lots of energy, carried by a molecule called ATP. Carbon dioxide and water are left over; the blood takes the carbon dioxide to your lungs and you breathe it out. Word equation: glucose + oxygen → carbon dioxide + water + energy (ATP). Muscle cells, which use lots of energy, have lots of mitochondria.',
        'In a hard sprint your blood can’t bring oxygen fast enough. Then your muscles use anaerobic respiration: no oxygen, and much less energy from each glucose.',
        'Where did the glucose in your rice come from? The rice plant made it by photosynthesis. Chloroplasts in its leaf cells hold a green pigment, chlorophyll, which absorbs light. The plant uses that energy to turn carbon dioxide and water into glucose, and gives out oxygen. Plants make their own food: they are autotrophs. You eat other living things for food: you are a heterotroph.',
        'Look at the two equations side by side. Photosynthesis takes in carbon dioxide and water and gives out glucose and oxygen. Respiration takes in glucose and oxygen and gives out carbon dioxide and water. The products of one are the reactants of the other: they are complementary.'
      ], tables: [
        { caption: 'Two processes, one cycle', head: ['', 'Photosynthesis', 'Aerobic respiration'],
          rows: [['Where', 'Chloroplasts (plants)', 'Mitochondria (almost all cells)'], ['Takes in', 'Carbon dioxide + water + light', 'Glucose + oxygen'], ['Gives out', 'Glucose + oxygen', 'Carbon dioxide + water + energy (ATP)']] }
      ], source: 'Lessons 3 and 4 · Sciences textbook, chapter 3' },
      palQ: { q: 'Fizz is starving and wants quick energy. Which food is mostly carbohydrate?', c: ['Rice', 'Chicken', 'Butter', 'Water'], a: 0, hint: 'Which one is mostly starch?' },
      people: [
        { crew: 'mira', at: [15, 14], facing: 'down', briefing: true,
          lines: ['See that giant head at the top of the market? That’s the Gut Tower.', 'Today you follow your lunch all the way: macronutrients in the market, digestion inside the tower, out the other end. That’s the review from lessons 1 to 3.', 'Then we follow the glucose into a muscle cell, where it becomes energy. That last part is lesson 4.', 'Read the logbook first. Then find Fizz: the food monsters are too tough to fight alone.', 'They’ve grabbed the food for your lunchbox. Beat them, pack the box, and the mouth will open.'] },
        { crew: 'tavi', at: [23, 14], facing: 'left',
          lines: ['Out already? Good. But wait: where did the glucose go?', 'It went into your blood back in the small intestine, and the blood took it to your muscles.', 'Step through the door beside me and we’ll follow it into a leg muscle. That’s today’s lesson.'] },
        { crew: 'oldsaw', at: [8, 12], facing: 'right',
          lines: ['Best chicken rice in the market. Thirty years I’ve been cooking it.', 'Those food monsters ran off with my rice, my chicken and my peanut oil. Get them back and you can pack a lunchbox at my stall.'] }
      ],
      pal: [26, 13],
      props: [{ kind: 'head', at: [11, 3] }, { kind: 'awning', at: [5, 10] }, { kind: 'table', at: [6, 11] }, { kind: 'barrel', at: [9, 13] }, { kind: 'awning', at: [21, 10] }, { kind: 'table', at: [22, 11] }],
      glass: [[4, 8], [27, 11], [11, 13], [22, 14], [3, 12]],
      pieces: [
        { id: 'rice', label: 'C', name: 'a bowl of rice' },
        { id: 'chicken', label: 'P', name: 'some grilled chicken' },
        { id: 'oil', label: 'F', name: 'a bottle of peanut oil' }
      ],
      missions: [
        { id: 'lunch', kind: 'assemble', at: [19, 9], station: 'forge', crew: 'oldsaw',
          title: 'Pack the lunchbox', prompt: 'One food for each macronutrient. Put them in the order on the box: carbohydrate, then protein, then fat.',
          need: ['rice', 'chicken', 'oil'], ordered: true, orderHint: 'Carbohydrate on the left, then protein, then fat.',
          hint: 'Rice is mostly starch. Chicken builds muscle. Oil stores energy.',
          then: { q: 'Why does a healthy lunchbox need all three macronutrients?', c: ['Each one does a different job in the body', 'They all taste the same', 'Only one of them gets digested', 'They stop the food going cold'], a: 0, hint: 'Energy, building, storing: three different jobs.' },
          makes: 'Lunchbox' }
      ],
      stops: [
        { id: 'label', at: [8, 9], title: 'Logbook stop: your own lunch', minSeconds: 30, minChars: 40,
          task: 'Think of something you ate today.',
          ask: 'Name one food you ate today. Which macronutrient is it mostly, and what does your body use that nutrient for?',
          frame: 'I ate ___. It is mostly ___, which my body uses for ___' }
      ],
      fog: [
        { name: 'Sugar Sprite', kind: 'food', at: [24, 8], tier: 1, crew: 'mira', drops: 'rice',
          intro: ['I’m Sugar Sprite! Made of rice and noodles: pure carbohydrate.', 'Your body burns me for quick energy. That’s why I’m so fast!'],
          q: 'Which macronutrient gives the body energy, like rice and bread?', c: ['Carbohydrate', 'Protein', 'Fibre', 'Water'], a: 0, hint: 'Starch is one of these.',
          more: [
            { q: 'Which of these foods is mostly carbohydrate?', c: ['Noodles', 'Fish', 'Butter', 'Eggs'], a: 0, hint: 'Which one is made from wheat or rice flour?' }
          ] },
        { name: 'Drumstick Dan', kind: 'food', at: [6, 14], tier: 1, crew: 'oldsaw', drops: 'chicken',
          intro: ['Drumstick Dan, at your service. All protein, all muscle.', 'Your body takes me apart and uses the bits to build new cells.'],
          q: 'Chicken, fish and eggs are mostly which macronutrient?', c: ['Protein', 'Carbohydrate', 'Fat', 'Fibre'], a: 0, hint: 'Think muscles.',
          more: [
            { q: 'Your body uses protein mostly to…', c: ['grow and repair cells', 'keep food moving through the gut', 'carry oxygen in the lungs', 'make saliva sweet'], a: 0, hint: 'Think of a cut healing, or muscles getting bigger.' }
          ] },
        { name: 'Slick', kind: 'food', at: [20, 13], tier: 1, crew: 'mira', drops: 'oil',
          intro: ['Slick. Smooth. Greasy. I’m fat.', 'Your body packs me away for later, and I keep you warm.'],
          q: 'Which macronutrient is a long-term energy store that also keeps you warm?', c: ['Fat', 'Carbohydrate', 'Protein', 'Water'], a: 0, hint: 'Penguins and seals have lots of it.',
          more: [
            { q: 'Which food is mostly fat?', c: ['Butter', 'Rice', 'Chicken', 'An apple'], a: 0, hint: 'Which one melts in a hot pan?' }
          ] }
      ],
      doors: [
        { id: 'mouth-door', at: [14, 8], out: [14, 9], enter: 'mouth', look: 'none', name: 'the mouth', after: true, crew: 'mira',
          locked: 'The mouth stays shut until you’ve packed the lunchbox, written in the logbook and cleared the market of monsters.' },
        { id: 'leg-door', at: [24, 15], out: [24, 14], enter: 'muscle', look: 'doorway', name: 'into a leg muscle', crew: 'tavi',
          needs: 'Fibre passed on', needsLines: ['Not yet. First follow the food all the way through the Gut Tower and out the other end.'] }
      ],
      rooms: {
        mouth: {
          name: 'the mouth', map: 'gutroom', start: [8, 8], wash: [0xff6f8a, 0.15],
          enterLine: 'We’re in the mouth! Quick review: chewing starts here, and so does the first enzyme.', enterCrew: 'pip',
          people: [
            { crew: 'tavi', at: [3, 6], facing: 'right',
              lines: ['I’m measuring saliva. Glamorous, I know.', 'Saliva has amylase in it. It starts breaking starch down before you even swallow.', 'The stairs on the right go down the esophagus to the stomach.'] }
          ],
          glass: [[2, 2], [13, 1]],
          doors: [
            { id: 'mouth-out', at: [8, 9], out: [8, 8], exit: true, look: 'doorway' },
            { id: 'esophagus', at: [15, 4], out: [14, 4], enter: 'stomach', look: 'ladder', name: 'the esophagus', after: true, locked: 'Swallow when the mouth’s work is done.' }
          ],
          fog: [
            { name: 'Chompy Bolus', kind: 'food', at: [5, 3], tier: 1, crew: 'pip',
              intro: ['I was a mouthful of chicken rice. Then the teeth happened.', 'Now I’m a soggy ball, and I’m about to be swallowed.'],
              q: 'The ball of chewed food you swallow is called…', c: ['a bolus', 'chyme', 'gastric acid', 'an enzyme'], a: 0, hint: 'Chyme comes later, from the stomach.',
              more: [
                { q: 'Your teeth chewing food into smaller pieces is which kind of digestion?', c: ['Physical digestion', 'Chemical digestion', 'Absorption', 'Respiration'], a: 0, hint: 'No enzyme, no acid: just crushing.' }
              ] },
            { name: 'Starch Smudge', kind: 'food', at: [11, 6], tier: 1, crew: 'tavi',
              intro: ['I’m a smudge of starch from your rice.', 'Something in this spit is snipping me into pieces. Rude!'],
              q: 'Which enzyme starts the chemical digestion of starch in the mouth?', c: ['Amylase', 'Pepsin', 'Bile', 'Gastric acid'], a: 0, hint: 'It only fits starch.',
              more: [
                { q: 'Where in the mouth is amylase found?', c: ['In saliva', 'In the teeth', 'In the tongue muscle', 'In the air you breathe'], a: 0, hint: 'Tavi is measuring it.' }
              ] }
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
            { id: 'stomach-down', at: [15, 6], out: [14, 6], enter: 'organs', look: 'ladder', name: 'down to the helper organs', after: true, locked: 'The stomach won’t let the chyme go until its work is done.' }
          ],
          fog: [
            { name: 'Chicken Chunk', kind: 'food', at: [6, 4], tier: 2, crew: 'mira',
              intro: ['Amylase tried to digest me in the mouth. Didn’t work. I’m PROTEIN.', 'Down here, though, something keeps nibbling at me…'],
              q: 'Where does the chemical digestion of protein begin, and with which enzyme?', c: ['In the stomach, with pepsin', 'In the mouth, with amylase', 'In the large intestine, with bile', 'In the liver, with acid'], a: 0, hint: 'Each enzyme fits one kind of molecule. Which one fits protein?',
              more: [
                { q: 'Why couldn’t amylase digest the chicken in the mouth?', c: ['Each enzyme fits only one kind of food molecule', 'The chicken was too hot', 'Amylase only works in the stomach', 'Chicken has no molecules'], a: 0, hint: 'Like a key and a lock.' },
                { q: 'Besides pepsin, what in the stomach helps break food down chemically?', c: ['Gastric acid', 'Saliva', 'Fibre', 'Water from the colon'], a: 0, hint: 'It’s why the stomach burns.' }
              ] },
            { name: 'Chyme Slime', kind: 'food', at: [10, 6], tier: 1, crew: 'pip',
              intro: ['Churned, soaked in acid, and now I’m soup.', 'Next stop for me: the small intestine.'],
              q: 'The watery food mixture that leaves the stomach is called…', c: ['chyme', 'a bolus', 'bile', 'fibre'], a: 0, hint: 'Bolus goes mouth to stomach. What comes out?',
              more: [
                { q: 'Where does chyme go when it leaves the stomach?', c: ['The small intestine', 'The esophagus', 'The liver', 'The lungs'], a: 0, hint: 'The longest part of the gut.' }
              ] },
            { name: 'Churn Golem', kind: 'organ', at: [12, 2], tier: 1, crew: 'mira',
              intro: ['I’m the stomach wall. I squeeze. I churn. All day.', 'Nobody thanks me.'],
              q: 'The stomach churning food into smaller pieces is…', c: ['physical digestion', 'chemical digestion', 'absorption', 'respiration'], a: 0, hint: 'No enzyme involved: just squeezing.',
              more: [
                { q: 'What does physical digestion do to food?', c: ['Breaks it into smaller pieces without changing the molecules', 'Changes starch into glucose', 'Moves it into the blood', 'Releases energy from it'], a: 0, hint: 'Smaller pieces, same stuff.' }
              ] }
          ]
        },
        organs: {
          name: 'the helper organs', map: 'gutroom', start: [2, 4], wash: [0x6a2a8a, 0.18],
          enterLine: 'These are the helpers. Food never comes through here, but nothing gets fully digested without them.', enterCrew: 'mira',
          glass: [[2, 7], [13, 4]],
          doors: [
            { id: 'organs-up', at: [0, 4], out: [1, 4], enter: 'stomach', look: 'ladder', name: 'back up to the stomach' },
            { id: 'organs-down', at: [15, 6], out: [14, 6], enter: true, look: 'ladder', name: 'the small intestine', after: true, locked: 'The helpers have to finish their jobs before anything goes on.' }
          ],
          fog: [
            { name: 'Lord Liver', kind: 'organ', at: [4, 2], tier: 2, crew: 'mira',
              intro: ['I am the LIVER. Biggest organ in here.', 'I make bile, which helps your body digest fat. I do not get enough credit.'],
              q: 'What does the liver make that helps digest fats?', c: ['Bile', 'Amylase', 'Pepsin', 'Chyme'], a: 0, hint: 'It’s green-yellow and gets stored next door.',
              more: [
                { q: 'Does food pass through the liver on its way through the gut?', c: ['No. It is a helper organ that sends bile in', 'Yes, straight after the stomach', 'Yes, straight after the mouth', 'Only fat does'], a: 0, hint: 'Mira said it when you came in.' },
                { q: 'Bile from the liver helps with which macronutrient?', c: ['Fat', 'Protein', 'Carbohydrate', 'Fibre'], a: 0, hint: 'Think of a greasy pan and washing-up liquid.' }
              ] },
            { name: 'Gall', kind: 'organ', at: [8, 6], tier: 1, crew: 'pip',
              intro: ['The liver makes bile. I just keep it.', 'Like a fridge. A small, grumpy fridge.'],
              q: 'Where is bile stored until it is needed?', c: ['The gallbladder', 'The stomach', 'The pancreas', 'The mouth'], a: 0, hint: 'Gall is a short name for something.',
              more: [
                { q: 'When does the gallbladder squeeze its bile out?', c: ['When fatty food reaches the small intestine', 'When you breathe in', 'Only at night', 'When you drink water'], a: 0, hint: 'Bile is for fat.' }
              ] },
            { name: 'Pancreas Pete', kind: 'organ', at: [12, 2], tier: 2, crew: 'mira',
              intro: ['Pancreas Pete. I send a whole team of enzymes down the pipe.', 'Carbs, proteins, fats: my team finishes them all.'],
              q: 'What do the enzymes from the pancreas do?', c: ['Finish digesting carbohydrates, proteins and fats', 'Store bile', 'Absorb water', 'Make the food into a bolus'], a: 0, hint: 'The pancreas is a helper for ALL three macronutrients.',
              more: [
                { q: 'Where do the pancreas’s enzymes do their work?', c: ['In the small intestine', 'In the pancreas itself', 'In the mouth', 'In the rectum'], a: 0, hint: 'Where the chyme goes next.' },
                { q: 'The liver, gallbladder and pancreas are called helper organs because…', c: ['they help digestion, but food never passes through them', 'they digest all the food themselves', 'they absorb the nutrients', 'they are the smallest organs'], a: 0, hint: 'Food doesn’t visit them. Their juices visit the food.' }
              ] },
            { name: 'Grease Blob', kind: 'food', at: [11, 7], tier: 3, crew: 'mira',
              intro: ['I’m a big blob of fat and NOTHING breaks me up. Nothing!', 'I’m the toughest thing in here. …Wait, is that bile?'],
              q: 'Which two things work together to digest fat in the small intestine?', c: ['Bile from the liver and enzymes from the pancreas', 'Amylase and saliva', 'Pepsin and gastric acid', 'Fibre and water'], a: 0, hint: 'One helper makes bile; another sends enzymes.',
              more: [
                { q: 'Which organ makes bile, and which stores it?', c: ['The liver makes it; the gallbladder stores it', 'The gallbladder makes it; the liver stores it', 'The pancreas makes it; the stomach stores it', 'The stomach makes it; the pancreas stores it'], a: 0, hint: 'Lord Liver and Gall told you.' },
                { q: 'Why can’t pepsin digest fat?', c: ['Pepsin only fits protein molecules', 'Pepsin only works in the mouth', 'Fat is already digested', 'Pepsin is too small'], a: 0, hint: 'One enzyme, one kind of molecule.' },
                { q: 'In which part of the gut is fat finally digested?', c: ['The small intestine', 'The stomach', 'The mouth', 'The colon'], a: 0, hint: 'Where bile and the pancreas’s enzymes arrive.' }
              ] }
          ]
        },
        muscle: {
          name: 'a muscle cell in your leg', map: 'cell', start: [2, 18], wash: [0xd0303a, 0.16], exitAt: [24, 14],
          enterLine: 'We followed the glucose through the blood into a muscle cell in your leg. This is lesson 4: where glucose becomes energy.', enterCrew: 'mira',
          people: [
            { crew: 'tavi', at: [5, 16], facing: 'right',
              lines: ['Welcome to a muscle cell. Busy place: muscles use loads of energy.', 'The glucose you delivered gets split in the cytoplasm first, then finished in the mitochondria.', 'The respiration monsters have stolen the parts of the word equation. Win them back and build it at the station.'] }
          ],
          glass: [[27, 2], [3, 2], [26, 17]],
          potions: [[14, 18], [20, 3]],
          pieces: [
            { id: 'rg', label: 'Glu', name: 'a glucose card' },
            { id: 'ro', label: 'O₂', name: 'an oxygen card' },
            { id: 'rc', label: 'CO₂', name: 'a carbon dioxide card' },
            { id: 'rw', label: 'H₂O', name: 'a water card' },
            { id: 'ra', label: 'ATP', name: 'an energy (ATP) card' }
          ],
          missions: [
            { id: 'resp', kind: 'assemble', at: [8, 15], station: 'forge', crew: 'tavi',
              title: 'Build the respiration equation', prompt: 'Aerobic respiration word equation. Put the two things that go IN first, then the three that come OUT.',
              need: ['rg', 'ro', 'rc', 'rw', 'ra'], ordered: true, orderHint: 'Glucose + oxygen → carbon dioxide + water + energy (ATP).',
              hint: 'In: the fuel and the gas you breathe in. Out: the gas you breathe out, water, and the energy carrier.',
              then: { q: 'You start running. Why does your breathing get faster?', c: ['To bring more oxygen for respiration and get rid of more carbon dioxide', 'To cool the glucose down', 'To make more bile', 'To push food through the colon'], a: 0, hint: 'Look at the gases in your equation.' },
              makes: 'Respiration equation' }
          ],
          stops: [
            { id: 'complement', at: [22, 15], title: 'Logbook stop: two halves of one cycle', minSeconds: 40, minChars: 60,
              task: 'Use the table in the reading (R). Use the words glucose, oxygen and carbon dioxide.',
              ask: 'Explain how photosynthesis and respiration are complementary.',
              frame: 'Photosynthesis takes in ___ and gives out ___. Respiration takes in ___ and gives out ___. So ___' }
          ],
          doors: [
            { id: 'muscle-out', at: [2, 19], out: [2, 18], exit: true, look: 'ladder', name: 'back out to the market', after: true, locked: 'Not yet. Finish the muscle cell first: that’s today’s lesson.' }
          ],
          fog: [
            { name: 'Glyco the Splitter', kind: 'cellblob', at: [6, 4], tier: 2, crew: 'tavi', drops: 'rg',
              intro: ['I’m Glyco. I live out here in the cytoplasm, not in the mitochondria.', 'Every glucose that comes in, I split in half. That’s my job: glycolysis.', 'It’s the very first step of respiration.'],
              q: 'The first step of respiration, which splits glucose, is called…', c: ['glycolysis', 'photosynthesis', 'digestion', 'diffusion'], a: 0, hint: 'Glyco… lysis means splitting.',
              more: [
                { q: 'Where in the cell does glycolysis happen?', c: ['In the cytoplasm', 'In the mitochondria', 'In the nucleus', 'In the chloroplasts'], a: 0, hint: 'Glyco said he lives outside the mitochondria.' },
                { q: 'Glycolysis splits one glucose into two molecules of…', c: ['pyruvate', 'ATP', 'oxygen', 'amino acids'], a: 0, hint: 'Their names are on the next monster.' }
              ] },
            { name: 'Pyra and Vate', kind: 'cellblob', at: [24, 5], tier: 2, crew: 'mira', drops: 'rc',
              intro: ['We’re Pyra and Vate. Together we’re PYRUVATE.', 'We used to be one glucose, until Glyco split us up.', 'If there’s oxygen, we head into the mitochondria to be finished off.'],
              q: 'When there is oxygen, where does pyruvate go next?', c: ['Into the mitochondria', 'Back into the blood', 'Into the nucleus', 'Out through the lungs'], a: 0, hint: 'The cell’s power station.',
              more: [
                { q: 'Which gas is left over when the mitochondria finish breaking down pyruvate?', c: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Hydrogen'], a: 0, hint: 'You breathe it out.' },
                { q: 'How does the carbon dioxide made in your leg muscle leave your body?', c: ['The blood carries it to the lungs and you breathe it out', 'It stays in the muscle', 'It leaves through the rectum', 'The stomach digests it'], a: 0, hint: 'Same road as the glucose came in on, in reverse.' }
              ] },
            { name: 'Anaerobic Annie', kind: 'electron', at: [21, 15], tier: 2, crew: 'mira', drops: 'ro',
              intro: ['I’m Annie. When you sprint so hard your blood can’t bring oxygen fast enough, I take over.', 'No oxygen needed! I don’t even use the stuff. Take it if you can.', 'The catch: I get much less energy out of each glucose.'],
              q: 'Respiration without oxygen is called…', c: ['anaerobic respiration', 'aerobic respiration', 'photosynthesis', 'glycolysis only'], a: 0, hint: 'An- means without; aero- means air.',
              more: [
                { q: 'Compared with aerobic respiration, anaerobic respiration releases…', c: ['much less energy from each glucose', 'much more energy', 'exactly the same energy', 'no energy at all'], a: 0, hint: 'Annie told you the catch.' },
                { q: 'When are your muscles most likely to use anaerobic respiration?', c: ['During a very hard sprint', 'While you are asleep', 'While you are reading', 'While you are digesting lunch'], a: 0, hint: 'When oxygen can’t arrive fast enough.' }
              ] },
            { name: 'ATP Imp', kind: 'cellblob', at: [12, 17], tier: 1, crew: 'mira', drops: 'rw',
              intro: ['I’m the ATP Imp. I carry energy around the cell.', 'Tiny, but every muscle twitch runs on me. I picked up this water card on the way.'],
              q: 'Which molecule do cells use to carry energy?', c: ['ATP', 'Glucose', 'Bile', 'Fibre'], a: 0, hint: 'Three letters.',
              more: [
                { q: 'Which of these jobs in your body uses the energy carried by ATP?', c: ['A muscle contracting', 'Fibre passing out', 'Water being absorbed in the colon', 'Bile being stored'], a: 0, hint: 'You’re standing in one.' }
              ] },
            { name: 'Mito the Mighty', kind: 'cellblob', at: [26, 11], tier: 3, crew: 'mira', drops: 'ra',
              intro: ['I am MITO. Mitochondrion, if you’re being formal. The cell’s power station.', 'Hand me pyruvate and oxygen and I release more energy than anything else in this cell.', 'I’m the toughest monster in your leg. Prove you know what I do.'],
              q: 'Where in the cell does aerobic respiration release most of the energy?', c: ['The mitochondria', 'The nucleus', 'The cell membrane', 'The cytoplasm'], a: 0, hint: 'You’re talking to one.',
              more: [
                { q: 'Which gas does aerobic respiration need?', c: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'None'], a: 0, hint: 'Aero- means air. The one you breathe in.' },
                { q: 'Which cells would have the MOST mitochondria?', c: ['Muscle cells, because they use lots of energy', 'Fat cells, because they store energy', 'Skin cells, because they are on the outside', 'All cells have exactly the same number'], a: 0, hint: 'More energy needed, more power stations.' },
                { q: 'Which two things are left over as waste after aerobic respiration?', c: ['Carbon dioxide and water', 'Glucose and oxygen', 'Bile and fibre', 'ATP and pyruvate'], a: 0, hint: 'Look at the right side of the word equation.' }
              ] },
            { name: 'Rice Leaf Ghost', kind: 'food', at: [16, 2], tier: 3, crew: 'tavi',
              intro: ['Boo. I was a leaf on the rice plant your lunch came from.', 'My chloroplasts caught sunlight and made the glucose you’re burning right now.', 'You animals can’t make your own food. We plants can. Show me you know how.'],
              q: 'Where did the energy in your rice first come from?', c: ['Sunlight, captured by photosynthesis in the rice plant', 'The soil the rice grew in', 'The water the rice was cooked in', 'The cook’s stove'], a: 0, hint: 'The ghost told you what its chloroplasts caught.',
              more: [
                { q: 'In which part of a plant cell does photosynthesis happen?', c: ['Chloroplasts', 'Mitochondria', 'The nucleus', 'The cell wall'], a: 0, hint: 'Chloro- means green.' },
                { q: 'What is the green pigment that absorbs light in a leaf?', c: ['Chlorophyll', 'Chyme', 'Bile', 'Pyruvate'], a: 0, hint: 'It’s inside the chloroplasts.' },
                { q: 'A rice plant makes its own food. That makes it…', c: ['an autotroph', 'a heterotroph', 'a decomposer', 'an enzyme'], a: 0, hint: 'Auto- means self.' }
              ] }
          ]
        },
        ascending: {
          name: 'the ascending colon', map: 'colonv', start: [5, 16], wash: [0x8a5a2a, 0.2],
          enterLine: 'The large intestine! This first part goes UP: the ascending colon.', enterCrew: 'pip',
          glass: [[2, 8], [9, 2]],
          missions: [
            { id: 'colon', kind: 'assemble', at: [8, 12], station: 'forge', crew: 'pip',
              title: 'Into the large intestine', prompt: 'You’re carrying the parcel no blood vessel wanted. Put it through to the colon.',
              need: ['fib'], hint: 'There’s only one parcel left, and no blood vessel took it.',
              then: { q: 'What happens to fibre in the large intestine?', c: ['It isn’t absorbed; it keeps moving and passes out', 'It is absorbed into the blood', 'Pepsin digests it', 'It goes back to the stomach'], a: 0, hint: 'Fibre is never absorbed.' },
              makes: 'Fibre passed on' }
          ],
          doors: [
            { id: 'asc-down', at: [5, 17], out: [5, 16], enter: true, look: 'ladder', name: 'back to the small intestine' },
            { id: 'asc-up', at: [5, 0], out: [5, 1], enter: 'transverse', look: 'ladder', name: 'up to the transverse colon', after: true, locked: 'The colon only moves things on once this stretch is done.' }
          ],
          fog: [
            { name: 'Water Wringer', kind: 'organ', at: [5, 6], tier: 1, crew: 'pip',
              intro: ['I’m the Water Wringer. I squeeze the water out of everything that comes past.', 'That’s the colon’s main job: getting water back.'],
              q: 'What does the large intestine mainly absorb?', c: ['Water', 'Glucose', 'Amino acids', 'Fibre'], a: 0, hint: 'The Wringer told you.',
              more: [
                { q: 'As waste moves through the large intestine, it gets drier. Why?', c: ['Water is absorbed into the blood', 'The waste is heated up', 'Bile dries it out', 'Oxygen is added to it'], a: 0, hint: 'What does the colon take back?' }
              ] }
          ]
        },
        transverse: {
          name: 'the transverse colon', map: 'colonh', start: [1, 4], wash: [0x7a4a22, 0.2],
          enterLine: 'Now we go ACROSS, under the stomach: the transverse colon.', enterCrew: 'pip',
          glass: [[13, 2], [22, 6]],
          doors: [
            { id: 'trans-back', at: [0, 4], out: [1, 4], enter: 'ascending', look: 'ladder', name: 'back to the ascending colon' },
            { id: 'trans-on', at: [27, 4], out: [26, 4], enter: 'descending', look: 'ladder', name: 'on to the descending colon', after: true, locked: 'Not yet. Something’s still blocking this stretch.' }
          ],
          fog: [
            { name: 'Tube Troll', kind: 'organ', at: [14, 4], tier: 2, crew: 'pip',
              intro: ['I’m the Tube Troll. I know every bend of this tube, mouth to rectum.', 'Nobody gets past me without knowing the route.'],
              q: 'Which part of the gut comes straight after the small intestine?', c: ['The large intestine (colon)', 'The stomach', 'The esophagus', 'The rectum'], a: 0, hint: 'You just walked into it.',
              more: [
                { q: 'Which list is in the right order?', c: ['Mouth, esophagus, stomach, small intestine, large intestine', 'Mouth, stomach, esophagus, large intestine, small intestine', 'Mouth, small intestine, stomach, esophagus, large intestine', 'Esophagus, mouth, stomach, large intestine, small intestine'], a: 0, hint: 'Follow the way you came.' },
                { q: 'Which order do the three parts of the colon come in?', c: ['Ascending, transverse, descending', 'Descending, transverse, ascending', 'Transverse, ascending, descending', 'Ascending, descending, transverse'], a: 0, hint: 'Up, across, down.' }
              ] }
          ]
        },
        descending: {
          name: 'the descending colon', map: 'colonv', start: [5, 1], wash: [0x6a3a1a, 0.22],
          enterLine: 'And now DOWN: the descending colon. Nearly there.', enterCrew: 'pip',
          glass: [[2, 10]],
          potions: [[9, 6]],
          doors: [
            { id: 'desc-up', at: [5, 0], out: [5, 1], enter: 'transverse', look: 'ladder', name: 'back to the transverse colon' },
            { id: 'desc-down', at: [5, 17], out: [5, 16], enter: 'rectum', look: 'ladder', name: 'down to the rectum', after: true, locked: 'Roughage Rex is still in the way.' }
          ],
          fog: [
            { name: 'Roughage Rex', kind: 'food', at: [5, 9], tier: 2, crew: 'mira',
              intro: ['ROUGHAGE REX! That’s fibre, from all the vegetables you didn’t want to eat.', 'Your enzymes can’t touch me. But without me, nothing down here would move.'],
              q: 'Fibre is never absorbed. So why is it useful to eat?', c: ['It gives the gut something to push on, so food keeps moving', 'It gives you lots of energy', 'It builds new muscle', 'It carries oxygen'], a: 0, hint: 'Rex said nothing would move without him.',
              more: [
                { q: 'Your enzymes can’t break fibre down. What happens to it?', c: ['It passes out of the body', 'It is stored in the liver', 'It turns into glucose', 'It goes back up to the stomach'], a: 0, hint: 'It doesn’t stay.' },
                { q: 'Which meal has the most fibre?', c: ['Beans and green vegetables', 'Fried chicken', 'A glass of milk', 'White sugar'], a: 0, hint: 'Fibre comes from plants.' }
              ] }
          ]
        },
        rectum: {
          name: 'the rectum', map: 'gutroom', start: [5, 1], wash: [0x5a2a1a, 0.25],
          exitAt: [16, 10],
          enterLine: 'The rectum. Last stop. Waste waits here until it leaves… and so do we. Then we’ll go after the glucose.', enterCrew: 'pip',
          stops: [
            { id: 'journey', at: [3, 6], title: 'Logbook stop: the whole journey', minSeconds: 30, minChars: 60,
              task: 'Follow the fibre in a piece of broccoli, from your plate to here.',
              ask: 'Name every part of the gut the fibre passed through, in order, and say why it was never absorbed.',
              frame: 'The fibre went through the ___. It was never absorbed because ___' }
          ],
          doors: [
            { id: 'rectum-up', at: [5, 0], out: [5, 1], enter: 'descending', look: 'ladder', name: 'back to the descending colon' },
            { id: 'rectum-out', at: [8, 9], out: [8, 8], exit: true, look: 'doorway', name: 'the way out', after: true, locked: 'We can’t leave until this room is done.' }
          ],
          fog: [
            { name: 'Last Stop Lou', kind: 'food', at: [11, 4], tier: 1, crew: 'pip',
              intro: ['Last Stop Lou. I’m waste, and this is the end of the line.', 'I just wait here until it’s time to go.'],
              q: 'Where is waste stored before it leaves the body?', c: ['The rectum', 'The stomach', 'The small intestine', 'The gallbladder'], a: 0, hint: 'You’re standing in it.',
              more: [
                { q: 'Which part of the colon comes last, just before the rectum?', c: ['The descending colon', 'The ascending colon', 'The transverse colon', 'The small intestine'], a: 0, hint: 'Down, the way you just came.' }
              ] }
          ]
        }
      },
      inside: {
        name: 'the small intestine', map: 'gut', start: [1, 2],
        enterLine: 'The small intestine. Seven metres of it, folded up. Win back the nutrient parcels and carry each one to the right blood vessel.', enterCrew: 'pip',
        glass: [[26, 3], [3, 8], [26, 13], [14, 18]],
        potions: [[1, 10]],
        pieces: [
          { id: 'glu', label: 'G', name: 'the glucose parcel' },
          { id: 'aa', label: 'AA', name: 'the amino acid parcel' },
          { id: 'fa', label: 'FA', name: 'the fatty acid parcel' },
          { id: 'fib', label: 'Fb', name: 'the fibre parcel' }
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
            makes: 'Fat delivered' }
        ],
        stops: [
          { id: 'toe', at: [14, 12], title: 'Logbook stop: plate to toe', minSeconds: 30, minChars: 60,
            task: 'Use the words: pepsin, amino acids, small intestine, diffusion, blood.',
            ask: 'How does the protein in a piece of chicken get to a cell in your toe?',
            frame: 'First, pepsin ___. Then in the small intestine ___. The amino acids diffuse ___' }
        ],
        doors: [
          { id: 'gut-up', at: [0, 2], out: [1, 2], enter: 'organs', look: 'ladder', name: 'back up to the helper organs' },
          { id: 'to-colon', at: [0, 18], out: [1, 18], enter: 'ascending', look: 'doorway', name: 'on to the large intestine', after: true, crew: 'mira',
            locked: 'Deliver every parcel and beat the monsters first. Then on to the large intestine.' }
        ],
        fog: [
          { name: 'Gut Gatekeeper', kind: 'organ', at: [4, 3], tier: 2, crew: 'mira', drops: 'glu',
            intro: ['Halt! I guard the gut wall. Nothing passes into the blood without my say-so.'],
            q: 'Where are most nutrients absorbed?', c: ['The small intestine', 'The stomach', 'The large intestine', 'The mouth'], a: 0, hint: 'The usual mistake is “the stomach”.',
            more: [
              { q: 'Small molecules moving from the gut into the blood is called…', c: ['absorption', 'digestion', 'respiration', 'excretion'], a: 0, hint: 'The gut wall soaks them up.' },
              { q: 'Starch is broken down into which small molecule before it is absorbed?', c: ['Glucose', 'Amino acids', 'Fatty acids', 'Pyruvate'], a: 0, hint: 'The fuel for respiration.' }
            ] },
          { name: 'Diffusion Drifter', kind: 'food', at: [24, 8], tier: 2, crew: 'pip', drops: 'aa',
            intro: ['Loads of us in the gut, hardly any in the blood. So off we drift.', 'That’s diffusion.'],
            q: 'Diffusion is particles moving…', c: ['from where there are many to where there are few', 'from where there are few to where there are many', 'only when an enzyme pushes them', 'only in the stomach'], a: 0, hint: 'Think of a smell spreading across a room.',
            more: [
              { q: 'Protein is broken down into which small molecules?', c: ['Amino acids', 'Glucose', 'Fatty acids and glycerol', 'Fibre'], a: 0, hint: 'The building blocks of protein.' },
              { q: 'The small intestine is about 7 metres long. How does that help?', c: ['It gives more time and space for absorption', 'It makes the food colder', 'It stores the food for weeks', 'It keeps oxygen out'], a: 0, hint: 'A longer road means more chances to get into the blood.' }
            ] },
          { name: 'Fat Freddie', kind: 'food', at: [21, 13], tier: 2, crew: 'mira', drops: 'fa',
            intro: ['Fat Freddie. Bile and the pancreas broke me into little bits.', 'Now I’m small enough to sneak into the blood.'],
            q: 'Fat is broken down into which small molecules?', c: ['Fatty acids and glycerol', 'Amino acids', 'Glucose', 'Pyruvate'], a: 0, hint: 'Freddie’s parcel says it.',
            more: [
              { q: 'Your body stores extra fat. What is that store used for?', c: ['Long-term energy and keeping warm', 'Building new muscle', 'Carrying oxygen', 'Making saliva'], a: 0, hint: 'Slick told you in the market.' },
              { q: 'Which of these is small enough to diffuse into the blood?', c: ['Fatty acids', 'A whole drop of oil', 'A piece of chicken', 'A grain of rice'], a: 0, hint: 'Only small molecules get through.' }
            ] },
          { name: 'Fibre Fiend', kind: 'food', at: [6, 17], tier: 1, crew: 'pip', drops: 'fib',
            intro: ['I’m the Fibre Fiend. No blood vessel will take me!', 'I’m off to the large intestine.'],
            q: 'Which part of your food is never absorbed into the blood?', c: ['Fibre', 'Glucose', 'Amino acids', 'Fatty acids'], a: 0, hint: 'The Fiend just said so.',
            more: [
              { q: 'Fibre comes mostly from…', c: ['plants: vegetables, fruit and beans', 'meat', 'milk', 'sugar'], a: 0, hint: 'Think crunchy and green.' }
            ] }
        ]
      },
      boss: { name: 'The Energy Thief', at: [14, 11], crew: 'mira',
        intro: ['So. You followed the food all the way through, and back out again.', 'I am the Energy Thief. I steal the energy that flows from the sun to the plants to you.', 'Prove you understand the whole cycle, or I’ll take every last ATP.'],
        q: 'Glucose reaches a muscle cell. In aerobic respiration, glucose + oxygen →', c: ['carbon dioxide + water + energy (ATP)', 'oxygen + glucose + water', 'protein + fat', 'starch + bile'], a: 0, hint: 'Breathing out is the clue to one of the products.',
        more: [
          { q: 'Photosynthesis takes in which two things that respiration gives out?', c: ['Carbon dioxide and water', 'Glucose and oxygen', 'ATP and pyruvate', 'Bile and fibre'], a: 0, hint: 'Look at the table in the reading.' },
          { q: 'You can’t make your own food; you eat plants and animals. That makes you…', c: ['a heterotroph', 'an autotroph', 'a chloroplast', 'an enzyme'], a: 0, hint: 'Hetero- means other.' },
          { q: 'Why are photosynthesis and respiration called complementary?', c: ['The products of one are the reactants of the other', 'They both happen only in plants', 'They both use bile', 'They both need darkness'], a: 0, hint: 'Your logbook answer in the muscle cell.' },
          { q: 'The energy in the ATP in your leg muscle started out as…', c: ['sunlight, captured by a plant', 'heat from your stomach', 'oxygen from the air', 'water from the colon'], a: 0, hint: 'Ask the Rice Leaf Ghost.' }
        ] }
    }
  ]
};

/* The Muscle Cell (Dillon, 11 Dec 2026): a mini island that opens straight into the Gut Tower's muscle cell, so G8 can
   do lesson 4 without replaying the market and the gut. Same monsters, cards, station and logbook stop as the room
   (copied from it, so edit the room and both change); its own briefing, lesson-4 reading and the Energy Thief as boss. */
(function () {
  var L = window.VOYAGE.islands.filter(function (i) { return i.id === 'L04'; })[0], m = JSON.parse(JSON.stringify(L.rooms.muscle)), r = L.reading;
  m.people[0].briefing = true;
  m.fog.forEach(function (f) { if (f.tier > 2) f.tier = 2; });   // players may arrive here fresh at level 1, without the Gut Tower's battles first
  m.people[0].lines = ['Welcome to a muscle cell in your leg. Busy place: muscles use loads of energy.',
    'Your lunch was digested and the glucose went into your blood in the small intestine. The blood brought it here.',
    'Read the logbook first. Then win back the parts of the respiration equation from the monsters and build it at the station.',
    'Beat every monster and the Energy Thief will come out last.'];
  window.VOYAGE.islands.push({
    id: 'G05', lessons: '4', uses: { 4: 'learning' }, open: true, mini: true, name: 'the Muscle Cell', theme: 'body', map: 'cell', start: [2, 18],
    quiz: L.quiz.filter(function (q) { return q.topic !== 'Digestion'; }),
    brief: 'The blood carries glucose to every cell. In the cytoplasm, glycolysis splits glucose into pyruvate; with oxygen, the mitochondria finish the job in aerobic respiration, releasing energy as ATP and leaving carbon dioxide and water. Without oxygen, anaerobic respiration releases much less energy. Plants make glucose by photosynthesis in their chloroplasts. The products of one process are the reactants of the other: they are complementary.',
    words: ['cellular respiration', 'aerobic respiration', 'anaerobic respiration', 'glycolysis', 'pyruvate', 'mitochondria', 'ATP', 'photosynthesis', 'chlorophyll', 'chloroplasts', 'autotrophs', 'heterotrophs'],
    pages: L.pages,
    reading: { title: 'From your plate to your toe, and back to the sun', minSeconds: 60, paras: r.paras.slice(2).map(function (p) { return p.replace('Now lesson 4. ', ''); }), tables: r.tables, source: 'Lesson 4 · Sciences textbook, chapter 3' },
    palQ: { q: 'Fizz just ran a race and is out of breath. Which gas do Fizz’s muscles need more of?', c: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'], a: 0, hint: 'Aerobic respiration uses it.' },
    pal: [4, 18],
    people: m.people, glass: m.glass, potions: m.potions.concat([[4, 10], [25, 9]]), pieces: m.pieces, missions: m.missions, stops: m.stops, fog: m.fog,
    boss: Object.assign(JSON.parse(JSON.stringify(L.boss)), { at: [14, 15],
      intro: ['So. You followed the glucose into the muscle cell.', 'I am the Energy Thief. I steal the energy that flows from the sun to the plants to you.', 'Prove you understand the whole cycle, or I’ll take every last ATP.'],
      more: L.boss.more.map(function (q) { return q.hint === 'Your logbook answer in the muscle cell.' ? Object.assign({}, q, { hint: 'Your logbook answer in this cell.' }) : q; }) })
  });
})();
