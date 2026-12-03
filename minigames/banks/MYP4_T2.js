/* Question bank: MYP 4 Sciences (grade 9), Term 2: Bonds, Structures and Systems: Designing the Material World.
   Chapters 3 (How do we organize the natural world? pages 52–75) and 4 (What makes a material world? pages 76–107)
   of Sciences MYP 4 and 5 by Concept. Lesson numbers follow the unit plan on Ariel's PC (updated 2026-12-03: 4 taxonomy, 7 ionic, 8 covalent and metallic, 9 bonding lab, 10 structures, 11 earthquake-safe buildings, 12 Hooke's law).
   Textbook pages are scanned-PDF page numbers and may be a page or two off the printed book.
   Hand-written for the play-test: check every item before it goes in front of a class. */
window.BANK = {
  id: 'MYP4_T2',
  course: 'MYP 4 Sciences',
  unit: 'Bonds, Structures and Systems',
  soi: 'The way atoms bond determines the properties engineers can exploit to design materials and structures fit for a specific purpose.',

  mcq: [
    { lesson: 1, q: 'What decides the order of elements in the modern periodic table?', c: ['Atomic number', 'Atomic mass', 'Date of discovery', 'Number of neutrons'], a: 0, hint: 'Mendeleev used one number; the modern table uses a different one. Which never repeats?', src: 'Sciences MYP 4 and 5 textbook, pages 52–58' },
    { lesson: 1, q: 'Elements in the same group have the same…', c: ['number of outer-shell electrons', 'number of neutrons', 'atomic mass', 'number of electron shells'], a: 0, hint: 'Same group, similar reactions. What part of the atom does the reacting?', src: 'Sciences MYP 4 and 5 textbook, pages 52–58' },
    { lesson: 2, q: 'Going down group 1, the alkali metals become…', c: ['more reactive', 'less reactive', 'non-metals', 'noble gases'], a: 0, hint: 'The outer electron gets further from the nucleus. Is it easier or harder to lose?', src: 'Sciences MYP 4 and 5 textbook, pages 58–64' },
    { lesson: 2, q: 'Why are the noble gases (group 18) so unreactive?', c: ['Their outer shell is full', 'They are too heavy', 'They have no electrons', 'They are always liquids'], a: 0, hint: 'What are other atoms trying to achieve when they react?', src: 'Sciences MYP 4 and 5 textbook, pages 58–64' },
    { lesson: 4, q: 'Which is the correct way to write a binomial name?', c: ['Panthera tigris', 'panthera Tigris', 'PANTHERA TIGRIS', 'Tigris panthera'], a: 0, hint: 'Genus first, with a capital. Species second, without.', src: 'Sciences MYP 4 and 5 textbook, pages 65–68' },
    { lesson: 7, q: 'In an ionic bond between sodium and chlorine, what happens to the electron?', c: ['Sodium gives one electron to chlorine', 'They share a pair of electrons', 'Chlorine gives one electron to sodium', 'Both lose an electron'], a: 0, hint: 'Which one is a metal with one lonely outer electron?', src: 'Sciences MYP 4 and 5 textbook, pages 76–81' },
    { lesson: 8, q: 'A covalent bond forms when two non-metal atoms…', c: ['share a pair of electrons', 'transfer an electron', 'share a sea of delocalized electrons', 'repel each other'], a: 0, hint: 'Neither atom wants to give an electron away. What can they do instead?', src: 'Sciences MYP 4 and 5 textbook, pages 82–88' },
    { lesson: 8, q: 'Why do metals conduct electricity?', c: ['They have delocalized electrons that can move', 'Their ions are fixed in place', 'They share electron pairs', 'They contain water'], a: 0, hint: 'Current is moving charge. What in a metal is free to move?', src: 'Sciences MYP 4 and 5 textbook, pages 82–88' },
    { lesson: 9, q: 'Magnesium (2+) bonds with oxygen (2−). What is the formula?', c: ['MgO', 'Mg₂O', 'MgO₂', 'Mg₂O₂'], a: 0, hint: 'How many of each ion do you need for the charges to cancel?', src: 'Sciences MYP 4 and 5 textbook, pages 89–95' },
    { lesson: 10, q: 'A bridge is in equilibrium. What is the resultant force on it?', c: ['Zero', 'Its weight', 'The tension in the cables', 'The load it carries'], a: 0, hint: 'If it isn’t speeding up, slowing down or moving, what must the forces do?', src: 'Sciences MYP 4 and 5 textbook, pages 96–101' },
    { lesson: 10, q: 'Why are triangles used so often in bridges and towers?', c: ['A triangle can’t change shape without changing a side length', 'Triangles use less metal than any other shape', 'Triangles look modern', 'Triangles have no forces on them'], a: 0, hint: 'Push the corner of a square frame and of a triangle frame. Which one folds?', src: 'Sciences MYP 4 and 5 textbook, pages 96–101' },
    { lesson: 12, q: 'A spring obeys Hooke’s law. If the force doubles, the extension…', c: ['doubles', 'halves', 'stays the same', 'quadruples'], a: 0, hint: 'F = kx. If k stays the same, what happens to x?', src: 'Sciences MYP 4 and 5 textbook, pages 96–103' },
    { lesson: 12, q: 'What happens after a spring is stretched past its elastic limit?', c: ['It doesn’t return to its original length', 'It snaps back perfectly', 'Its spring constant doubles', 'It obeys Hooke’s law even better'], a: 0, hint: 'Elastic means it comes back. What does plastic mean?', src: 'Sciences MYP 4 and 5 textbook, pages 96–103' },
    { lesson: 8, q: 'Why is an alloy usually harder than the pure metal?', c: ['Different-sized atoms stop the layers sliding', 'It has no delocalized electrons', 'It contains ionic bonds', 'Its atoms are all the same size'], a: 0, hint: 'Pure metal atoms sit in neat layers. What happens if you add bigger or smaller atoms?', src: 'Sciences MYP 4 and 5 textbook, pages 104–107' },
    { lesson: 8, q: 'Diamond and graphite are both pure carbon. Why is graphite soft?', c: ['Its layers are held by weak forces and slide', 'It contains a different element', 'It has ionic bonds', 'Its atoms are bigger'], a: 0, hint: 'Same atoms, different arrangement. How is graphite arranged?', src: 'Sciences MYP 4 and 5 textbook, pages 104–107' }
  ],

  terms: [
    { lesson: 1, term: 'atomic number', def: 'The number of protons in an atom' },
    { lesson: 1, term: 'group', def: 'A column of the periodic table' },
    { lesson: 1, term: 'period', def: 'A row of the periodic table' },
    { lesson: 2, term: 'halogens', def: 'Group 17: reactive non-metals' },
    { lesson: 2, term: 'noble gases', def: 'Group 18: full outer shells, very unreactive' },
    { lesson: 4, term: 'binomial name', def: 'Genus plus species, e.g. Homo sapiens' },
    { lesson: 4, term: 'dichotomous key', def: 'Pairs of questions that identify an organism' },
    { lesson: 7, term: 'ion', def: 'An atom that has lost or gained electrons' },
    { lesson: 7, term: 'ionic bond', def: 'Attraction between oppositely charged ions' },
    { lesson: 8, term: 'covalent bond', def: 'A shared pair of electrons' },
    { lesson: 8, term: 'delocalized electrons', def: 'Electrons free to move through a metal' },
    { lesson: 10, term: 'tension', def: 'A pulling, stretching force' },
    { lesson: 10, term: 'compression', def: 'A pushing, squashing force' },
    { lesson: 12, term: 'elastic limit', def: 'Past this, a material won’t return to shape' },
    { lesson: 12, term: 'spring constant', def: 'Force needed per unit of extension (k)' },
    { lesson: 8, term: 'allotrope', def: 'A different structure of the same element' },
    { lesson: 8, term: 'alloy', def: 'A mixture of a metal with other elements' },
    { lesson: 8, term: 'composite', def: 'Two materials combined for better properties' }
  ],

  groups: [
    { lesson: 8, title: 'Type of bonding', src: 'Sciences MYP 4 and 5 textbook, pages 76–88', sets: {
      'ionic':    ['sodium chloride', 'magnesium oxide', 'calcium fluoride', 'potassium bromide'],
      'covalent': ['water', 'carbon dioxide', 'methane', 'diamond'],
      'metallic': ['copper wire', 'iron nail', 'aluminium foil', 'brass (an alloy)'] } },
    { lesson: 2, title: 'Group in the periodic table', src: 'Sciences MYP 4 and 5 textbook, pages 58–64', sets: {
      'group 1 alkali metals': ['lithium', 'sodium', 'potassium', 'rubidium'],
      'group 17 halogens':     ['fluorine', 'chlorine', 'bromine', 'iodine'],
      'group 18 noble gases':  ['helium', 'neon', 'argon', 'krypton'] } },
    { lesson: 10, title: 'Force in the beam', src: 'Sciences MYP 4 and 5 textbook, pages 96–101', sets: {
      'tension':     ['a stretched bridge cable', 'a rope holding a bucket', 'a bungee cord at the bottom', 'the bottom edge of a loaded beam'],
      'compression': ['a pillar under a roof', 'the top edge of a loaded beam', 'a stone arch', 'a car tyre under the car'] } }
  ],

  sequences: [
    { lesson: 7, title: 'How sodium chloride forms', hint: 'Something has to leave before anything can be attracted.', src: 'Sciences MYP 4 and 5 textbook, pages 76–81',
      steps: ['Sodium has one outer electron', 'Sodium transfers it to chlorine', 'Sodium becomes Na⁺, chlorine becomes Cl⁻', 'Opposite charges attract', 'A giant ionic lattice forms'] },
    { lesson: 12, title: 'Testing a spring', hint: 'You need a starting length before anything else is useful.', src: 'Sciences MYP 4 and 5 textbook, pages 96–103',
      steps: ['Measure the spring’s original length', 'Hang a known mass on it', 'Measure the new length', 'Calculate the extension', 'Repeat with more mass and plot force against extension'] },
    { lesson: 11, title: 'From bonds to blueprint', hint: 'Start with the smallest thing and work up to what an engineer cares about.', src: 'Sciences MYP 4 and 5 textbook, pages 104–107',
      steps: ['Atoms', 'The bonds between them', 'The structure they build', 'The material’s properties', 'The job it’s used for'] },
    { lesson: 4, title: 'Classification levels, biggest to smallest', hint: 'The last two make the binomial name.', src: 'Sciences MYP 4 and 5 textbook, pages 65–68',
      steps: ['Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'] }
  ],

  statements: [
    { lesson: 1, text: 'The modern periodic table is ordered by atomic mass.', true: false, why: 'It is ordered by atomic number, the number of protons.' },
    { lesson: 2, text: 'Potassium reacts with water more violently than sodium.', true: true, why: 'Reactivity increases down group 1: the outer electron is further from the nucleus.' },
    { lesson: 2, text: 'Halogens get more reactive going down the group.', true: false, why: 'Halogens gain an electron to react, which gets harder further from the nucleus, so they get less reactive.' },
    { lesson: 7, text: 'Ionic compounds conduct electricity when molten or dissolved.', true: true, why: 'The ions are free to move then; in a solid they’re locked in the lattice.' },
    { lesson: 7, text: 'Solid salt conducts electricity.', true: false, why: 'The ions are fixed in the lattice, so no charge can flow.' },
    { lesson: 8, text: 'Metals bend instead of shattering because their layers can slide.', true: true, why: 'Delocalized electrons hold the ions together even as layers move.' },
    { lesson: 8, text: 'In a covalent bond, one atom takes an electron from the other.', true: false, why: 'Covalent atoms share a pair of electrons; taking one is ionic.' },
    { lesson: 10, text: 'An object at rest has no forces acting on it.', true: false, why: 'The forces are balanced, not absent. A book on a desk has weight and an upward push.' },
    { lesson: 12, text: 'Below its elastic limit, a spring returns to its original length.', true: true, why: 'That’s what elastic means. Past the limit the change is plastic.' },
    { lesson: 12, text: 'Hooke’s law works for any stretch, however big.', true: false, why: 'Only up to the limit of proportionality; after that the graph curves.' },
    { lesson: 8, text: 'Diamond and graphite are made of different elements.', true: false, why: 'Both are pure carbon. They’re allotropes: same element, different structure.' },
    { lesson: 8, text: 'Steel is an alloy of iron.', true: true, why: 'Steel is iron with a small amount of carbon and sometimes other metals.' }
  ],

  numeric: [
    { lesson: 12, q: 'A spring has k = 20 N/m. What force stretches it by 0.15 m?', answer: 3, unit: 'N', tolerance: 0, hint: 'F = k × x.' },
    { lesson: 12, q: 'A 4 N force stretches a spring 0.08 m. What is its spring constant?', answer: 50, unit: 'N/m', tolerance: 0, hint: 'k = F ÷ x.' },
    { lesson: 1, q: 'An atom has 11 protons and 12 neutrons. What is its mass number?', answer: 23, unit: '', tolerance: 0, hint: 'Mass number counts both kinds of particle in the nucleus.' },
    { lesson: 7, q: 'Chlorine (atomic number 17) gains one electron. How many electrons does the ion have?', answer: 18, unit: 'electrons', tolerance: 0, hint: 'A neutral atom has as many electrons as protons. Then add one.' }
  ]
};
