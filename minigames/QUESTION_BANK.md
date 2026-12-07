# The question bank format

One file per unit, `banks/<COURSE>_T<term>.js`, e.g. `banks/MYP1_T1.js`. Every
mini-game reads it. Fill in only the kinds you have; a game that needs a kind
the bank doesn't have says so on its title screen instead of breaking.

Every item can carry:

- `lesson`: the lesson number it belongs to (1–20). Used by the `?lessons=`
  filter. Leave it out for whole-unit items.
- `hint`: a **vague nudge**. A question back to the student, never the answer.
- `src`: **where to look**, e.g. `'Lesson 4 worksheet'` or
  `'Sciences MYP 1 textbook, page 42'`.

## The file

```js
window.BANK = {
  id: 'MYP1_T1',
  course: 'MYP 1 Sciences',
  unit: 'How Scientists Investigate Change: Purifying Water in Myanmar',
  soi: 'Reliable evidence about how materials change lets communities choose safe, sustainable ways to treat a limited resource like water.',

  // 1. Multiple choice. a = the right choice, counting from 0. Choices are shuffled on screen.
  //    Wrong choices should be real misconceptions.
  mcq: [
    { lesson: 2, q: 'What is the independent variable?',
      c: ['The thing you measure', 'The thing you change on purpose', 'The things you keep the same', 'The result you hope for'],
      a: 1, hint: 'The one thing the scientist chooses.', src: 'Sciences MYP 1 textbook, pages 12–14' }
  ],

  // 2. Key words. def is short: under 12 words reads well on a card.
  terms: [
    { lesson: 11, term: 'residue', def: 'The solid left behind on the filter paper' },
    { lesson: 11, term: 'filtrate', def: 'The liquid that passes through the filter' }
  ],

  // 3. Groups for sorting. 2 to 4 groups per set, 4+ items per group.
  groups: [
    { lesson: 7, title: 'Type of change', sets: {
        'physical':   ['ice melting', 'sugar dissolving', 'cutting paper'],
        'chemical':   ['paper burning', 'iron rusting', 'frying an egg'],
        'biological': ['bread going mouldy', 'fruit rotting', 'compost breaking down'] } }
  ],

  // 4. Processes in order. 4 to 8 steps.
  sequences: [
    { lesson: 3, title: 'The investigation cycle',
      steps: ['Ask a question', 'Make a prediction', 'Plan a fair test', 'Collect data', 'Analyse the results', 'Evaluate the method'] }
  ],

  // 5. True or false. Every false one is a misconception students really hold; why explains it.
  statements: [
    { lesson: 11, text: 'A filter can remove salt from sea water.', true: false,
      why: 'Salt is dissolved, so it passes straight through the filter paper.' }
  ],

  // 6. Calculations. tolerance is how far off still counts (0 = exact).
  numeric: [
    { lesson: 4, q: 'A desk is 7 hand-spans long. One hand-span is 18 cm. How long is the desk in cm?',
      answer: 126, unit: 'cm', tolerance: 0, hint: 'Seven lots of eighteen.' }
  ],

  // 7. Flawed methods for "Fix the experiment". Each step is one tap-able line; flaw steps say what's wrong.
  flawed: [
    { lesson: 5, title: 'Which paper towel soaks up most water?',
      steps: [
        { text: 'Take three different paper towels.' },
        { text: 'Pour cold water on one and hot water on the others.', flaw: 'Two variables change: towel AND water temperature.', fix: 'Use water at the same temperature for every towel.' },
        { text: 'Measure how much water each towel holds.' },
        { text: 'Do it once.', flaw: 'One trial is not reliable.', fix: 'Repeat each towel three times and find the average.' }
      ] }
  ],

  // 8. Graph stories for "Graph detective". points are [x, y]; the right story is index a.
  graphs: [
    { lesson: 6, title: 'Cooling water', x: 'time (min)', y: 'temperature (°C)',
      points: [[0, 80], [2, 62], [4, 50], [6, 42], [8, 37], [10, 34]],
      stories: ['The water cooled quickly at first, then more slowly', 'The water heated up steadily', 'The temperature stayed the same', 'The water cooled at a constant rate'],
      a: 0, hint: 'Look at how steep the line is at the start and at the end.' }
  ],

  // 9a. Food webs: arrows go from food to feeder ("energy flows to").
  webs: [
    { lesson: 4, title: 'Inle Lake', organisms: ['algae', 'water snail', 'small fish', 'heron', 'water hyacinth'],
      links: [['algae', 'water snail'], ['algae', 'small fish'], ['water snail', 'small fish'], ['small fish', 'heron']] }
  ],

  // 9b. Branching stories for "Choose-your-path". Each node has text and choices that go to another node id.
  stories: [
    { title: 'The village well', start: 'n1', nodes: {
        n1: { text: 'The village well water is cloudy. What do you test first?', choices: [
              { text: 'Leave a sample to stand overnight', to: 'n2', science: 'Settling shows whether it is a suspension.' },
              { text: 'Boil it and drink it', to: 'bad1' } ] },
        n2: { text: 'Mud settles at the bottom. What next?', end: 'good', choices: [] },
        bad1: { text: 'Boiling kills germs but the mud is still there.', end: 'retry', choices: [] } } }
  ]
};
```

## Writing tips

- Aim for about **10 mcq, 10 terms, 2 group sets, 2 sequences and 10
  statements per unit** to start. That runs ten games.
- Tie every item to a lesson. That's what lets a game follow the class week by
  week, and lets the RPG reuse the same bank.
- Write wrong answers and false statements from real student mistakes. A
  marking pile is the best source there is.
- Keep text short. A falling-sort card or a memory card has about six words of room.

## Where banks come from

- **By hand**: copy `banks/TEMPLATE.js` (to be added with the first game).
- **From the RPG or escape room**: their questions convert straight to `mcq`.
- **From the platform, later**: Stage C already holds each lesson's
  `key_vocabulary`, `formative_check` and textbook pages, which map onto
  `terms`, `mcq` and `src`. Turning that into a bank automatically is a paid
  generation step. **ASK ARIEL FIRST.**
