/* Question bank: MYP 1 Sciences, Term 1 (Purifying Water in Myanmar).
   Every mini-game reads this file. Format: ../QUESTION_BANK.md. Copy TEMPLATE.js to start a new unit.

   Lesson numbers are a sample mapping onto the unit's 12 concept lessons
   (1 safety, 2 variables, 3 investigating, 4 measuring, 5 particles, 6 changes of state,
   7 types of change, 8 mixtures, 9 dissolving, 10 filtering and evaporating,
   11 distillation and chromatography, 12 treating water). Change them to match your own plan.
   Textbook pages are scanned-PDF page numbers and may be a page or two off the printed book. */
window.BANK = {
  id: 'MYP1_T1',
  course: 'MYP 1 Sciences',
  unit: 'Purifying Water in Myanmar',
  soi: 'Reliable evidence about how materials change lets communities choose safe, sustainable ways to treat a limited resource like water.',

  mcq: [
    { lesson: 1, q: 'A beaker tips over and liquid spills on the bench. What do you do first?', c: ['Tell the teacher straight away', 'Wipe it up with your hand', 'Leave it and keep working', 'Wipe it with your sleeve'], a: 0, hint: 'Who in the room knows what the liquid is?', src: 'Sciences MYP 1 textbook, pages 15–16' },
    { lesson: 1, q: 'What is the safe way to smell a chemical?', c: ['Gently waft the air towards your nose', 'Sniff hard from the top of the bottle', 'Hold it right under your nose', 'Taste a tiny drop instead'], a: 0, hint: 'How could you get a tiny bit of the smell, not a full breath?', src: 'Sciences MYP 1 textbook, pages 15–16' },
    { lesson: 2, q: 'What is the independent variable?', c: ['The thing you change on purpose', 'The thing you measure', 'The things you keep the same', 'The result you hope for'], a: 0, hint: 'The one thing the scientist chooses.', src: 'Sciences MYP 1 textbook, pages 10–14' },
    { lesson: 2, q: 'Which of these is a testable question?', c: ['Does water temperature change how fast sugar dissolves?', 'Is chocolate nicer than vanilla?', 'What is the best colour?', 'Why are cats cute?'], a: 0, hint: 'Which one could you measure?', src: 'Sciences MYP 1 textbook, pages 10–14' },
    { lesson: 3, q: 'Why repeat an experiment several times?', c: ['To make the results more reliable', 'To use up the equipment', 'Because the first try is always wrong', 'To make the lesson last longer'], a: 0, hint: 'What if your first try was bad luck?', src: 'Sciences MYP 1 textbook, pages 18–19' },
    { lesson: 5, q: 'In which state are the particles packed closely in a fixed pattern?', c: ['Solid', 'Liquid', 'Gas', 'All three'], a: 0, hint: 'Which state keeps its own shape?', src: 'Sciences MYP 1 textbook, page 32' },
    { lesson: 6, q: 'Water vapour turns into droplets on a cold window. What is this change called?', c: ['Condensation', 'Evaporation', 'Melting', 'Freezing'], a: 0, hint: 'Gas to liquid. Think of a cold glass on a hot day.', src: 'Sciences MYP 1 textbook, page 32' },
    { lesson: 7, q: 'Which of these is a chemical change?', c: ['Iron rusting', 'Ice melting', 'Sugar dissolving', 'Cutting paper'], a: 0, hint: 'Which one makes a new substance you can’t easily get back from?', src: 'Sciences MYP 1 textbook, pages 25–50' },
    { lesson: 10, q: 'Which method separates sand from water?', c: ['Filtration', 'Evaporation', 'Chromatography', 'Distillation'], a: 0, hint: 'The sand grains are too big to fit through something.', src: 'Sciences MYP 1 textbook, page 42' },
    { lesson: 11, q: 'Which method gets pure drinking water from sea water?', c: ['Distillation', 'Filtration', 'Chromatography', 'Stirring'], a: 0, hint: 'You need to keep the water and leave the salt behind.', src: 'Sciences MYP 1 textbook, pages 44–45' },
    { lesson: 11, q: 'Which method separates the colours in a pen ink?', c: ['Chromatography', 'Filtration', 'Distillation', 'Evaporation'], a: 0, hint: 'Paper, a little water, and patience.', src: 'Sciences MYP 1 textbook, page 40' },
    { lesson: 12, q: 'Why do many households in Myanmar boil water before drinking it?', c: ['To kill germs', 'To remove mud', 'To remove salt', 'To make it taste sweeter'], a: 0, hint: 'Boiling doesn’t remove things. What does it do to living things?', src: 'Sciences MYP 1 textbook, page 40' }
  ],

  terms: [
    { lesson: 1, term: 'hazard', def: 'Something that could cause harm' },
    { lesson: 2, term: 'independent variable', def: 'The one thing you change on purpose' },
    { lesson: 2, term: 'dependent variable', def: 'The thing you measure' },
    { lesson: 2, term: 'controlled variable', def: 'Something you keep the same' },
    { lesson: 3, term: 'prediction', def: 'What you think will happen, and why' },
    { lesson: 3, term: 'reliable', def: 'Gives similar results when repeated' },
    { lesson: 5, term: 'particle', def: 'A tiny piece that matter is made of' },
    { lesson: 6, term: 'evaporation', def: 'A liquid turning into a gas' },
    { lesson: 6, term: 'condensation', def: 'A gas turning into a liquid' },
    { lesson: 8, term: 'mixture', def: 'Two or more substances not joined together' },
    { lesson: 9, term: 'solute', def: 'The substance that dissolves' },
    { lesson: 9, term: 'solvent', def: 'The liquid that does the dissolving' },
    { lesson: 10, term: 'residue', def: 'The solid left behind on the filter paper' },
    { lesson: 10, term: 'filtrate', def: 'The liquid that passes through the filter' },
    { lesson: 11, term: 'distillation', def: 'Boiling then condensing to collect a pure liquid' }
  ],

  groups: [
    { lesson: 7, title: 'Type of change', sets: {
      'physical':   ['ice melting', 'sugar dissolving', 'cutting paper', 'water boiling', 'glass breaking'],
      'chemical':   ['paper burning', 'iron rusting', 'frying an egg', 'baking a cake', 'a match lighting'],
      'biological': ['bread going mouldy', 'fruit rotting', 'compost breaking down', 'a seed sprouting'] } },
    { lesson: 5, title: 'State of matter', sets: {
      'solid':  ['ice cube', 'wooden spoon', 'sand grain', 'salt crystal'],
      'liquid': ['river water', 'cooking oil', 'milk', 'honey'],
      'gas':    ['steam', 'air in a balloon', 'oxygen', 'water vapour'] } },
    { lesson: 10, title: 'Best way to separate it', sets: {
      'filtration':     ['sand from water', 'tea leaves from tea', 'mud from river water', 'rice from washing water'],
      'evaporation':    ['salt from sea water', 'sugar from sugar water', 'copper sulfate crystals'],
      'distillation':   ['drinking water from sea water', 'pure water from ink'] } }
  ],

  sequences: [
    { lesson: 3, title: 'The investigation cycle', hint: 'You can’t analyse data you haven’t collected.', src: 'Sciences MYP 1 textbook, pages 18–19',
      steps: ['Ask a testable question', 'Make a prediction', 'Plan a fair test', 'Collect data', 'Analyse the results', 'Evaluate the method'] },
    { lesson: 6, title: 'Ice to steam', hint: 'Follow the heat: what happens to the particles first?', src: 'Sciences MYP 1 textbook, page 32',
      steps: ['Solid ice', 'Ice melts', 'Liquid water', 'Water boils', 'Steam (a gas)'] },
    { lesson: 10, title: 'Cleaning muddy salt water', hint: 'Get the big bits out before you deal with what’s dissolved.', src: 'Sciences MYP 1 textbook, pages 40–45',
      steps: ['Let the mud settle', 'Pour off the water', 'Filter out the fine mud', 'Evaporate the water', 'Collect the salt crystals'] },
    { lesson: 11, title: 'How distillation works', hint: 'Water has to become a gas and then a liquid again.', src: 'Sciences MYP 1 textbook, pages 44–45',
      steps: ['Heat the salty water', 'Water boils into steam', 'Steam travels into the condenser', 'Cold condenser turns steam to liquid', 'Pure water drips into the beaker'] }
  ],

  statements: [
    { lesson: 1, text: 'You can eat in the lab if you keep your food in a bag.', true: false, why: 'Chemicals on hands and benches can get onto food. No food in the lab, ever.' },
    { lesson: 2, text: 'A fair test changes only one variable at a time.', true: true, why: 'If two things change, you can’t tell which one caused the result.' },
    { lesson: 5, text: 'Particles in a gas are far apart and move quickly.', true: true, why: 'That’s why gases spread out to fill any container.' },
    { lesson: 5, text: 'Particles get bigger when a substance is heated.', true: false, why: 'The particles stay the same size; they move faster and spread further apart.' },
    { lesson: 6, text: 'Melting ice is a chemical change.', true: false, why: 'It’s still water. You can freeze it back, so it’s physical.' },
    { lesson: 7, text: 'Rusting makes a new substance.', true: true, why: 'Iron reacts with oxygen and water to make iron oxide.' },
    { lesson: 9, text: 'When sugar dissolves, it disappears.', true: false, why: 'The sugar is still there, spread out as tiny particles. Taste the water.' },
    { lesson: 10, text: 'A filter can remove salt from sea water.', true: false, why: 'Salt is dissolved, so it passes straight through the filter paper.' },
    { lesson: 11, text: 'Distillation can get pure water from salty water.', true: true, why: 'The water boils off and condenses; the salt stays behind.' },
    { lesson: 12, text: 'Clear water is always safe to drink.', true: false, why: 'Germs and dissolved chemicals are invisible. Clear isn’t the same as clean.' },
    { lesson: 12, text: 'Boiling water kills most germs.', true: true, why: 'High temperature kills most bacteria, but it doesn’t remove dissolved chemicals.' }
  ],

  numeric: [
    { lesson: 4, q: 'A desk is 7 hand-spans long. One hand-span is 18 cm. How long is the desk in cm?', answer: 126, unit: 'cm', tolerance: 0, hint: 'Seven lots of eighteen.' },
    { lesson: 4, q: 'A beaker holds 250 mL. How many beakers fill a 1 litre bottle?', answer: 4, unit: 'beakers', tolerance: 0, hint: 'How many mL are in one litre?' },
    { lesson: 3, q: 'Three trials took 12 s, 14 s and 13 s. What is the mean time?', answer: 13, unit: 's', tolerance: 0, hint: 'Add them up, then share by how many trials.' }
  ]
};
