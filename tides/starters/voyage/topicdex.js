/* Tides of Inquiry: topic banks (Dillon, 16 Dec 2026).
   "Questions should be more unique, different, and have more variety based on different sections of the topic and
   new extended learning." Each topic group has:
     ext       questions that go past the lesson ("Beyond the lesson"), tagged by section (sec) and level (lvl 1-3).
               Wild battles mix one of these in, next to the monster's own question and one lesson question.
     research  tasks done OUTSIDE the game: read an article, write what you understood, cite it in APA 7.
               The game checks the answer at once (rule-based, no AI) and says what to fix.
   map links a course + island to its group. An island can also bring its own: island.research and island.ext
   (same shapes) win over the group. Right answer is always a: 0; the game shuffles the choices. US spelling. */
window.VOYAGE_TOPICS = {
  map: {
    'myp1-t1:L01': 'safety',
    'myp2-t2:L04': 'cells', 'myp5-t2:L04': 'cells',
    'myp2-t2:G04': 'genetics', 'myp5-t2:G04': 'genetics',
    'myp2-t2:L06': 'forensics',
    'myp3-t2:L04': 'digestion', 'myp3-t2:G05': 'digestion',
    'myp4-t2:L01': 'periodic', 'myp4-t2:L03': 'reactivity', 'myp4-t2:L04': 'classification',
    'myp4-t2:L06': 'bonding', 'myp4-t2:L09': 'forces',
    'myp5-t2:L06': 'radiation'
  },
  groups: {
    safety: {
      ext: [
        { sec: 'Hazard symbols', lvl: 1, q: 'A red diamond with an exclamation mark (!) on a bottle means the chemical is…', c: ['harmful or an irritant: it can hurt skin or eyes', 'explosive', 'radioactive', 'completely safe'], a: 0, hint: '! means "be careful".', fact: 'These GHS symbols are the same in most countries, so a label in Japan looks like a label in Myanmar.' },
        { sec: 'Hazard symbols', lvl: 2, q: 'The corrosive symbol shows liquid dripping onto a hand and a metal bar. A corrosive chemical…', c: ['can destroy skin and metal', 'catches fire easily', 'explodes when shaken', 'is always a gas'], a: 0, hint: 'Look at what happens to the hand in the picture.', fact: 'Strong acids and strong alkalis are both corrosive. Alkalis can feel soapy, which makes them sneaky.' },
        { sec: 'Fire safety', lvl: 1, q: 'Which fire must you NEVER throw water on?', c: ['Burning oil or fat', 'Burning paper', 'Burning wood', 'Burning cardboard'], a: 0, hint: 'Oil floats on water.', fact: 'Water sinks under hot oil, boils at once and throws burning oil into the air. A fire blanket smothers it instead.' },
        { sec: 'Fire safety', lvl: 2, q: 'The fire triangle: a fire needs heat, fuel and…', c: ['oxygen', 'water', 'carbon dioxide', 'sand'], a: 0, hint: 'You breathe it in.', fact: 'Take away any one side of the triangle and the fire goes out. A fire blanket takes away the oxygen.' },
        { sec: 'Lab equipment', lvl: 1, q: 'Why do you point a heated test tube away from people?', c: ['The hot liquid can suddenly spit out', 'It heats up faster', 'The flame burns brighter', 'It is easier to read the scale'], a: 0, hint: 'Think about hot liquid jumping.', fact: 'Scientists call this sudden spitting "bumping". Heating gently and shaking slowly helps stop it.' },
        { sec: 'Fair tests', lvl: 2, q: 'In a fair test, which variable do you change on purpose?', c: ['The independent variable', 'The dependent variable', 'The control variables', 'All of them at once'], a: 0, hint: 'I change it. It doesn’t depend on anything.', fact: 'You measure the dependent variable and keep the control variables the same.' },
        { sec: 'Beyond the lab', lvl: 3, q: 'Why is the blue Bunsen flame hotter than the yellow one?', c: ['The air hole is open, so the gas burns completely', 'Blue gas is a different gas', 'Less gas comes out', 'The yellow flame has more oxygen'], a: 0, hint: 'Open air hole = more oxygen.', fact: 'The yellow "safety flame" is yellow because tiny bits of unburned soot glow in it.' },
        { sec: 'Beyond the lab', lvl: 2, q: 'Marie Curie’s notebooks from over 100 years ago are still…', c: ['radioactive, so readers wear protective gear', 'written in invisible ink', 'lost at sea', 'kept frozen in ice'], a: 0, hint: 'She studied radium.', fact: 'Her notebooks are kept in lead-lined boxes in Paris. Radium-226 has a half-life of about 1,600 years.' }
      ],
      research: [
        { id: 'goggles', title: 'Why goggles?', ask: 'Find out how a chemical splash can harm your eyes, and how goggles and an eye wash station help.', search: ['why wear safety goggles in the lab', 'eye wash station chemistry'], keys: ['eye', 'goggles', 'chemical', 'splash', 'wash', 'protect'] },
        { id: 'ghs', title: 'Hazard symbols around the world', ext: true, ask: 'Find out what the GHS hazard symbols are and why most countries use the same ones.', search: ['GHS hazard symbols', 'globally harmonized system pictograms'], keys: ['GHS', 'symbol', 'hazard', 'label', 'corrosive', 'flammable', 'toxic'] }
      ]
    },
    cells: {
      ext: [
        { sec: 'Chromosomes', lvl: 1, q: 'How many chromosomes are in most human body cells?', c: ['46', '23', '92', '12'], a: 0, hint: '23 pairs.', fact: 'Sperm and egg cells have 23, half the number. Fertilization brings it back to 46.' },
        { sec: 'Mitosis', lvl: 1, q: 'Which of these needs mitosis?', c: ['Healing a cut on your knee', 'Making sperm cells', 'Making egg cells', 'Mixing DNA from two parents'], a: 0, hint: 'Growth and repair.', fact: 'Your skin replaces its outer layer about every month, all by mitosis.' },
        { sec: 'Mitosis', lvl: 1, q: 'What pulls the sister chromatids apart in mitosis?', c: ['Spindle fibers', 'The cell wall', 'Ribosomes', 'The vacuole'], a: 0, hint: 'Thin threads from each end of the cell.', fact: 'Some cancer drugs work by stopping the spindle, so the cells can’t finish dividing.' },
        { sec: 'Meiosis', lvl: 2, q: 'One cell goes through meiosis. How many cells does it make?', c: ['4', '2', '1', '8'], a: 0, hint: 'Meiosis divides twice.', fact: 'In females, only one of the four becomes an egg. The others are tiny "polar bodies".' },
        { sec: 'Cell cycle', lvl: 2, q: 'Cancer starts when…', c: ['cells divide by mitosis out of control', 'cells stop dividing forever', 'skin cells do meiosis', 'cells lose their nucleus'], a: 0, hint: 'Too much of a good thing.', fact: 'A lump of cells that keeps dividing is called a tumor.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Which animal can regrow a whole lost leg?', c: ['An axolotl', 'A cat', 'A pigeon', 'A dog'], a: 0, hint: 'A smiling salamander from Mexico.', fact: 'Axolotls regrow legs, tails and even parts of the heart, all by mitosis.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Each time most body cells divide, the caps on the ends of chromosomes (telomeres)…', c: ['get a little shorter', 'get longer', 'turn into new genes', 'swap with another chromosome'], a: 0, hint: 'Like a shoelace tip wearing down.', fact: 'When telomeres get too short, the cell usually stops dividing. It is one reason we age.' },
        { sec: 'Chromosomes', lvl: 3, q: 'Down syndrome is caused by…', c: ['an extra copy of chromosome 21', 'a missing X chromosome', 'a virus', 'too little mitosis'], a: 0, hint: 'Count the copies of one chromosome.', fact: 'It happens when chromosomes don’t separate properly during meiosis.' }
      ],
      research: [
        { id: 'heal', title: 'Mitosis heals you', ask: 'Find out how mitosis helps your body heal a cut or a broken bone.', search: ['how does mitosis heal a wound', 'bone healing cell division'], keys: ['mitosis', 'cell', 'divide', 'repair', 'heal', 'skin', 'bone'] },
        { id: 'cancer', title: 'Cancer and the cell cycle', ext: true, ask: 'Find out what goes wrong in the cell cycle when cancer starts, and one way doctors treat it.', search: ['cancer cell cycle for students', 'how chemotherapy stops cell division'], keys: ['cancer', 'divide', 'mitosis', 'tumor', 'cell cycle', 'treatment'] }
      ]
    },
    genetics: {
      ext: [
        { sec: 'Mendel', lvl: 1, q: 'Gregor Mendel did his famous experiments on…', c: ['pea plants', 'fruit flies', 'mice', 'people'], a: 0, hint: 'You are in his garden.', fact: 'He grew and counted tens of thousands of pea plants in a monastery garden in the 1850s and 1860s.' },
        { sec: 'Alleles', lvl: 2, q: 'Two tall pea plants have a short baby plant. What were both parents?', c: ['Heterozygous (Tt)', 'Homozygous tall (TT)', 'Homozygous short (tt)', 'This can never happen'], a: 0, hint: 'Each parent hid a short allele.', fact: 'A recessive allele can hide for many generations, then show up again.' },
        { sec: 'Probability', lvl: 2, q: 'Tt × Tt. What share of the babies do you expect to be short (tt)?', c: ['1 in 4', '1 in 2', '3 in 4', 'None'], a: 0, hint: 'Draw the Punnett square.', fact: 'Mendel’s real counts came close to 3 tall : 1 short, but never exactly. Bigger samples get closer.' },
        { sec: 'Sex chromosomes', lvl: 2, q: 'Which pair of sex chromosomes does a typical male have?', c: ['XY', 'XX', 'YY', 'X only'], a: 0, hint: 'One of each.', fact: 'The sperm decides: an X sperm gives XX, a Y sperm gives XY.' },
        { sec: 'Beyond the lesson', lvl: 1, q: 'A change in the DNA code of a gene is called a…', c: ['mutation', 'clone', 'gamete', 'Punnett square'], a: 0, hint: 'X-Men are named after it.', fact: 'Most mutations do nothing. A few are harmful and a few are helpful. They are where new alleles come from.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Human height is controlled by many genes at once. This is called…', c: ['polygenic inheritance', 'codominance', 'cloning', 'mitosis'], a: 0, hint: 'Poly = many.', fact: 'That is why people aren’t just "tall" or "short" like Mendel’s peas: heights spread out smoothly.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'A red-haired cow and a white-haired cow have a calf with red AND white hairs. This is…', c: ['codominance', 'a recessive allele', 'a mutation', 'polygenic inheritance'], a: 0, hint: 'Both alleles show at the same time.', fact: 'Farmers call these cattle "roan". Human AB blood is codominance too.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Red-green color blindness is more common in males because the gene is on…', c: ['the X chromosome', 'the Y chromosome', 'chromosome 1', 'the cell membrane'], a: 0, hint: 'Males have only one of these.', fact: 'A male needs one recessive allele to be color blind. A female needs two.' }
      ],
      research: [
        { id: 'mendel', title: 'Mendel’s peas', ask: 'Find out what Gregor Mendel did with pea plants and what he discovered about how traits pass from parents to offspring.', search: ['Gregor Mendel pea plant experiments', 'Mendel dominant recessive for kids'], keys: ['Mendel', 'pea', 'trait', 'dominant', 'recessive', 'allele', 'generation'] },
        { id: 'condition', title: 'A genetic condition', ext: true, ask: 'Pick one genetic condition (sickle cell, cystic fibrosis or color blindness). Find out how it is inherited.', search: ['how is sickle cell inherited', 'cystic fibrosis inheritance recessive'], keys: ['gene', 'allele', 'recessive', 'dominant', 'inherit', 'chromosome', 'parent'] }
      ]
    },
    forensics: {
      ext: [
        { sec: 'DNA', lvl: 1, q: 'Where is most of a cell’s DNA?', c: ['In the nucleus', 'In the cell membrane', 'In the cell wall', 'In the vacuole'], a: 0, hint: 'The control center.', fact: 'Stretched out, the DNA in one human cell would be about 2 meters long.' },
        { sec: 'Evidence', lvl: 1, q: 'Which of these could give a forensic scientist DNA?', c: ['A hair with its root still on', 'A shoe print in mud', 'A photo of the room', 'A drawing of a fingerprint'], a: 0, hint: 'It has to contain cells.', fact: 'Saliva on a cup, skin under fingernails and blood spots all carry cells with DNA.' },
        { sec: 'Gel electrophoresis', lvl: 2, q: 'In gel electrophoresis, small DNA pieces move…', c: ['further than big pieces', 'less far than big pieces', 'not at all', 'exactly as far as big pieces'], a: 0, hint: 'Small things slip through the gel faster.', fact: 'The gel works like a jungle: small animals run through quickly, big ones get stuck.' },
        { sec: 'Gel electrophoresis', lvl: 2, q: 'DNA moves toward the positive end of the gel because DNA is…', c: ['negatively charged', 'positively charged', 'magnetic', 'heavier than water'], a: 0, hint: 'Opposites attract.', fact: 'The phosphate groups in DNA’s backbone carry the negative charge.' },
        { sec: 'Inheritance', lvl: 2, q: 'Every band in a child’s DNA fingerprint should match…', c: ['a band from the mother or the father', 'only the mother', 'only the father', 'neither parent'], a: 0, hint: 'Half from each.', fact: 'This is how DNA paternity tests work.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Identical twins come from one fertilized egg. Their DNA fingerprints are…', c: ['almost exactly the same', 'completely different', 'half the same', 'the same as their parents'], a: 0, hint: 'One egg, one set of DNA.', fact: 'Normal DNA tests can’t tell identical twins apart, but their fingertip fingerprints are different.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Who invented DNA fingerprinting in 1984?', c: ['Alec Jeffreys', 'Rosalind Franklin', 'Gregor Mendel', 'Charles Darwin'], a: 0, hint: 'A scientist at the University of Leicester, England.', fact: 'It was first used to solve a crime in England in 1986–87. The first person it helped was an innocent suspect.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Labs copy a tiny DNA sample millions of times using…', c: ['PCR (polymerase chain reaction)', 'mitosis', 'gel electrophoresis', 'a microscope'], a: 0, hint: 'A chain reaction that copies DNA.', fact: 'Kary Mullis invented PCR in 1983 and won a Nobel Prize for it in 1993.' }
      ],
      research: [
        { id: 'case', title: 'DNA solves a case', ask: 'Find out how DNA evidence helped solve (or reopen) one real case. What sample did they use, and what did it show?', search: ['DNA evidence solved case for students', 'first DNA fingerprinting case 1986'], keys: ['DNA', 'evidence', 'sample', 'crime', 'match', 'forensic', 'profile'] },
        { id: 'pcr', title: 'How PCR works', ext: true, ask: 'Find out what PCR is and why forensic labs need it.', search: ['what is PCR simple explanation', 'PCR forensic science'], keys: ['PCR', 'DNA', 'copy', 'sample', 'polymerase', 'amplify'] }
      ]
    },
    digestion: {
      ext: [
        { sec: 'Enzymes', lvl: 1, q: 'Which enzyme in your saliva starts breaking down starch?', c: ['Amylase', 'Protease', 'Lipase', 'Insulin'], a: 0, hint: 'Starch is also called amylum.', fact: 'Chew plain bread for a minute and it starts to taste sweet: amylase is making sugar.' },
        { sec: 'Digestion', lvl: 2, q: 'Bile from the liver helps digest fat by…', c: ['breaking big fat drops into tiny droplets', 'turning fat into protein', 'killing bacteria', 'making the stomach acid'], a: 0, hint: 'Like dish soap on greasy plates.', fact: 'This is called emulsifying. Tiny droplets give lipase much more surface to work on.' },
        { sec: 'Absorption', lvl: 2, q: 'Villi help the small intestine absorb food because they…', c: ['give it a huge surface area', 'make it shorter', 'push food back up', 'make enzymes in the mouth'], a: 0, hint: 'Lots of tiny fingers.', fact: 'Spread flat, the inside of your small intestine would cover a big part of a tennis court, by some estimates.' },
        { sec: 'Respiration', lvl: 2, q: 'Muscles that run short of oxygen make…', c: ['lactic acid (lactate)', 'ethanol', 'glucose', 'chlorophyll'], a: 0, hint: 'Anaerobic respiration in animals.', fact: 'After hard exercise you keep breathing fast to pay back the "oxygen debt".' },
        { sec: 'Photosynthesis', lvl: 1, q: 'Which part of a plant cell does photosynthesis?', c: ['Chloroplast', 'Mitochondrion', 'Nucleus', 'Cell wall'], a: 0, hint: 'It is green.', fact: 'One leaf cell can hold dozens of chloroplasts.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'The bacteria that live in your large intestine are called your gut…', c: ['microbiome', 'enzyme', 'villus', 'plasma'], a: 0, hint: 'Micro = tiny, biome = community.', fact: 'You carry roughly as many bacteria cells as human cells. Many help make vitamins.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Yeast doing anaerobic respiration makes…', c: ['ethanol and carbon dioxide', 'lactic acid only', 'oxygen', 'starch'], a: 0, hint: 'Think bread and bubbles.', fact: 'The carbon dioxide bubbles are what make bread dough rise.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Mitochondria have their own small loop of DNA. Scientists think they were once…', c: ['free-living bacteria', 'viruses', 'plant cells', 'tiny nuclei'], a: 0, hint: 'Bacteria also have loops of DNA.', fact: 'This idea is called endosymbiosis. Lynn Margulis argued for it in the 1960s.' }
      ],
      research: [
        { id: 'meal', title: 'Where does my lunch go?', ask: 'Pick one food you eat often. Find out where it is digested and which enzymes break it down.', search: ['digestion of starch protein fat enzymes', 'digestive system for students'], keys: ['enzyme', 'digest', 'stomach', 'intestine', 'absorb', 'amylase', 'protease', 'lipase'] },
        { id: 'microbiome', title: 'Your gut microbiome', ext: true, ask: 'Find out what lives in the gut microbiome and one way it helps you stay healthy.', search: ['gut microbiome for students', 'good bacteria large intestine'], keys: ['bacteria', 'microbiome', 'gut', 'intestine', 'health', 'vitamin'] }
      ]
    },
    periodic: {
      ext: [
        { sec: 'Atomic number', lvl: 1, q: 'An element’s atomic number tells you its number of…', c: ['protons', 'neutrons', 'shells', 'isotopes'], a: 0, hint: 'It never changes for one element.', fact: 'Change the number of protons and you get a different element.' },
        { sec: 'Groups', lvl: 1, q: 'The noble gases are in which group?', c: ['Group 18 (group 0)', 'Group 1', 'Group 2', 'Group 17'], a: 0, hint: 'The column on the far right.', fact: 'Neon signs glow red-orange. Other "neon" colors use other gases.' },
        { sec: 'Alkali metals', lvl: 2, q: 'Why are lithium, sodium and potassium kept in oil?', c: ['They react with water and oxygen in the air', 'Oil makes them shiny', 'They melt in air', 'They are poisonous to touch'], a: 0, hint: 'Oil keeps air and water out.', fact: 'Potassium reacts so fast with water that the hydrogen it makes catches fire with a lilac flame.' },
        { sec: 'Halogens', lvl: 2, q: 'Going down group 17 (the halogens), reactivity…', c: ['decreases', 'increases', 'stays the same', 'drops to zero'], a: 0, hint: 'The opposite of group 1.', fact: 'Fluorine, at the top, is the most reactive element of all.' },
        { sec: 'History', lvl: 2, q: 'Mendeleev left gaps in his table because…', c: ['he predicted elements nobody had found yet', 'he ran out of paper', 'those elements were too dangerous', 'he forgot them'], a: 0, hint: 'A bold prediction.', fact: 'Gallium was found in 1875 with almost exactly the properties he predicted.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Which metal is a liquid at room temperature?', c: ['Mercury', 'Sodium', 'Iron', 'Aluminum'], a: 0, hint: 'Old thermometers.', fact: 'Bromine is the only liquid non-metal. Gallium melts in your hand.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Helium was first discovered…', c: ['in the Sun’s light, before it was found on Earth', 'in a gold mine', 'inside a balloon', 'in sea water'], a: 0, hint: 'Helios = Sun in Greek.', fact: 'Astronomers saw a new yellow line in sunlight during an eclipse in 1868.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Element 118, the heaviest known, is called…', c: ['oganesson', 'uranium', 'einsteinium', 'tennessine'], a: 0, hint: 'Named after a living scientist.', fact: 'Only a handful of oganesson atoms have ever been made, and each lasted far less than a second.' }
      ],
      research: [
        { id: 'element', title: 'One element’s story', ask: 'Pick one element. Find where it sits on the periodic table, one use, and how its group explains how it reacts.', search: ['element uses and properties', 'periodic table groups reactivity'], keys: ['group', 'period', 'electron', 'atomic number', 'react', 'metal', 'shell'] },
        { id: 'newelem', title: 'Making new elements', ext: true, ask: 'Find out how scientists make super-heavy elements like oganesson, and why they don’t last.', search: ['how are new elements made', 'superheavy elements particle accelerator'], keys: ['element', 'nucleus', 'proton', 'accelerator', 'atomic number', 'unstable'] }
      ]
    },
    reactivity: {
      ext: [
        { sec: 'Corrosion', lvl: 1, q: 'Iron needs oxygen and what else to rust?', c: ['Water', 'Salt only', 'Sunlight', 'Carbon dioxide only'], a: 0, hint: 'Rust loves rainy harbors.', fact: 'Salt water makes rusting faster, which is bad news for ships.' },
        { sec: 'Reactivity series', lvl: 2, q: 'Which metal is the most reactive?', c: ['Potassium', 'Iron', 'Copper', 'Gold'], a: 0, hint: 'Group 1, far down.', fact: 'Gold is so unreactive that gold jewelry from ancient Egypt still shines.' },
        { sec: 'Period trends', lvl: 2, q: 'Across period 3 from sodium to aluminum, the metals get…', c: ['less reactive', 'more reactive', 'radioactive', 'liquid'], a: 0, hint: 'More protons pull harder on the outer electrons.', fact: 'Sodium fizzes on water, magnesium reacts slowly, aluminum hardly at all.' },
        { sec: 'Protection', lvl: 2, q: 'Galvanizing protects iron with a coat of…', c: ['zinc', 'gold', 'plastic', 'copper'], a: 0, hint: 'More reactive than iron.', fact: 'Even if the zinc gets scratched, it still protects the iron underneath.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Ships bolt blocks of zinc or magnesium to their steel hulls because…', c: ['the more reactive metal corrodes instead of the steel', 'it makes the ship faster', 'fish avoid it', 'it keeps the hull warm'], a: 0, hint: 'It sacrifices itself.', fact: 'This is sacrificial protection. Divers replace the blocks when they wear away.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Aluminum is quite reactive, but soda cans don’t corrode much. Why?', c: ['A thin oxide layer seals the surface', 'Soda stops corrosion', 'Aluminum is unreactive', 'The paint is magnetic'], a: 0, hint: 'You met the oxide layer on Rust Harbour.', fact: 'The oxide layer is only a few billionths of a meter thick but heals itself if scratched.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'The Statue of Liberty is green because…', c: ['its copper skin reacted with air and water', 'it was painted green', 'algae grows on it', 'it is made of jade'], a: 0, hint: 'Copper changes color over time.', fact: 'The green layer, called patina, protects the copper underneath.' },
        { sec: 'Beyond the lesson', lvl: 1, q: 'Gold stays shiny for thousands of years because it is…', c: ['very unreactive', 'very reactive', 'magnetic', 'radioactive'], a: 0, hint: 'Bottom of the reactivity series.', fact: 'Gold coins found in shipwrecks often look almost new.' }
      ],
      research: [
        { id: 'rust', title: 'Stopping rust', ask: 'Find out two ways people stop iron and steel from rusting, and how each one works.', search: ['ways to prevent rusting', 'galvanizing how it works'], keys: ['rust', 'iron', 'oxygen', 'water', 'paint', 'galvaniz', 'zinc', 'coat'] },
        { id: 'sacrifice', title: 'Sacrificial protection', ext: true, ask: 'Find out how ships or pipelines use a more reactive metal to protect steel.', search: ['sacrificial anode ship', 'sacrificial protection chemistry'], keys: ['reactive', 'zinc', 'magnesium', 'corro', 'steel', 'sacrific', 'anode'] }
      ]
    },
    classification: {
      ext: [
        { sec: 'Binomial names', lvl: 1, q: 'What is the scientific name for humans?', c: ['Homo sapiens', 'Homo erectus', 'Canis lupus', 'Felis catus'], a: 0, hint: 'Sapiens = wise.', fact: 'The first word (genus) gets a capital letter; the second word doesn’t. Both go in italics.' },
        { sec: 'Levels', lvl: 1, q: 'Which of these is the biggest group?', c: ['Kingdom', 'Genus', 'Species', 'Family'], a: 0, hint: 'King at the top.', fact: 'Students remember the order with: King Philip Came Over For Good Soup.' },
        { sec: 'Keys', lvl: 1, q: 'At each step of a dichotomous key, how many choices do you get?', c: ['Two', 'Three', 'Four', 'As many as you like'], a: 0, hint: 'Di = two.', fact: 'Good keys ask about things you can see, like "has wings?", not "is fast?".' },
        { sec: 'Linnaeus', lvl: 2, q: 'Who started the two-part naming system for living things?', c: ['Carl Linnaeus', 'Charles Darwin', 'Isaac Newton', 'Gregor Mendel'], a: 0, hint: 'A Swedish botanist in the 1700s.', fact: 'He named thousands of plants and animals, and gave humans the name Homo sapiens.' },
        { sec: 'Species', lvl: 2, q: 'A horse and a donkey make a mule, which can’t have babies. So horses and donkeys are…', c: ['different species', 'the same species', 'different kingdoms', 'the same genus and species'], a: 0, hint: 'Same species = fertile babies.', fact: 'Horses and donkeys are in the same genus, Equus.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Many scientists add a level above kingdom, called…', c: ['domain', 'phylum', 'super-species', 'empire'], a: 0, hint: 'Bacteria, Archaea and Eukarya.', fact: 'Archaea look like bacteria but are chemically very different. Some live in boiling hot springs.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'DNA showed that the closest living relatives of whales are…', c: ['hippos', 'sharks', 'seals', 'fish'], a: 0, hint: 'A big animal that spends its day in rivers.', fact: 'Shape can trick you. DNA tells scientists how closely related living things really are.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'About how many new species do scientists describe each year?', c: ['Over 10,000', 'About 10', 'About 100', 'None: all species are known'], a: 0, hint: 'Most are insects.', fact: 'Scientists think most species on Earth still have no name.' }
      ],
      research: [
        { id: 'newspecies', title: 'A brand-new species', ask: 'Find one species named in the last 10 years. Write its binomial name, its kingdom, and how scientists knew it was new.', search: ['new species discovered this year', 'top 10 new species'], keys: ['species', 'genus', 'kingdom', 'discover', 'name', 'new'] },
        { id: 'dnatree', title: 'DNA and the tree of life', ext: true, ask: 'Find out how DNA changed the way scientists classify one group of living things.', search: ['DNA changed classification whales hippos', 'molecular classification for students'], keys: ['DNA', 'classif', 'related', 'species', 'evolution', 'ancestor'] }
      ]
    },
    bonding: {
      ext: [
        { sec: 'Ionic', lvl: 1, q: 'Table salt is…', c: ['sodium chloride, an ionic compound', 'a covalent molecule', 'a pure metal', 'an alloy'], a: 0, hint: 'A metal plus a non-metal.', fact: 'Salt crystals are cubes because of the way the ions stack in the lattice.' },
        { sec: 'Covalent', lvl: 2, q: 'In water, oxygen and hydrogen share electrons. This is a…', c: ['covalent bond', 'ionic bond', 'metallic bond', 'magnetic bond'], a: 0, hint: 'Two non-metals sharing.', fact: 'Water molecules also stick to each other weakly, which is why water forms drops.' },
        { sec: 'Metallic', lvl: 2, q: 'Metals conduct electricity because…', c: ['their delocalized electrons can move', 'they are shiny', 'they are heavy', 'their ions are stuck in place'], a: 0, hint: 'A sea of electrons.', fact: 'Silver conducts best of all, but copper is cheaper, so wires use copper.' },
        { sec: 'Ionic', lvl: 2, q: 'Ionic compounds conduct electricity when they are…', c: ['melted or dissolved in water', 'solid', 'cold', 'powdered'], a: 0, hint: 'The ions need to be free to move.', fact: 'That is why wet hands and electricity are dangerous: sweat is salty water.' },
        { sec: 'Alloys', lvl: 2, q: 'Steel is harder than pure iron because…', c: ['different-sized atoms stop the layers from sliding', 'it has no electrons', 'it is ionic', 'it is painted'], a: 0, hint: 'Bumps in the layers.', fact: 'Steel is mostly iron with a little carbon. Stainless steel adds chromium.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Gold for jewelry is usually mixed with copper or silver because pure gold is…', c: ['too soft', 'too hard', 'too reactive', 'magnetic'], a: 0, hint: 'You could bend a pure gold ring with your fingers.', fact: '24-carat gold is pure. 18-carat gold is 75% gold.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Diamond and graphite are both pure carbon. Graphite conducts electricity because…', c: ['each carbon has one delocalized electron', 'it has ions', 'it is a metal', 'it is softer'], a: 0, hint: 'Each carbon in graphite bonds to only three others.', fact: 'Pencil "lead" is graphite mixed with clay.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Graphene is…', c: ['a single layer of carbon atoms, one atom thick', 'a type of plastic', 'a gold alloy', 'a gas'], a: 0, hint: 'One sheet peeled off graphite.', fact: 'Two scientists in Manchester first peeled it off with sticky tape in 2004 and won a Nobel Prize in 2010.' }
      ],
      research: [
        { id: 'material', title: 'Bonds in everyday things', ask: 'Pick one material at home (salt, sugar, steel, plastic…). Find out its bonding type and how that explains one of its properties.', search: ['ionic covalent metallic properties examples', 'why does salt have a high melting point'], keys: ['ionic', 'covalent', 'metallic', 'bond', 'electron', 'property', 'melt'] },
        { id: 'graphene', title: 'Graphene', ext: true, ask: 'Find out what graphene is and one thing scientists hope to use it for.', search: ['what is graphene uses', 'graphene for students'], keys: ['graphene', 'carbon', 'layer', 'bond', 'conduct', 'strong'] }
      ]
    },
    forces: {
      ext: [
        { sec: 'Hooke’s law', lvl: 1, q: 'A spring stretches 2 cm with 1 N. How far does it stretch with 3 N (below its elastic limit)?', c: ['6 cm', '3 cm', '2 cm', '5 cm'], a: 0, hint: 'Three times the force.', fact: 'Doubling the force doubles the stretch, until the elastic limit.' },
        { sec: 'Hooke’s law', lvl: 2, q: 'F = k × x. A spring with k = 50 N/m stretches 0.1 m. What is the force?', c: ['5 N', '500 N', '0.5 N', '50 N'], a: 0, hint: '50 × 0.1', fact: 'A stiff spring has a big spring constant k.' },
        { sec: 'Elastic limit', lvl: 2, q: 'Stretched past its elastic limit, a spring…', c: ['doesn’t go back to its original length', 'gets stiffer forever', 'shrinks', 'stays exactly the same'], a: 0, hint: 'Like an old stretched hair tie.', fact: 'Past the limit, the stretch is plastic: the change is permanent.' },
        { sec: 'Structures', lvl: 1, q: 'Bridges and towers use triangles because triangles…', c: ['keep their shape under force', 'are cheaper to paint', 'are lighter than air', 'bend easily'], a: 0, hint: 'Push on a square frame and it folds.', fact: 'The Eiffel Tower is made of thousands of iron triangles.' },
        { sec: 'Equilibrium', lvl: 2, q: 'A lamp hangs still from the ceiling. The tension in its cord is…', c: ['equal to the lamp’s weight', 'zero', 'twice the lamp’s weight', 'less than the lamp’s weight'], a: 0, hint: 'Still = balanced forces.', fact: 'Balanced forces don’t mean no forces: two equal forces pull in opposite directions.' },
        { sec: 'Beyond the lesson', lvl: 2, q: 'Robert Hooke, of Hooke’s law, was also the first to use the word…', c: ['cell', 'atom', 'gravity', 'gene'], a: 0, hint: 'He looked at cork under a microscope.', fact: 'In 1665 he thought the little boxes in cork looked like monks’ rooms, called cells.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'What do the springs in a car’s suspension do?', c: ['Soak up bumps so the car body moves less', 'Make the engine faster', 'Steer the car', 'Keep the tires cold'], a: 0, hint: 'Think of a bumpy road.', fact: 'Dampers (shock absorbers) stop the springs bouncing up and down for too long.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Spider silk is famous because it is…', c: ['very strong for its weight and very stretchy', 'magnetic', 'heavier than steel', 'made of metal'], a: 0, hint: 'It catches fast flying insects without breaking.', fact: 'For its weight, some spider silk is tougher than steel.' }
      ],
      research: [
        { id: 'spring', title: 'Springs around us', ask: 'Find one object that uses a spring. Find out what the spring does and what happens if it is stretched too far.', search: ['uses of springs everyday life', 'elastic limit spring explained'], keys: ['spring', 'force', 'stretch', 'elastic', 'Hooke', 'extension', 'limit'] },
        { id: 'bridge', title: 'How bridges stay up', ext: true, ask: 'Pick one famous bridge. Find out where it has tension and where it has compression.', search: ['bridge tension and compression', 'how suspension bridges work'], keys: ['tension', 'compression', 'force', 'bridge', 'triangle', 'equilibrium', 'cable'] }
      ]
    },
    radiation: {
      ext: [
        { sec: 'Alpha, beta, gamma', lvl: 1, q: 'Which radiation is stopped by a sheet of paper?', c: ['Alpha', 'Beta', 'Gamma', 'None of them'], a: 0, hint: 'The big heavy one.', fact: 'Alpha can’t get through your skin, but it is dangerous if breathed in or swallowed.' },
        { sec: 'Background radiation', lvl: 1, q: 'One natural source of background radiation is…', c: ['radon gas from rocks', 'Wi-Fi routers', 'radio music', 'cold air'], a: 0, hint: 'It seeps out of the ground.', fact: 'In many places radon is the biggest natural source of the radiation people receive.' },
        { sec: 'Half-life', lvl: 2, q: '80 g of an isotope has a half-life of 5 days. How much is left after 10 days?', c: ['20 g', '40 g', '0 g', '10 g'], a: 0, hint: 'Halve it twice.', fact: 'It never quite reaches zero; it just keeps halving.' },
        { sec: 'Uses', lvl: 2, q: 'Hospitals use gamma rays to…', c: ['kill cancer cells and sterilize equipment', 'warm patients up', 'see bones like X-rays only', 'charge phones'], a: 0, hint: 'Gamma damages cells, including germs.', fact: 'Doctors aim beams from many angles so the tumor gets a big dose and healthy tissue gets less.' },
        { sec: 'Space', lvl: 2, q: 'About how long does sunlight take to reach Earth?', c: ['About 8 minutes', 'About 1 second', 'About 1 day', 'About 1 year'], a: 0, hint: 'The Sun is about 150 million km away.', fact: 'When you look at the Sun, you see it as it was 8 minutes ago.' },
        { sec: 'Red-shift', lvl: 2, q: 'Light from far galaxies is red-shifted. This shows the galaxies are…', c: ['moving away from us', 'moving toward us', 'getting hotter', 'made of red stars'], a: 0, hint: 'Wavelengths stretch as things move away.', fact: 'The further away a galaxy is, the faster it moves away. Edwin Hubble showed this in 1929.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'Carbon-14 dating works on things that were…', c: ['once alive, up to about 50,000 years old', 'rocks millions of years old', 'never alive', 'made last week'], a: 0, hint: 'Living things take in carbon.', fact: 'Carbon-14 has a half-life of about 5,730 years. After about 50,000 years too little is left to measure.' },
        { sec: 'Beyond the lesson', lvl: 3, q: 'The cosmic microwave background is…', c: ['leftover radiation from the early universe', 'heat from microwave ovens', 'light from the Moon', 'radio from aliens'], a: 0, hint: 'The Big Bang’s afterglow.', fact: 'Two radio astronomers found it by accident in 1965 while hunting for noise in their antenna.' }
      ],
      research: [
        { id: 'medicine', title: 'Radiation in medicine', ask: 'Find out how one type of radiation is used in a hospital, and how staff keep themselves safe.', search: ['radiation uses in medicine', 'radiotherapy how it works'], keys: ['radiation', 'gamma', 'X-ray', 'cancer', 'dose', 'shield', 'isotope'] },
        { id: 'bigbang', title: 'Evidence for the Big Bang', ext: true, ask: 'Find one piece of evidence for the Big Bang other than red-shift, and explain it.', search: ['evidence for the big bang', 'cosmic microwave background explained'], keys: ['Big Bang', 'microwave', 'universe', 'expand', 'evidence', 'galax'] }
      ]
    }
  }
};
