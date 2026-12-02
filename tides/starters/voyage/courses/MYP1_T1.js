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
      id: 'L01', lesson: 1, name: 'Safety Harbour', map: 'harbour',
      start: [15, 17],
      brief: 'A laboratory is a controlled environment. Rules keep people safe and keep experiments fair. Goggles protect your eyes, long hair gets tied back, and food never comes into the lab. Hazard labels on bottles warn you how a chemical could harm you.',
      words: ['hazard', 'goggles', 'controlled environment'],
      pages: 'Sciences MYP 1 textbook, pages 15–16',

      people: [
        { crew: 'oldsaw', at: [9, 7], facing: 'down', briefing: true,
          lines: ['Welcome to Safety Harbour, kid. Fog’s rolled in thick today.', 'Before you chase any of it off, read the logbook. Every good recipe has an order.'] },
        { crew: 'pip', at: [21, 9], facing: 'left',
          lines: ['I spotted four fog wisps on this island! Did you?', 'Walk into one and it’ll test you. Get it right and it melts away.', 'Clear them all and something bigger shows up at the dock…'] }
      ],

      fog: [
        { name: 'Spill Slime', at: [6, 10], q: 'A beaker tips over and liquid spills on the bench. What do you do first?', c: ['Wipe it up with your hand', 'Tell the teacher straight away', 'Leave it and keep working', 'Wipe it with your sleeve'], a: 1, hint: 'Who in the room knows what the liquid is?', crew: 'kenji' },
        { name: 'Glare Bat', at: [24, 6], q: 'Why do we wear safety goggles in the lab?', c: ['To see small things better', 'To protect our eyes from splashes and flying bits', 'So we look like scientists', 'To keep hair tidy'], a: 1, hint: 'Which part of you is easiest to hurt and hardest to fix?', crew: 'kenji' },
        { name: 'Snack Goblin', at: [13, 12], q: 'When is it OK to eat or drink in the lab?', c: ['Never', 'At break time', 'If it is only water', 'If the teacher is out'], a: 0, hint: 'Could anything on the bench get onto your food?', crew: 'oldsaw' },
        { name: 'Fume Wisp', at: [22, 13], q: 'What is the safe way to smell a chemical?', c: ['Sniff hard from the top of the bottle', 'Gently waft the air towards your nose', 'Taste it instead', 'Hold it right under your nose'], a: 1, hint: 'How could you get a tiny bit of the smell, not a full breath?', crew: 'pip' }
      ],

      boss: { name: 'The Hazard Warden', at: [15, 15], q: 'A bottle shows a hazard symbol. What should you do before using it?', c: ['Read the label and put your goggles on', 'Ignore it if the liquid looks like water', 'Taste a drop to check', 'Pour it down the sink to be safe'], a: 0, hint: 'The symbol is a warning. What does a warning ask you to do?', crew: 'mira' }
    }
  ]
};
