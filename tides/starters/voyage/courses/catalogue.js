/* The voyage catalogue: every MYP Sciences unit, and the islands planned for it.
   This is the map of the whole game. It holds no questions or readings; those live in each unit's course file.

   How the curriculum maps onto the game (ISLANDS.md explains why):
     grade (MYP 1–5)        → a sea         (each grade sails a different sea, with its own look)
     unit (one per term)    → a chain       (one course file: courses/MYP{grade}_T{term}.js)
     learning experience    → an island     (one lesson, or two or three that belong together)
     lessons 13–16          → no island     (the GRASP summative is done for real, not in the game)
     lessons 17–18          → the review isle (low teacher-load lessons: students play while the teacher grades)
     lessons 19–20          → no island     (feedback and reflection happen in class; the game's feedback form feeds it)

   status: 'live'     built, play-tested, linked from arieldahan.com
           'draft'    built but not yet tried with a class
           'planned'  a name, a lesson range and an idea; nothing built yet
   play:   the island's id in the course file, when it differs from id (old samples)
   theme:  the island's look (engine island.theme): sea (beach and harbour), reef (underwater), sky (cloud islands), jungle
           (dinosaurs). Each theme brings its own monsters: reef = jellies and crabs, sky = cloudlings and bats, jungle = raptors and mites.
   map:    the island template in maps/ (harbour, atoll, reef, cove). 'new:<name>' means a template still to draw.
   Lesson ranges come from the generated unit plans (school_data/gen stage B and C). When the lesson materials on
   the teacher's computer were regenerated with a different order, the materials win: fix the range here.

   Names are first drafts for the teacher to change. Only the course file's own island names reach students. */
window.VOYAGE_CATALOGUE = {
  seas: {
    1: { name: 'The Shallows',     look: 'warm sandbars, mangroves, clear water' },
    2: { name: 'The Compass Sea',  look: 'charts, lighthouses, fault-line cliffs' },
    3: { name: 'The Engine Sea',   look: 'windmills, waterwheels, cranes and docks' },
    4: { name: 'The Deep',         look: 'dark water, mines, forges, old harbours' },
    5: { name: 'The Open Ocean',   look: 'far-off isles, observatories, big skies' }
  },

  units: [
    /* ------------------------------------------------------------ MYP 1 ------------------------------------------------------------ */
    { key: 'MYP1_T1', grade: 1, term: 1, chain: 'The Clearwater Chain', chapters: '1–2',
      unit: 'How Scientists Investigate Change: Purifying Water in Myanmar',
      islands: [
        { id: 'L01', lessons: '1–3',  name: 'Question Quay',      map: 'harbour', theme: 'sea', status: 'planned', idea: 'Testable questions and variables: sort crew claims into testable or not, then label IV, DV and controls on a fair test' },
        { id: 'L04', lessons: '4',    name: 'Safety Harbour',     map: 'harbour', theme: 'sea', status: 'live', play: 'L01',   idea: 'Lab safety. Built as the old one-island sample (courses/MYP1_T1.js, id L01): rename its id to L04 when the chain is built' },
        { id: 'L05', lessons: '5–7',  name: 'Steam Swamp',       map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Natural vs artificial materials, states of matter, changes of state: an assemble mission ordering solid → liquid → gas' },
        { id: 'L08', lessons: '8–9',  name: 'Fizzwater Reef',  map: 'reef', theme: 'reef',    status: 'planned', idea: 'Mixtures, solutions, suspensions, saturation: logbook stops carry the Fizzy Drinks data' },
        { id: 'L10', lessons: '10–12', name: 'Filter Falls',      map: 'cove', theme: 'jungle',    status: 'planned', idea: 'Separation techniques: collect filter, evaporating dish and chromatography paper, match each to an impurity; dungeon = the dirty well' },
        { id: 'R',   lessons: '17–18', name: 'Clearwater Lighthouse', map: 'harbour', theme: 'sea', status: 'planned', idea: 'Review isle: one question from every island, mixed, while the teacher grades the GRASP report' }
      ] },
    { key: 'MYP1_T2', grade: 1, term: 2, chain: 'The Ember Isles', chapters: '3–4',
      unit: 'Energy, Cells, and the Investigation of Change',
      islands: [
        { id: 'L01', lessons: '1–3',  name: 'Cell City Reef',          map: 'harbour', theme: 'reef', status: 'planned', idea: 'Every house is an organelle: walk in and match structure to function' },
        { id: 'L04', lessons: '4–6',  name: 'Is-It-Alive Isle',   map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Necessities of life; the food-cell fair test, with results typed at logbook stops' },
        { id: 'L07', lessons: '7–8',  name: 'Sunbeam Spire', map: 'cove', theme: 'sky',    status: 'planned', idea: 'Energy forms and chains: assemble a chain in order to light the beacon' },
        { id: 'L09', lessons: '9–10', name: 'Blanket Bay',        map: 'reef', theme: 'sea',    status: 'planned', idea: 'Heat loss and insulation fair test (Criterion B cornerstone); chemical vs physical energy changes' },
        { id: 'L11', lessons: '11–12', name: 'Conductor Cove',    map: 'cove', theme: 'sea',    status: 'planned', idea: 'Conduction, convection, radiation; conductor comparison data' },
        { id: 'R',   lessons: '17–18', name: 'Ember Lookout',     map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP1_T3', grade: 1, term: 3, chain: 'The Greenwild Isles', chapters: '5–6',
      unit: 'Ecosystems and Earth Systems: Investigating Balance on a Living Planet',
      islands: [
        { id: 'L01', lessons: '1–3',  name: 'Greenwild Isle',     map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Biotic and abiotic, producers to decomposers: build a food chain from creatures you catch' },
        { id: 'L04', lessons: '4–7',  name: 'Mesocosm Marsh',     map: 'reef', theme: 'jungle',    status: 'planned', idea: 'The mesocosm as a model; observation logs at stops, one per class check-in' },
        { id: 'L08', lessons: '8–9',  name: 'Core Rock',          map: 'cove', theme: 'sea',    status: 'planned', idea: 'Earth-sun-moon, Earth’s layers: the dungeon goes down through crust, mantle and core' },
        { id: 'L10', lessons: '10–12', name: 'Fossil Valley',    map: 'new:volcano', theme: 'jungle', status: 'planned', idea: 'Plates, the rock cycle, atmosphere layers, fossils' },
        { id: 'R',   lessons: '17–18', name: 'Greenwild Sky Tower', map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },

    /* ------------------------------------------------------------ MYP 2 ------------------------------------------------------------ */
    { key: 'MYP2_T1', grade: 2, term: 1, chain: 'The Meridian Isles', chapters: '1–2',
      unit: 'Mapping Motion and Matter: Measuring Our Changing World',
      islands: [
        { id: 'L01', lessons: '1–3',  name: 'Meridian Isle',      map: 'harbour', theme: 'sea', status: 'planned', idea: 'Units, latitude and longitude: find treasure by coordinates on the island grid' },
        { id: 'L04', lessons: '4–7',  name: 'Racetrack Beach',     map: 'reef', theme: 'sea',    status: 'planned', idea: 'Distance-time and speed-time graphs from the class race data' },
        { id: 'L08', lessons: '8–10', name: 'Rocket Ridge',   map: 'cove', theme: 'sky',    status: 'planned', idea: 'Inertia, forces on a trolley, action and reaction (a rocket launch mission)' },
        { id: 'L11', lessons: '11–12', name: 'Metal Mesa',        map: 'atoll', theme: 'sea',   status: 'planned', idea: 'Classifying matter, metal reactivity, atoms and word equations' },
        { id: 'R',   lessons: '17–18', name: 'Meridian Light',    map: 'harbour', theme: 'sea', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP2_T2', grade: 2, term: 2, chain: 'The Echo Isles', chapters: '3–4',
      unit: 'Reading the Signals: Genes, Waves and the Story of Who We Are',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Helix Reef',      map: 'harbour', theme: 'reef', status: 'planned', idea: 'DNA, genes, chromosomes, traits' },
        { id: 'L03', lessons: '3–5',  name: 'Twin Fork Isle',     map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Mitosis, meiosis, Punnett squares: assemble the stages in order' },
        { id: 'L06', lessons: '6–7',  name: 'Shapeshift Shoals',  map: 'reef', theme: 'reef',    status: 'planned', idea: 'Epigenetics and differentiation; what makes a test trustworthy' },
        { id: 'L08', lessons: '8–10', name: 'Forensic Point',     map: 'cove', theme: 'sea',    status: 'planned', idea: 'Catch the robber: gel bands as evidence in a dungeon mystery; ethics of DNA databases at a stop' },
        { id: 'L11', lessons: '11–12', name: 'Echo Reef',         map: 'reef', theme: 'reef',    status: 'planned', idea: 'Waves, light, refraction, seismic waves' },
        { id: 'R',   lessons: '17–18', name: 'Echo Sky Light',   map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP2_T3', grade: 2, term: 3, chain: 'The Faultline Isles', chapters: '5–6',
      unit: 'Systems, Signals and Survival: How Earth and Living Things Respond to Change',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Four Spheres Isle',  map: 'atoll', theme: 'sky',   status: 'planned', idea: 'The four ecospheres and the water cycle' },
        { id: 'L03', lessons: '3–5',  name: 'Rainshadow Peak',    map: 'cove', theme: 'sky',    status: 'planned', idea: 'Climatographs, topography, convection: the mountain splits a wet side from a dry side' },
        { id: 'L06', lessons: '6–7',  name: 'Fossil Fault',     map: 'new:volcano', theme: 'jungle', status: 'planned', idea: 'Plate boundaries from surface evidence and fossils' },
        { id: 'L08', lessons: '8–10', name: 'Tremor Station',     map: 'harbour', theme: 'sea', status: 'planned', idea: 'Real earthquake data, prediction and equity (both cornerstones)' },
        { id: 'L11', lessons: '11–12', name: 'Raptor Run',       map: 'reef', theme: 'jungle',    status: 'planned', idea: 'Stimulus to response; a reaction-time mini-game feeds a logbook stop' },
        { id: 'R',   lessons: '17–18', name: 'Faultline Beacon',  map: 'harbour', theme: 'sea', status: 'planned', idea: 'Review isle' }
      ] },

    /* ------------------------------------------------------------ MYP 3 ------------------------------------------------------------ */
    { key: 'MYP3_T1', grade: 3, term: 1, chain: 'The Windmill Keys', chapters: '1–2',
      unit: 'Powering the Planet: Machines, Energy and Human Impact',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Workhorse Isle',     map: 'harbour', theme: 'sea', status: 'planned', idea: 'Energy, work and power calculations' },
        { id: 'L03', lessons: '3–4',  name: 'Wedge Rock',         map: 'cove', theme: 'sea',    status: 'planned', idea: 'Wedges and pressure; reading the wedge data' },
        { id: 'L05', lessons: '5–8',  name: 'Pulley Docks',       map: 'harbour', theme: 'sea', status: 'planned', idea: 'Levers, moments, pulleys, efficiency: a balance-the-beam mission (like the spring puzzle)' },
        { id: 'L09', lessons: '9–10', name: 'Coal Swamp',          map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Where energy comes from; improving a method' },
        { id: 'L11', lessons: '11–12', name: 'Footprint Isle',    map: 'reef', theme: 'jungle',    status: 'planned', idea: 'Environmental worldviews and human impact data' },
        { id: 'R',   lessons: '17–18', name: 'Windmill Hill',     map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP3_T2', grade: 3, term: 2, chain: 'The Spark Shoals', chapters: '3–4',
      unit: 'Circuits, Cells and Systems: Investigating How Energy Flows',
      islands: [
        { id: 'L01', lessons: '1–3',  name: 'Harvest Isle',       map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Macro and micronutrients, food labels, digestion' },
        { id: 'L04', lessons: '4–6',  name: 'Greenhouse Grove',   map: 'reef', theme: 'jungle',    status: 'planned', idea: 'Respiration and photosynthesis; enzyme fair test; a meal-plan forge' },
        { id: 'L07', lessons: '7',    name: 'Lodestone Isle',     map: 'cove', theme: 'sea',    status: 'planned', idea: 'Mapping magnetic fields' },
        { id: 'L08', lessons: '8–10', name: 'Storm Spire',      map: 'harbour', theme: 'sky', status: 'planned', idea: 'Charge, current, series and parallel: wire the lighthouse' },
        { id: 'L11', lessons: '11–12', name: 'Resistor Reef',     map: 'reef', theme: 'reef',    status: 'planned', idea: 'The resistance investigation: data at stops, a graph question at the boss' },
        { id: 'R',   lessons: '17–18', name: 'Spark Tower',       map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP3_T3', grade: 3, term: 3, chain: 'The Signal Isles', chapters: '5–6',
      unit: 'Signals and Systems: How Technology and the Body Communicate',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Mirror Isle',        map: 'harbour', theme: 'sea', status: 'planned', idea: 'Cameras, mirrors, lenses' },
        { id: 'L03', lessons: '3–5',  name: 'Signal Tower',       map: 'cove', theme: 'sky',    status: 'planned', idea: 'Encoding sound, optical fibres, analogue and digital' },
        { id: 'L06', lessons: '6',    name: 'Jelly Net Reef',      map: 'reef', theme: 'reef',    status: 'planned', idea: 'The nervous system as a network' },
        { id: 'L07', lessons: '7–9',  name: 'Dino Bone Keep',          map: 'cove', theme: 'jungle',    status: 'planned', idea: 'Skeleton, muscles, bone density: the dungeon is a castle of bones' },
        { id: 'L10', lessons: '10–12', name: 'Wellbeing Wharf',   map: 'harbour', theme: 'sea', status: 'planned', idea: 'Substances, lifestyle, health communication' },
        { id: 'R',   lessons: '17–18', name: 'Signal Peak',       map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },

    /* ------------------------------------------------------------ MYP 4 (Sciences by Concept) ------------------------------------------------------------ */
    { key: 'MYP4_T1', grade: 4, term: 1, chain: 'The Lens Isles', chapters: '1–2',
      unit: 'How Do We Know? Scale, Structure and the Reliability of Scientific Evidence',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Proof Isle',         map: 'harbour', theme: 'sea', status: 'planned', idea: 'What counts as science; variables that make a test fair' },
        { id: 'L03', lessons: '3–5',  name: 'Measure Mill',       map: 'cove', theme: 'sea',    status: 'planned', idea: 'SI units, lab safety, peer review and trust; fair-test cornerstone' },
        { id: 'L06', lessons: '6–7',  name: 'Lens Reef',          map: 'atoll', theme: 'reef',   status: 'planned', idea: 'Scale and the microscope: zoom levels as rooms' },
        { id: 'L08', lessons: '8–10', name: 'Electron Cloud',          map: 'reef', theme: 'sky',    status: 'planned', idea: 'Building the atom, electron shells, very large numbers' },
        { id: 'L11', lessons: '11–12', name: 'Four Forces Peak',  map: 'cove', theme: 'sky',    status: 'planned', idea: 'The four fundamental forces; atom to organism' },
        { id: 'R',   lessons: '17–18', name: 'Lens Lighthouse',   map: 'harbour', theme: 'sea', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP4_T2', grade: 4, term: 2, chain: 'The Deep · Bonds, Structures and Systems', chapters: '3–4',
      unit: 'Bonds, Structures and Systems: Designing the Material World',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Element Atoll',      map: 'atoll', theme: 'sea',   status: 'live',   idea: 'Groups, periods and patterns' },
        { id: 'L03', lessons: '3',    name: 'Rust Harbour',       map: 'cove', theme: 'sea',    status: 'live',    idea: 'Reactivity across a period, corrosion, galvanizing' },
        { id: 'L04', lessons: '3–4',  name: 'Key Jungle',         map: 'atoll', theme: 'jungle', status: 'live',   idea: 'Lesson 3 review at the rusty gate, then taxonomy and binomial names; build a dichotomous key' },
        { id: 'L06', lessons: '7–9', name: 'Forge Island',    map: 'harbour', theme: 'sea', status: 'live',   idea: 'Ionic, covalent and metallic bonding; forge compounds' },
        { id: 'L09', lessons: '10–12', name: 'Spring Reef',        map: 'reef', theme: 'reef',    status: 'live',   idea: 'Forces, structures, Hooke’s law' },
        { id: 'R',   lessons: '17–18', name: 'The Deep Lantern',  map: 'harbour', theme: 'reef', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP4_T3', grade: 4, term: 3, chain: 'The Tidepool Isles', chapters: '5–6',
      unit: 'Chemistry of Life: Energy and Balance in the Human Body',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Kiln Isle',          map: 'harbour', theme: 'sea', status: 'planned', idea: 'Energy forms, states of matter, thermal transfer' },
        { id: 'L03', lessons: '3–4',  name: 'Catalyst Cove',      map: 'cove', theme: 'jungle',    status: 'planned', idea: 'Combustion, fossil fuels, enzymes and activation energy' },
        { id: 'L05', lessons: '5–6',  name: 'Sunleaf Isle',       map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Photosynthesis and respiration; Sankey diagrams' },
        { id: 'L07', lessons: '7–8',  name: 'Litmus Lagoon',      map: 'reef', theme: 'reef',    status: 'planned', idea: 'Acids, bases, pH, neutralisation: forge salts from acid + base' },
        { id: 'L09', lessons: '9–12', name: 'Gut Gorge',          map: 'cove', theme: 'jungle',    status: 'planned', idea: 'Digestion and homeostasis: the dungeon follows food from mouth to villi' },
        { id: 'R',   lessons: '17–18', name: 'Tidepool Light',    map: 'harbour', theme: 'sea', status: 'planned', idea: 'Review isle' }
      ] },

    /* ------------------------------------------------------------ MYP 5 (Sciences by Concept) ------------------------------------------------------------ */
    { key: 'MYP5_T1', grade: 5, term: 1, chain: 'The Dynamo Isles', chapters: '7–8',
      unit: 'Circuits, Forces and the Human Machine',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Raptor Ridge',    map: 'harbour', theme: 'jungle', status: 'planned', idea: 'The body as levers; muscles and sliding filaments' },
        { id: 'L03', lessons: '3–5',  name: 'Sprint Strand',      map: 'reef', theme: 'sea',    status: 'planned', idea: 'Newton’s laws, traffic speed, sprint data' },
        { id: 'L06', lessons: '6',    name: 'Prosthetic Port',    map: 'harbour', theme: 'sea', status: 'planned', idea: 'Robots and prosthetics: a stop for a written judgement' },
        { id: 'L07', lessons: '7–10', name: 'Dynamo Isle',        map: 'cove', theme: 'sky',    status: 'planned', idea: 'Circuits, generating electricity, Ohm’s law' },
        { id: 'L11', lessons: '11–12', name: 'Eel Reef',       map: 'cove', theme: 'reef',    status: 'planned', idea: 'Electrolysis, redox, bioelectricity' },
        { id: 'R',   lessons: '17–18', name: 'Dynamo Tower',      map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP5_T2', grade: 5, term: 2, chain: 'The Starfall Isles', chapters: '9–10',
      unit: 'Coded to Continue: Inheritance and Earth’s Place in the Universe',
      islands: [
        { id: 'L01', lessons: '1–2',  name: 'Codon Coast',        map: 'harbour', theme: 'reef', status: 'planned', idea: 'DNA structure, transcription and translation: forge a protein codon by codon' },
        { id: 'L03', lessons: '3–5',  name: 'Mendel’s Garden',    map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Mitosis, meiosis, inheritance, mutation' },
        { id: 'L06', lessons: '6–7',  name: 'Glowstone Isle',     map: 'glowstone', theme: 'sea', status: 'live', idea: 'Lesson 6 review (decay, half-life tunnel, alpha, beta, gamma Geiger–Müller stands, the Glow King) charges the ray cannon that blasts the observatory door; inside, lesson 7 (AU, light year, EM spectrum, red-shift, Big Bang). Worksheet stops Q3–Q7' },
        { id: 'L08', lessons: '8–9',  name: 'Starfall Point',     map: 'reef', theme: 'sky',    status: 'planned', idea: 'The Solar System, gravity, the life of a star, Earth’s spheres and cycles' },
        { id: 'L10', lessons: '10–12', name: 'Smelter Isle',      map: 'cove', theme: 'sea',    status: 'planned', idea: 'Metal extraction, rates of reaction, collision theory' },
        { id: 'R',   lessons: '17–18', name: 'Starfall Observatory', map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle' }
      ] },
    { key: 'MYP5_T3', grade: 5, term: 3, chain: 'The Harbours of Tomorrow', chapters: '11–12',
      unit: 'Science, Society and the Planet: Who Pays the Price of Progress?',
      islands: [
        { id: 'L01', lessons: '1–3',  name: 'Food Web Isle',      map: 'atoll', theme: 'jungle',   status: 'planned', idea: 'Food webs, pyramids, quadrat sampling' },
        { id: 'L04', lessons: '4–5',  name: 'Ammonia Works',      map: 'harbour', theme: 'sea', status: 'planned', idea: 'Haber process, Le Chatelier, fertilisers and eutrophication' },
        { id: 'L06', lessons: '6–7',  name: 'Haze Isle',          map: 'reef', theme: 'sky',    status: 'planned', idea: 'Greenhouse effect, air pollutants, ozone' },
        { id: 'L08', lessons: '8–10', name: 'Tomorrow Harbour',   map: 'harbour', theme: 'sea', status: 'planned', idea: 'Materials, biomimicry, GM crops, regenerative medicine' },
        { id: 'L11', lessons: '11–12', name: 'Clean-Up Reef',        map: 'cove', theme: 'reef',    status: 'planned', idea: 'The systems audit: pollution solutions and innovations' },
        { id: 'R',   lessons: '17–18', name: 'Last Light',        map: 'harbour', theme: 'sky', status: 'planned', idea: 'Review isle: the last island of MYP' }
      ] }
  ]
};
if (typeof module !== 'undefined') module.exports = window.VOYAGE_CATALOGUE;
