/* Blank question bank. Copy this file, rename it (e.g. MYP3_T2.js), and fill in what you have.
   Full guide with every item kind: ../QUESTION_BANK.md
   Open any game with ?bank=MYP3_T2 to play your file.

   Rules that keep the games fair:
   - hint is a vague nudge, a question back to the student. Never the answer.
   - src says where to look: a lesson worksheet or a textbook page.
   - Wrong choices and false statements should be mistakes students really make.
   - Keep card text short: about six words fits a falling card or a memory shell. */
window.BANK = {
  id: 'CHANGE_ME',              // same as the file name
  course: 'MYP ? Sciences',
  unit: 'Unit title',
  soi: 'Statement of inquiry (shown on every results screen).',

  // Quiz board, escape room. a = the right choice, counting from 0. Choices are shuffled on screen.
  mcq: [
    { lesson: 1, q: 'Question?', c: ['Right answer', 'Wrong 1', 'Wrong 2', 'Wrong 3'], a: 0, hint: 'A nudge.', src: 'Textbook, page ?' }
  ],

  // Memory pairs, quiz board.
  terms: [
    { lesson: 1, term: 'word', def: 'Short meaning, under 12 words' }
  ],

  // Falling sort. 2 to 3 groups per set (4 is OK on laptops), 4+ items per group.
  groups: [
    { lesson: 1, title: 'Sort by ...', sets: {
      'group A': ['item', 'item', 'item', 'item'],
      'group B': ['item', 'item', 'item', 'item'] } }
  ],

  // Sequence it. 4 to 8 steps, in the right order.
  sequences: [
    { lesson: 1, title: 'Process name', hint: 'A nudge.', src: 'Textbook, page ?', steps: ['First', 'Second', 'Third', 'Fourth'] }
  ],

  // Falling sort (true/false round), quiz board. why explains the right answer.
  statements: [
    { lesson: 1, text: 'A sentence that is true or false.', true: false, why: 'Why it is false.' }
  ],

  // Quiz board (500 row).
  numeric: [
    { lesson: 1, q: 'A calculation?', answer: 0, unit: 'cm', tolerance: 0, hint: 'A nudge.' }
  ]
};
