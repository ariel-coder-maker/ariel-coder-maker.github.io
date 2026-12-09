/* Tides of Inquiry: the open-world voyage. One island = one lesson.
   This is the stage E0 slice (ENGINE_PLAN.md): one island you can walk around.

   Each island picks a map template from maps/ and places the people and fog creatures on it.
   Positions are tile coordinates on that map: [column, row], counting from 0 at the top left.
   A fog creature is one question. a = the right choice, counting from 0 (choices are shuffled on screen).
   hint is what a crewmate says after a wrong answer: a nudge, never the answer.
   Textbook pages are scanned-PDF page numbers and may be a page or two off the printed book. */
window.VOYAGE = {
  id: 'myp1-t1',                 // same id as starters/rpg, so save codes read the same way
  course: 'MYP 1 Sciences',
  world: 'The Clearwater Chain · Purifying Water in Myanmar',
  hearts: 3,

  islands: [
    {
      id: 'L01', lessons: '4', uses: { 4: 'learning' }, name: 'Safety Harbour', map: 'harbour', pal: [6, 9],
      // extra questions (Dillon, 9 Dec 2026): Star Trials and monsters without their own list draw from these
      quiz: [
        {"topic": "Lab safety", "q": "You spill a chemical on the bench. What do you do first?", "c": ["Tell the teacher straight away", "Wipe it with your sleeve", "Ignore it and carry on", "Smell it to see what it is"], "a": 0, "hint": "Adults deal with spills."},
        {"topic": "Lab safety", "q": "Why do you tie long hair back in the lab?", "c": ["So it can’t catch fire or dip into chemicals", "So you look tidy", "So the teacher can see your face", "It makes you work faster"], "a": 0, "hint": "Think flames and beakers."},
        {"topic": "Lab safety", "q": "A bottle has a hazard label with a flame on it. The chemical is…", "c": ["flammable: it catches fire easily", "safe to drink", "poisonous only to plants", "radioactive"], "a": 0, "hint": "Flame = fire."},
        {"topic": "Lab safety", "q": "How should you smell a chemical if your teacher asks you to?", "c": ["Waft the air towards your nose with your hand", "Put your nose right over the beaker", "Breathe in deeply from the bottle", "Never, under any instructions"], "a": 0, "hint": "Move the air, not your nose."},
        {"topic": "Lab safety", "q": "When should you wear goggles?", "c": ["Whenever chemicals, heat or glass are being used", "Only when the teacher is looking", "Only for fire", "Only at the end of the lesson"], "a": 0, "hint": "Eyes can’t be replaced."},
        {"topic": "Controlled environment", "q": "Why do we keep conditions the same in an experiment?", "c": ["So the test is fair and the results can be trusted", "So it finishes faster", "So it looks neat", "So we use less equipment"], "a": 0, "hint": "A fair test changes only one thing."}
      ],
      challenges: [{ sp: 'gogglet', kind: 'gogglet', name: 'Gogglet', at: [8, 13], crew: 'pip', topic: 'Lab safety',
        intro: ['✊ Halt! I’m Gogglet. Nobody gets past me without knowing the lab rules.', 'Beat me and I’ll join your crew. My goggles never come off.'],
        joinLine: 'Goggles on, hair tied back. Let’s go explore!',
        q: 'Why do we wear goggles in the lab?', c: ['To protect our eyes from splashes', 'To see the board better', 'To keep our hair tidy', 'Because they look cool'], a: 0, hint: 'Think about what could fly or splash into your face.',
        more: [{ q: 'A hazard label on a bottle tells you…', c: ['how the chemical could harm you', 'how much the bottle costs', 'who made the bottle', 'what colour the liquid is'], a: 0, hint: 'Hazard means danger.' },
               { q: 'Why is food never allowed in the lab?', c: ['It could get chemicals on it and be eaten', 'It makes the lab smell', 'Teachers want it for themselves', 'It attracts birds'], a: 0, hint: 'What could end up in your mouth?' },
               { q: 'A lab is a controlled environment. That means…', c: ['conditions are kept steady so experiments are safe and fair', 'only teachers can go in', 'the doors are always locked', 'nobody is allowed to talk'], a: 0, hint: 'Controlled = kept the same, on purpose.' }] }],
      palQ: { q: 'Fizz wants to come into the lab with you. What does Fizz need to put on first?', c: ['Safety goggles', 'A hat', 'Sunglasses', 'Nothing'], a: 0, hint: 'Eyes are easy to hurt and hard to fix.' },
      start: [15, 17],
      brief: 'A laboratory is a controlled environment. Rules keep people safe and keep experiments fair. Goggles protect your eyes, long hair gets tied back, and food never comes into the lab. Hazard labels on bottles warn you how a chemical could harm you.',
      words: ['hazard', 'goggles', 'controlled environment'],
      pages: 'Sciences MYP 1 textbook, pages 15–16',
      reading: { title: 'Safe and fair in the lab', minSeconds: 30, paras: [
        'A laboratory is a controlled environment. The rules are there so nobody gets hurt and so experiments give results you can trust.',
        'Goggles go on whenever anyone in the room is doing a practical. Long hair gets tied back, bags go under the bench, and food and drink stay outside.',
        'If something spills or breaks, tell your teacher straight away. Don’t clean up glass or unknown liquids with your hands.',
        'Hazard symbols on bottles warn you what a chemical can do. Read the label before you use anything, and get rid of chemicals the way your teacher says, never just down the sink.',
        'Your class will test how strong an eggshell is. A fair test changes one thing (the independent variable), measures one thing (the dependent variable) and keeps everything else the same (the controlled variables). Repeat it with several eggs so one odd egg can’t fool you.'
      ], source: 'Sciences MYP 1, pages 15–16' },

      people: [
        { crew: 'oldsaw', at: [9, 7], facing: 'down', briefing: true,
          lines: ['Welcome to Safety Harbour, kid. Fog’s rolled in thick today.', 'Before you chase any of it off, read the logbook. Every good recipe has an order.'] },
        { crew: 'pip', at: [21, 9], facing: 'left',
          lines: ['I spotted four fog wisps on this island! Did you?', 'Walk into one and it’ll test you. Get it right and it melts away.', 'Clear them all and something bigger shows up at the dock…'] }
      ],

      stops: [
        { id: 'journal-egg', at: [12, 6], title: 'Logbook stop: plan the egg test', minSeconds: 30, minChars: 20,
          task: 'In your process journal, write the question for your egg-strength test, then list the independent variable, the dependent variable and two things you will keep the same. Then answer below.',
          ask: 'In one sentence: what will you change, and what will you measure?', link: '', linkLabel: 'Open the worksheet' }
      ],
      fog: [
        { name: 'Spill Slime', tier: 1, intro: ["I’m the Spill Slime. I spread across lab benches whenever someone’s careless.", "One question and I’ll mop myself up."], more: [{q: "Broken glass is on the floor. What should you do?", c: ["Tell the teacher and keep people away from it", "Pick it up with your fingers", "Kick it under the bench", "Put it in the normal bin"], a: 0, hint: "Who has the right tools to clean it safely?"}], at: [6, 10], q: 'A beaker tips over and liquid spills on the bench. What do you do first?', c: ['Tell the teacher straight away', 'Wipe it up with your hand', 'Leave it and keep working', 'Wipe it with your sleeve'], a: 0, hint: 'Who in the room knows what the liquid is?', crew: 'kenji' },
        { name: 'Glare Bat', tier: 1, intro: ["Glare Bat! I flap around faces looking for eyes without goggles.", "Show me you know when goggles go on."], more: [{q: "When should your goggles be on?", c: ["Whenever anyone in the room is doing a practical", "Only when you are heating something", "Only if the teacher is watching", "After the experiment is finished"], a: 0, hint: "A splash from the next bench can still reach you."}], at: [24, 6], q: 'Why do we wear safety goggles in the lab?', c: ['To protect our eyes from splashes and flying bits', 'To see small things better', 'So we look like scientists', 'To keep hair tidy'], a: 0, hint: 'Which part of you is easiest to hurt and hardest to fix?', crew: 'kenji' },
        { name: 'Snack Goblin', tier: 2, intro: ["Snack Goblin here. I sneak crisps into labs. Shh.", "Two questions. Get them right and I’ll take my snacks outside."], more: [{q: "Why must long hair be tied back in the lab?", c: ["It could catch fire or fall into chemicals", "So the teacher can see your face", "It looks neater", "It keeps your head warm"], a: 0, hint: "Think about Bunsen burners."}, {q: "What should you do with leftover chemicals at the end of a practical?", c: ["Follow the teacher’s instructions for getting rid of them", "Pour everything down the sink", "Take them home", "Leave them on the bench"], a: 0, hint: "Some chemicals harm the water supply. Environmental responsibility."}], at: [13, 12], q: 'When is it OK to eat or drink in the lab?', c: ['Never', 'At break time', 'If it is only water', 'If the teacher is out'], a: 0, hint: 'Could anything on the bench get onto your food?', crew: 'oldsaw' },
        { name: 'Fume Wisp', tier: 3, intro: ["I’m the Fume Wisp, and I’m the toughest fog on this island.", "Your class is about to test how strong an eggshell is. Let’s see if your test is fair."], more: [{q: "You test which egg holds the most weight before cracking. What is the independent variable?", c: ["The thing you change, like the type or size of egg", "The mass it holds before cracking", "The table you use", "The time of day"], a: 0, hint: "Independent = what you choose to change."}, {q: "In the egg-strength test, what is the dependent variable?", c: ["The mass added before the egg cracks", "The type of egg", "The number of students", "The colour of the egg"], a: 0, hint: "Dependent = what you measure."}, {q: "Why should you repeat the egg test with several eggs?", c: ["One egg might be unusual, so repeats make the result more reliable", "To use up all the eggs", "Because the first egg is always wrong", "To make the test faster"], a: 0, hint: "Reliable results don’t depend on one lucky egg."}], at: [22, 13], q: 'What is the safe way to smell a chemical?', c: ['Gently waft the air towards your nose', 'Sniff hard from the top of the bottle', 'Taste it instead', 'Hold it right under your nose'], a: 0, hint: 'How could you get a tiny bit of the smell, not a full breath?', crew: 'pip' }
      ],

      boss: { name: 'The Hazard Warden', at: [15, 15], q: 'A bottle shows a hazard symbol. What should you do before using it?', c: ['Read the label and put your goggles on', 'Ignore it if the liquid looks like water', 'Taste a drop to check', 'Pour it down the sink to be safe'], a: 0, hint: 'The symbol is a warning. What does a warning ask you to do?', crew: 'mira', intro: ["I am the Hazard Warden. Nobody does a practical on my harbour without a safe, fair plan.", "Five questions. Pass them and your lab licence is yours."], more: [{q: "In a fair test, how many variables do you change at a time?", c: ["One", "Two", "All of them", "None"], a: 0, hint: "Change one, measure one, keep the rest the same."}, {q: "Which is a controlled variable in the egg-strength test?", c: ["Dropping the masses from the same height each time", "The mass that cracks the egg", "The result you get", "Which egg breaks first"], a: 0, hint: "Something you keep the same."}, {q: "Raw egg spills on the bench during the test. What do you do?", c: ["Tell the teacher, clean it up as shown and wash your hands", "Taste it to see if it is fresh", "Leave it for the next class", "Wipe it on your clothes"], a: 0, hint: "Raw egg can carry bacteria."}, {q: "Why do scientists write a method before they start?", c: ["So anyone can repeat the test the same way, safely", "To make the report longer", "Because the teacher asked", "To keep it secret"], a: 0, hint: "Could someone else copy your test exactly?"}] }
    }
  ]
};
