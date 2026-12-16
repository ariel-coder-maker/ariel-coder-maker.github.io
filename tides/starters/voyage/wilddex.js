/* Wild monsters (RPG v3, Dillon 16 Dec 2026). They jump out at you in tall grass, desert sand, the sea (while a
   water crewmate carries you) and caves. Each one asks ONLY its own questions, and many go beyond the lessons on
   purpose, so students keep learning new things. After a right answer the battle shows the `fact`.

   One entry per monster:
     name, elem (type, see ELEM in world.js), hab ('grass' | 'sand' | 'water' | 'cave'), move (its attack's name),
     intro: [lines it says before the first fight], legend: true = a rare ⚠ challenge monster (stronger; running
     away needs a right answer to a challenge question), qs: [{ lvl, q, c, a, hint, fact }]
       lvl 1 = fine for MYP 1-2, 2 = MYP 3-4, 3 = MYP 5 or a stretch. A battle picks questions near the grade.
   The art for each `look` is in art.js (WILDLINGS). An island can add its own: island.wildMons = [{ id, ...same }].
   Every question is unique to its monster. tools/check_course.js style rule: no question text twice. */
window.VOYAGE_WILD = {
  /* ---------- tall grass ---------- */
  sproutle: { name: 'Sproutle', elem: 'leaf', hab: 'grass', move: 'Seed Pelt',
    intro: ['Sproutle pops out of the grass, leaves twitching.', 'It wants to know if you understand how plants eat.'],
    qs: [
      { lvl: 1, q: 'Plants make their own food. What is this process called?', c: ['Photosynthesis', 'Respiration', 'Digestion', 'Evaporation'], a: 0, hint: 'Photo = light. Synthesis = making.', fact: 'Plants give off oxygen as a waste product. Tiny algae in the ocean make roughly half of the oxygen we breathe.' },
      { lvl: 1, q: 'Which gas do plants take in from the air to make food?', c: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'], a: 0, hint: 'It is the gas you breathe out.', fact: 'Plants take carbon dioxide in through tiny holes in their leaves called stomata.' },
      { lvl: 2, q: 'Which part of a plant cell does photosynthesis?', c: ['Chloroplast', 'Nucleus', 'Cell wall', 'Vacuole'], a: 0, hint: 'It is green and full of chlorophyll.', fact: 'Chloroplasts have their own DNA. Scientists think they were once free-living bacteria.' },
      { lvl: 2, q: 'Why do most leaves look green?', c: ['Chlorophyll reflects green light', 'Chlorophyll absorbs green light', 'Leaves are full of green water', 'Green light is the hottest'], a: 0, hint: 'We see the colour that bounces OFF a thing.', fact: 'In autumn chlorophyll breaks down, so the yellow and orange pigments underneath show through.' },
      { lvl: 3, q: 'Which is the balanced word equation for photosynthesis?', c: ['carbon dioxide + water → glucose + oxygen', 'glucose + oxygen → carbon dioxide + water', 'water + oxygen → glucose + carbon dioxide', 'glucose → oxygen + water'], a: 0, hint: 'It is respiration run backwards.', fact: 'The oxygen plants give off comes from splitting water molecules, not from the carbon dioxide.' }
    ] },
  buzzwing: { name: 'Buzzwing', elem: 'critter', hab: 'grass', move: 'Pollen Sting',
    intro: ['Bzzz! Buzzwing zips round your head.', 'Flowers need me more than they need you. Prove me wrong!'],
    qs: [
      { lvl: 1, q: 'How many legs does an insect have?', c: ['Six', 'Eight', 'Four', 'Ten'], a: 0, hint: 'Spiders have eight. Insects have fewer.', fact: 'Insects have three body parts: head, thorax and abdomen. All six legs grow from the thorax.' },
      { lvl: 1, q: 'Bees carry pollen from flower to flower. What is this called?', c: ['Pollination', 'Germination', 'Photosynthesis', 'Migration'], a: 0, hint: 'Pollen → ?', fact: 'About one in every three bites of food you eat depends on pollinating animals.' },
      { lvl: 2, q: 'Why do many flowers have bright petals and a sweet smell?', c: ['To attract pollinating animals', 'To scare away birds', 'To make more chlorophyll', 'To keep the flower warm'], a: 0, hint: 'Think of an advertisement.', fact: 'Bees can see ultraviolet light. Many flowers have UV patterns that point bees to the nectar.' },
      { lvl: 2, q: 'A caterpillar turns into a butterfly. What is this change called?', c: ['Metamorphosis', 'Mitosis', 'Evolution', 'Hibernation'], a: 0, hint: 'Meta = change, morph = shape.', fact: 'Inside the chrysalis most of the caterpillar’s body breaks down into a soup of cells and is rebuilt.' },
      { lvl: 3, q: 'Honeybees in a hive are almost all sisters. Why do worker bees help the queen instead of breeding?', c: ['They share many genes, so helping her passes on their genes', 'They cannot find food', 'The queen controls their minds', 'Bees have no DNA'], a: 0, hint: 'Think about shared genes.', fact: 'This idea is called kin selection. It also helps explain why ants and termites live in giant colonies.' }
    ] },
  zaptoad: { name: 'Zaptoad', elem: 'spark', hab: 'grass', move: 'Croak Shock',
    intro: ['A yellow toad sparks in the wet grass. Zzzt!', 'Zaptoad stores static in its cheeks. Touch it and you’ll know.'],
    qs: [
      { lvl: 1, q: 'Which of these lets electricity flow through it easily?', c: ['A copper wire', 'A plastic ruler', 'A rubber glove', 'A wooden spoon'], a: 0, hint: 'Metals are conductors.', fact: 'Rubber and plastic are insulators, which is why electric wires are covered in them.' },
      { lvl: 1, q: 'A toad starts life as a tadpole in water. What kind of animal is a toad?', c: ['Amphibian', 'Reptile', 'Mammal', 'Fish'], a: 0, hint: 'Amphi = both: water and land.', fact: 'Many amphibians can breathe through their skin, so they need to keep it damp.' },
      { lvl: 2, q: 'What does a complete circuit need for a bulb to light up?', c: ['A closed loop from one end of the battery back to the other', 'One wire only', 'A gap in the wire', 'A plastic switch left open'], a: 0, hint: 'Current needs a full path.', fact: 'Some electric eels can make pulses of over 600 volts.' },
      { lvl: 2, q: 'You rub a balloon on your hair and it sticks to the wall. Why?', c: ['It picked up an electric charge', 'It got hotter', 'It became magnetic', 'The air pushed it'], a: 0, hint: 'Static electricity.', fact: 'Rubbing moves electrons from your hair to the balloon, so the balloon becomes negatively charged.' },
      { lvl: 3, q: 'Current 2 A flows through a 6 Ω resistor. What is the voltage across it?', c: ['12 V', '3 V', '8 V', '0.33 V'], a: 0, hint: 'V = I × R.', fact: 'This is Ohm’s law, published by Georg Ohm in 1827.' }
    ] },
  mindmoth: { name: 'Mindmoth', elem: 'mind', hab: 'grass', move: 'Dazzle Dust',
    intro: ['A purple moth drifts out of the grass. Its wings shimmer and your thoughts go fuzzy.', 'Mindmoth wants to test your brain. About your brain.'],
    qs: [
      { lvl: 1, q: 'Which organ controls your whole body?', c: ['The brain', 'The heart', 'The stomach', 'The lungs'], a: 0, hint: 'It is inside your skull.', fact: 'Your brain uses about a fifth of your body’s energy, even though it is only about 2% of your mass.' },
      { lvl: 1, q: 'Moths fly towards bright lights at night. Which sense are they using?', c: ['Sight', 'Smell', 'Hearing', 'Taste'], a: 0, hint: 'Light.', fact: 'A 2024 study found that moths tilt their backs towards the brightest light, so near a lamp they end up circling it.' },
      { lvl: 2, q: 'Messages travel round your body along special cells. What are they called?', c: ['Neurons (nerve cells)', 'Red blood cells', 'Muscle cells', 'Skin cells'], a: 0, hint: 'They make up your nerves.', fact: 'The fastest nerve signals travel at about 120 metres per second.' },
      { lvl: 2, q: 'You touch a hot pan and pull your hand away before you even feel pain. What is this?', c: ['A reflex action', 'A conscious decision', 'Photosynthesis', 'A habit'], a: 0, hint: 'It skips the thinking part of the brain.', fact: 'Reflexes pass through the spinal cord, which is why they are so fast.' },
      { lvl: 3, q: 'The gap between two neurons is called a synapse. How does the signal cross it?', c: ['Chemicals called neurotransmitters carry it', 'Electricity jumps straight across', 'Blood carries it', 'It doesn’t cross'], a: 0, hint: 'Chemical messengers.', fact: 'Many medicines, and caffeine too, work by changing what happens at synapses.' }
    ] },
  sporecap: { name: 'Sporecap', elem: 'toxic', hab: 'grass', move: 'Spore Puff',
    intro: ['A mushroom wobbles out of the grass and puffs a cloud of spores at you.', 'Don’t eat me. Don’t step on me. Answer me!'],
    qs: [
      { lvl: 1, q: 'Is a mushroom a plant?', c: ['No, it is a fungus', 'Yes, it is a plant', 'No, it is an animal', 'No, it is a bacterium'], a: 0, hint: 'Fungi are their own kingdom.', fact: 'Fungi are more closely related to animals than to plants.' },
      { lvl: 1, q: 'Fungi break down dead leaves and logs. What are they?', c: ['Decomposers', 'Producers', 'Predators', 'Pollinators'], a: 0, hint: 'De-compose = break apart.', fact: 'Without decomposers, forests would be buried under dead leaves and nutrients would never return to the soil.' },
      { lvl: 2, q: 'How do mushrooms spread to new places?', c: ['They release spores', 'They grow seeds in flowers', 'They walk', 'They lay eggs'], a: 0, hint: 'Look at Sporecap’s name.', fact: 'One mushroom can release billions of spores in a single day.' },
      { lvl: 2, q: 'Which useful thing do we get from a fungus?', c: ['Penicillin, an antibiotic', 'Insulin from cows', 'Rubber from trees', 'Salt from the sea'], a: 0, hint: 'Alexander Fleming, 1928.', fact: 'Fleming noticed mould killing bacteria on a dish he had left out. That accident saved millions of lives.' },
      { lvl: 3, q: 'Yeast is a fungus. In bread dough it respires without oxygen. What does it make that makes bread rise?', c: ['Carbon dioxide gas', 'Oxygen gas', 'Nitrogen gas', 'Steam only'], a: 0, hint: 'Anaerobic respiration in yeast gives ethanol and a gas.', fact: 'The ethanol that yeast makes in bread dough evaporates in the oven.' }
    ] },

  /* ---------- desert sand ---------- */
  dunemole: { name: 'Dunemole', elem: 'stone', hab: 'sand', move: 'Burrow Bash',
    intro: ['The sand bulges… and Dunemole pops up, blinking.', 'I dig all day. Do you know what the ground is made of?'],
    qs: [
      { lvl: 1, q: 'Wind and water slowly wear rocks away. What is this called?', c: ['Erosion', 'Evaporation', 'Melting', 'Condensation'], a: 0, hint: 'It wears things down over time.', fact: 'The Grand Canyon was carved by the Colorado River over millions of years.' },
      { lvl: 1, q: 'Sand is mostly made of tiny bits of…', c: ['Rock', 'Wood', 'Plastic', 'Salt crystals only'], a: 0, hint: 'Rocks break into smaller and smaller pieces.', fact: 'Most sand is quartz. Some beaches are made of crushed shells or coral instead.' },
      { lvl: 2, q: 'Which kind of rock forms from layers of sand and mud pressed together?', c: ['Sedimentary', 'Igneous', 'Metamorphic', 'Volcanic glass'], a: 0, hint: 'Sediment = bits that settle.', fact: 'Sandstone is a sedimentary rock. You can sometimes see the old layers of sand in it.' },
      { lvl: 2, q: 'Moles have tiny eyes but big claws. What is that an example of?', c: ['An adaptation to living underground', 'A disease', 'Bad luck', 'Mitosis'], a: 0, hint: 'A feature that helps it survive where it lives.', fact: 'Star-nosed moles find food with 22 fleshy tentacles on their nose.' },
      { lvl: 3, q: 'A desert can be cold. What actually makes a place a desert?', c: ['Very little rain or snow each year', 'Lots of sand', 'High temperatures all year', 'No animals'], a: 0, hint: 'It is about water, not heat.', fact: 'Antarctica is the largest desert on Earth.' }
    ] },
  scorchid: { name: 'Scorchid', elem: 'flame', hab: 'sand', move: 'Heat Haze',
    intro: ['A little fire lizard basks on a hot rock. It flicks its tongue at you.', 'Scorchid loves the sun. It needs it.'],
    qs: [
      { lvl: 1, q: 'Lizards lie in the sun in the morning. Why?', c: ['To warm their bodies up', 'To sleep', 'To hide from rain', 'To grow scales'], a: 0, hint: 'They can’t make enough heat themselves.', fact: 'Animals that rely on outside heat are called ectotherms. You are an endotherm.' },
      { lvl: 1, q: 'Which group do lizards, snakes and crocodiles belong to?', c: ['Reptiles', 'Amphibians', 'Mammals', 'Insects'], a: 0, hint: 'Dry, scaly skin.', fact: 'Birds are the closest living relatives of crocodiles.' },
      { lvl: 2, q: 'Heat moves from the hot sand into Scorchid’s belly by touch. What is this called?', c: ['Conduction', 'Radiation', 'Convection', 'Insulation'], a: 0, hint: 'Touching = conducting.', fact: 'Sunlight reaches the sand by radiation: it crosses empty space with no particles at all.' },
      { lvl: 2, q: 'What three things does a fire need?', c: ['Fuel, oxygen and heat', 'Water, fuel and air', 'Carbon dioxide, heat and fuel', 'Sand, oxygen and heat'], a: 0, hint: 'The fire triangle.', fact: 'Fire blankets work by cutting off the oxygen side of the triangle.' },
      { lvl: 3, q: 'Burning methane: CH₄ + 2O₂ → CO₂ + 2H₂O. What kind of reaction is this?', c: ['Combustion, which is exothermic', 'Combustion, which is endothermic', 'Neutralisation', 'Decomposition'], a: 0, hint: 'It gives out heat and light.', fact: 'Methane is the main gas in the natural gas many homes cook with.' }
    ] },
  cactoon: { name: 'Cactoon', elem: 'leaf', hab: 'sand', move: 'Needle Spray',
    intro: ['A cactus with a flower on its head blocks the path. Prickly!', 'Cactoon hasn’t had a drink in months. It’s fine. Really.'],
    qs: [
      { lvl: 1, q: 'Why do cacti have spines instead of big flat leaves?', c: ['To lose less water and keep animals off', 'To catch insects', 'To look scary', 'To make more seeds'], a: 0, hint: 'Big leaves lose water.', fact: 'A cactus spine is a leaf that changed shape over many generations.' },
      { lvl: 1, q: 'Where does a cactus store water?', c: ['In its thick stem', 'In its spines', 'In its flowers', 'It doesn’t store water'], a: 0, hint: 'Squeeze the fat green part.', fact: 'A big saguaro cactus can soak up hundreds of litres of water after one storm.' },
      { lvl: 2, q: 'Plants lose water vapour through their leaves. What is this called?', c: ['Transpiration', 'Respiration', 'Condensation', 'Photosynthesis'], a: 0, hint: 'Trans = across. The water goes out.', fact: 'Many cacti open their stomata only at night, when it is cooler, to lose less water.' },
      { lvl: 2, q: 'Desert animals are often active at night. Why?', c: ['It is cooler, so they lose less water', 'They can’t see in daylight', 'Food only grows at night', 'They are scared of the moon'], a: 0, hint: 'Think about heat and water.', fact: 'Being active at night is called being nocturnal.' },
      { lvl: 3, q: 'Water moves into a cactus root cell from damp soil. Which process is this?', c: ['Osmosis', 'Diffusion of oxygen', 'Active transport of glucose', 'Evaporation'], a: 0, hint: 'Water moves across a partially permeable membrane.', fact: 'Osmosis moves water from a dilute solution to a more concentrated one.' }
    ] },
  sandwhirl: { name: 'Sandwhirl', elem: 'gust', hab: 'sand', move: 'Dust Devil',
    intro: ['A tiny whirlwind of sand spins towards you, giggling.', 'Sandwhirl was born when hot air rose off the dunes.'],
    qs: [
      { lvl: 1, q: 'What is wind?', c: ['Moving air', 'Water vapour', 'Sunlight', 'Sound'], a: 0, hint: 'You can’t see it, but you feel it move.', fact: 'Wind blows from areas of high pressure to areas of low pressure.' },
      { lvl: 1, q: 'Which way does hot air move?', c: ['Upwards', 'Downwards', 'It doesn’t move', 'Sideways only'], a: 0, hint: 'Hot air balloons.', fact: 'Hot air rises because it is less dense than the cooler air around it.' },
      { lvl: 2, q: 'Warm air rises, cools and sinks again in a loop. What is this called?', c: ['A convection current', 'Conduction', 'Radiation', 'Erosion'], a: 0, hint: 'The same thing happens in a pan of soup.', fact: 'Convection currents in the mantle slowly move Earth’s tectonic plates.' },
      { lvl: 2, q: 'Why does air get thinner as you climb a mountain?', c: ['There is less air above pushing it down', 'Mountains suck in air', 'Plants use it all up', 'It gets hotter'], a: 0, hint: 'Air pressure comes from the weight of air above you.', fact: 'At the top of Everest each breath holds about a third of the oxygen it would at sea level.' },
      { lvl: 3, q: 'Earth spins, so winds curve instead of blowing straight. What is this called?', c: ['The Coriolis effect', 'The greenhouse effect', 'The Doppler effect', 'The placebo effect'], a: 0, hint: 'Named after a French scientist.', fact: 'This is why hurricanes spin one way in the north and the other way in the south.' }
    ] },
  quartzback: { name: 'Quartzback', elem: 'metal', hab: 'sand', move: 'Crystal Ram',
    intro: ['A rock creature with pink crystals on its back crunches across the sand.', 'Quartzback is very proud of its crystals. Ask nicely.'],
    qs: [
      { lvl: 1, q: 'Gold, iron and copper are all…', c: ['Metals', 'Gases', 'Liquids', 'Plants'], a: 0, hint: 'Shiny, and they conduct electricity.', fact: 'Mercury is the only metal that is a liquid at room temperature.' },
      { lvl: 1, q: 'Which is the hardest natural mineral?', c: ['Diamond', 'Gold', 'Chalk', 'Salt'], a: 0, hint: 'It can scratch glass.', fact: 'Diamond is pure carbon, the same element as the graphite in your pencil.' },
      { lvl: 2, q: 'Why do metals feel cold when you touch them?', c: ['They conduct heat away from your hand quickly', 'They are always colder than the room', 'They contain ice', 'They reflect heat'], a: 0, hint: 'Good conductors.', fact: 'A metal bench and a wooden bench in the same park are the same temperature.' },
      { lvl: 2, q: 'Salt water evaporates slowly and leaves cubes behind. What are they?', c: ['Crystals', 'Fossils', 'Gases', 'Cells'], a: 0, hint: 'Particles in a neat repeating pattern.', fact: 'Slow cooling or slow evaporation makes bigger crystals.' },
      { lvl: 3, q: 'Why can metals be hammered into shape without shattering?', c: ['Layers of metal ions can slide over each other', 'Metals have no particles', 'Metal atoms are soft', 'They are full of air'], a: 0, hint: 'Think of the sea of electrons and layers of ions.', fact: 'This property is called malleability. Gold can be beaten into sheets thinner than a hair.' }
    ] },

  /* ---------- the sea (only while a water crewmate carries you) ---------- */
  bubblefin: { name: 'Bubblefin', elem: 'tide', hab: 'water', move: 'Bubble Burst',
    intro: ['A round blue fish bursts out of the waves and blows bubbles in your face.', 'Bubblefin can breathe underwater. Can you explain how?'],
    qs: [
      { lvl: 1, q: 'Which body part do fish use to breathe?', c: ['Gills', 'Lungs', 'Fins', 'Scales'], a: 0, hint: 'Slits on the side of the head.', fact: 'Gills take dissolved oxygen out of the water as it flows over them.' },
      { lvl: 1, q: 'Is a dolphin a fish?', c: ['No, it is a mammal', 'Yes, it is a fish', 'No, it is a reptile', 'No, it is an amphibian'], a: 0, hint: 'It breathes air and feeds its babies milk.', fact: 'Dolphins sleep with half their brain at a time so they remember to breathe.' },
      { lvl: 2, q: 'Why can very warm water put fish in danger?', c: ['Warm water holds less dissolved oxygen', 'Warm water has no salt', 'Fish melt', 'Warm water is too thick'], a: 0, hint: 'Gases dissolve better in cold water.', fact: 'Heatwaves can cause fish to die because the water runs short of oxygen.' },
      { lvl: 2, q: 'Many fish have a swim bladder. What does it do?', c: ['It helps them float at the right depth', 'It digests food', 'It stores eggs', 'It makes them glow'], a: 0, hint: 'A bag of gas.', fact: 'Sharks have no swim bladder. They have an oily liver instead and many must keep swimming.' },
      { lvl: 3, q: 'Ocean water absorbs carbon dioxide from the air. What does this do to the sea?', c: ['It makes the water more acidic', 'It makes the water more alkaline', 'It makes the water fresher', 'Nothing at all'], a: 0, hint: 'CO₂ + water makes a weak acid.', fact: 'This is called ocean acidification. It makes it harder for corals and shellfish to build their shells.' }
    ] },
  glimmerjelly: { name: 'Glimmerjelly', elem: 'spark', hab: 'water', move: 'Glow Zap',
    intro: ['The water starts to glow. Glimmerjelly rises up, flickering like a light bulb.', 'Glow if you know!'],
    qs: [
      { lvl: 1, q: 'Some sea animals make their own light. What is this called?', c: ['Bioluminescence', 'Photosynthesis', 'Reflection', 'Evaporation'], a: 0, hint: 'Bio = life, lumen = light.', fact: 'Most deep-sea animals can make some kind of light.' },
      { lvl: 1, q: 'Jellyfish have no…', c: ['Bones or brain', 'Body', 'Mouth', 'Cells'], a: 0, hint: 'They are soft all the way through.', fact: 'Jellyfish are about 95% water.' },
      { lvl: 2, q: 'Why is it dark deep in the ocean?', c: ['Water absorbs sunlight, so little light gets deep down', 'Fish block the light', 'The sea floor is black', 'Salt eats light'], a: 0, hint: 'Light gets absorbed as it travels through water.', fact: 'Below about 1000 metres no sunlight reaches at all.' },
      { lvl: 2, q: 'Red light is absorbed first in water. What colour does a red fish look deep down?', c: ['Black or grey', 'Bright red', 'Blue', 'Green'], a: 0, hint: 'No red light reaches it to reflect.', fact: 'Many deep-sea animals are red for exactly this reason: it works as invisibility.' },
      { lvl: 3, q: 'A glowing jellyfish gene, GFP, won a Nobel Prize. What do scientists use it for?', c: ['To tag proteins so they glow and can be tracked in cells', 'To make electricity', 'To cure all diseases', 'To make fish grow bigger'], a: 0, hint: 'Green fluorescent protein.', fact: 'The 2008 Nobel Prize in Chemistry went to the scientists who found and developed GFP.' }
    ] },
  frostkelp: { name: 'Frostkelp', elem: 'frost', hab: 'water', move: 'Ice Frond',
    intro: ['Icy seaweed rises out of the cold water, crackling.', 'Frostkelp lives where the sea nearly freezes. Brr.'],
    qs: [
      { lvl: 1, q: 'At what temperature does pure water freeze?', c: ['0 °C', '100 °C', '10 °C', '-50 °C'], a: 0, hint: 'The bottom of the Celsius scale.', fact: 'Sea water freezes at about -2 °C because of the salt in it.' },
      { lvl: 1, q: 'Why does ice float on water?', c: ['Ice is less dense than liquid water', 'Ice is heavier than water', 'Ice is full of air holes only', 'Ice is magnetic'], a: 0, hint: 'Floating = less dense.', fact: 'Water is unusual: most substances are denser as solids than as liquids.' },
      { lvl: 2, q: 'Kelp is a kind of algae. Like plants, what does it make using light?', c: ['Its own food by photosynthesis', 'Electricity', 'Ice', 'Salt'], a: 0, hint: 'Producers make food.', fact: 'Giant kelp can grow up to about half a metre in a single day.' },
      { lvl: 2, q: 'Ice changes straight into water vapour without melting first. What is this called?', c: ['Sublimation', 'Condensation', 'Freezing', 'Evaporation'], a: 0, hint: 'Solid → gas directly.', fact: 'Dry ice (solid carbon dioxide) sublimes at -78.5 °C, which makes the spooky fog on stage.' },
      { lvl: 3, q: 'Sea ice floats, so the water under it stays liquid. Why does that matter for life?', c: ['Fish and algae survive the winter in the liquid water below', 'It makes the sea saltier', 'It stops all sunlight forever', 'It doesn’t matter'], a: 0, hint: 'If lakes froze from the bottom up…', fact: 'Ice also insulates the water below it, slowing down further freezing.' }
    ] },
  murkquid: { name: 'Murkquid', elem: 'shade', hab: 'water', move: 'Ink Cloud',
    intro: ['A purple squid squirts ink everywhere. You can’t see a thing.', 'Murkquid hides. Murkquid tricks. Murkquid quizzes.'],
    qs: [
      { lvl: 1, q: 'Why do squid squirt ink?', c: ['To hide and escape from predators', 'To write messages', 'To catch the sun', 'To clean the water'], a: 0, hint: 'A smoke screen.', fact: 'Squid ink was once used by people as writing ink, and it is still used in some cooking.' },
      { lvl: 1, q: 'How many arms does an octopus have?', c: ['Eight', 'Six', 'Ten', 'Twelve'], a: 0, hint: 'Octo = ?', fact: 'Squid have eight arms plus two longer feeding tentacles.' },
      { lvl: 2, q: 'Octopuses can change colour to match the rocks. What is this?', c: ['Camouflage', 'Metamorphosis', 'Bioluminescence', 'Hibernation'], a: 0, hint: 'Blending in.', fact: 'They change colour using thousands of tiny pigment sacs in their skin called chromatophores.' },
      { lvl: 2, q: 'An octopus has three hearts. What do hearts do?', c: ['Pump blood round the body', 'Digest food', 'Store memories', 'Make ink'], a: 0, hint: 'A pump.', fact: 'Octopus blood is blue because it carries oxygen with copper, not iron.' },
      { lvl: 3, q: 'Squid swim by squirting water backwards out of a tube. Which law explains why they move forwards?', c: ['Newton’s third law: every action has an equal and opposite reaction', 'Newton’s first law only', 'Ohm’s law', 'The law of conservation of mass'], a: 0, hint: 'Push water back, get pushed forwards.', fact: 'Rockets move the same way: they push gas out backwards.' }
    ] },
  shellbrute: { name: 'Shellbrute', elem: 'stone', hab: 'water', move: 'Shell Slam',
    intro: ['A crab the size of a dinner table clacks out of the shallows.', 'Shellbrute’s shell is the hardest thing on this beach. Or so it says.'],
    qs: [
      { lvl: 1, q: 'A crab’s hard outside skeleton is called…', c: ['An exoskeleton', 'A backbone', 'A fin', 'A gill'], a: 0, hint: 'Exo = outside.', fact: 'Crabs must shed their whole exoskeleton to grow. This is called moulting.' },
      { lvl: 1, q: 'Crabs, spiders and insects all have jointed legs. Do they have a backbone?', c: ['No, they are invertebrates', 'Yes, they are vertebrates', 'Only crabs do', 'Only spiders do'], a: 0, hint: 'In = without.', fact: 'About 97% of all animal species are invertebrates.' },
      { lvl: 2, q: 'Seashells are mostly made of which compound?', c: ['Calcium carbonate', 'Sodium chloride', 'Iron oxide', 'Glucose'], a: 0, hint: 'The same compound as chalk and limestone.', fact: 'Limestone cliffs are often made from the shells of tiny sea creatures that lived millions of years ago.' },
      { lvl: 2, q: 'You drop a shell into vinegar and it fizzes. Why?', c: ['The acid reacts with the carbonate and gives off carbon dioxide', 'The shell is melting', 'The vinegar is boiling', 'Air was trapped in the shell'], a: 0, hint: 'Acid + carbonate → ?', fact: 'acid + carbonate → salt + water + carbon dioxide. That is also how indigestion tablets work.' },
      { lvl: 3, q: 'Hermit crabs move into bigger shells as they grow. Some line up by size and swap all at once. What kind of behaviour is this?', c: ['A learned social behaviour that helps them all survive', 'A disease', 'Photosynthesis', 'Random chance only'], a: 0, hint: 'They cooperate.', fact: 'Scientists call these shell swaps “vacancy chains”.' }
    ] },

  /* ---------- caves and mines ---------- */
  crystite: { name: 'Crystite', elem: 'frost', hab: 'cave', move: 'Shard Storm',
    intro: ['Crystals on the cave wall twitch… and walk. Crystite!', 'It grew here, one particle at a time, for a thousand years.'],
    qs: [
      { lvl: 1, q: 'Long pointy rocks hang from cave ceilings. What are they?', c: ['Stalactites', 'Stalagmites', 'Crystals of ice', 'Tree roots'], a: 0, hint: 'They hold on Tight to the ceiling.', fact: 'Stalactites grow very slowly: often only about a centimetre in a hundred years.' },
      { lvl: 1, q: 'Which state of matter keeps its shape?', c: ['Solid', 'Liquid', 'Gas', 'None of them'], a: 0, hint: 'Like a crystal.', fact: 'In a solid the particles vibrate but stay in fixed places.' },
      { lvl: 2, q: 'Caves often form in limestone. What carves them out?', c: ['Slightly acidic rainwater dissolving the rock', 'Lava', 'Wind only', 'Animals digging'], a: 0, hint: 'Rain + CO₂ = a weak acid.', fact: 'The biggest known cave passage, Son Doong in Vietnam, has its own jungle and clouds inside.' },
      { lvl: 2, q: 'Why do some caves have giant crystals but a quick-cooled lava has tiny ones?', c: ['Slow cooling or slow growth gives bigger crystals', 'Fast cooling gives bigger crystals', 'Crystal size is random', 'Caves are magic'], a: 0, hint: 'More time to grow.', fact: 'The Cave of the Crystals in Mexico has gypsum crystals over 11 metres long.' },
      { lvl: 3, q: 'Particles in a crystal are arranged in a repeating pattern. What is this called?', c: ['A lattice', 'A solution', 'An alloy', 'A mixture'], a: 0, hint: 'Like a 3D grid.', fact: 'X-rays scatter off regular patterns of atoms. Rosalind Franklin’s X-ray photos helped reveal the shape of DNA.' }
    ] },
  magnetick: { name: 'Magnetick', elem: 'metal', hab: 'cave', move: 'Pull Field',
    intro: ['Something tugs at your backpack zip. Magnetick floats out of the dark, humming.', 'Iron, nickel, cobalt… and YOU are next.'],
    qs: [
      { lvl: 1, q: 'Which of these does a magnet pick up?', c: ['An iron nail', 'A plastic cup', 'A wooden block', 'A copper coin'], a: 0, hint: 'Only some metals are magnetic.', fact: 'Only iron, nickel and cobalt (and some of their alloys) are strongly magnetic.' },
      { lvl: 1, q: 'What happens when you push two north poles together?', c: ['They push apart', 'They stick together', 'Nothing', 'They turn into south poles'], a: 0, hint: 'Like poles…', fact: 'Like poles repel and opposite poles attract.' },
      { lvl: 2, q: 'Why does a compass needle point north?', c: ['Earth itself is a giant magnet', 'The Sun pulls it', 'Wind pushes it', 'It is heavier at one end'], a: 0, hint: 'Earth has a magnetic field.', fact: 'Earth’s magnetic field comes from molten iron moving in the outer core.' },
      { lvl: 2, q: 'Wrap a wire round an iron nail and pass a current. What do you make?', c: ['An electromagnet', 'A battery', 'A thermometer', 'A compass'], a: 0, hint: 'Electricity + magnet.', fact: 'Scrapyard cranes use giant electromagnets that drop the metal when the current is switched off.' },
      { lvl: 3, q: 'Moving a magnet in and out of a coil of wire makes a current. What is this called?', c: ['Electromagnetic induction', 'Static electricity', 'Conduction', 'Ionisation'], a: 0, hint: 'Michael Faraday, 1831.', fact: 'Almost all the electricity from power stations is made by induction in generators.' }
    ] },
  lavaling: { name: 'Lavaling', elem: 'flame', hab: 'cave', move: 'Magma Spit',
    intro: ['The cave gets hot. A glowing rock with a flame for hair rolls towards you.', 'Lavaling was born in a volcano. It misses home.'],
    qs: [
      { lvl: 1, q: 'What is lava?', c: ['Melted rock', 'Very hot water', 'Burning wood', 'Red sand'], a: 0, hint: 'Rock, but liquid.', fact: 'Under the ground melted rock is called magma. Once it comes out, it is called lava.' },
      { lvl: 1, q: 'Rock that forms when lava cools down is called…', c: ['Igneous rock', 'Sedimentary rock', 'Metamorphic rock', 'Fossil rock'], a: 0, hint: 'Ignis = fire.', fact: 'Granite and basalt are both igneous rocks.' },
      { lvl: 2, q: 'Why do volcanoes often form where tectonic plates meet?', c: ['Magma can rise up through the gaps and weak spots', 'Plates are made of lava', 'The Sun heats those places', 'Earthquakes make lava'], a: 0, hint: 'Plate boundaries.', fact: 'The Ring of Fire around the Pacific has about three quarters of Earth’s active volcanoes.' },
      { lvl: 2, q: 'Pumice is a rock that can float on water. Why?', c: ['It is full of gas bubbles, so it is less dense than water', 'It is made of wood', 'It is magnetic', 'It is hollow plastic'], a: 0, hint: 'Density again.', fact: 'After some eruptions, rafts of floating pumice drift across oceans for months.' },
      { lvl: 3, q: 'Heat from inside the Earth can turn turbines to make electricity. What is this energy called?', c: ['Geothermal energy', 'Solar energy', 'Tidal energy', 'Nuclear fusion'], a: 0, hint: 'Geo = Earth, thermal = heat.', fact: 'Iceland gets about a quarter of its electricity from geothermal power.' }
    ] },
  shadeling: { name: 'Shadeling', elem: 'shade', hab: 'cave', move: 'Dark Grasp',
    intro: ['Your torch flickers. Two purple eyes blink in the dark.', 'Shadeling lives where light can’t reach. Or can it?'],
    qs: [
      { lvl: 1, q: 'What is a shadow?', c: ['A place where light is blocked', 'A kind of light', 'A reflection', 'Dark air'], a: 0, hint: 'Something gets in the way of the light.', fact: 'Shadows form because light travels in straight lines.' },
      { lvl: 1, q: 'Bats hunt in dark caves. How do they find insects?', c: ['They make sounds and listen for echoes', 'They see in the dark like cats', 'They smell them only', 'They guess'], a: 0, hint: 'Echolocation.', fact: 'Some bats can detect a wire as thin as a human hair using echoes.' },
      { lvl: 2, q: 'Your shadow is longest in the early morning. Why?', c: ['The Sun is low in the sky', 'You are taller in the morning', 'The Sun is closest to Earth', 'Light is slower in the morning'], a: 0, hint: 'Think about the angle of the light.', fact: 'At noon near the equator your shadow can almost vanish under your feet.' },
      { lvl: 2, q: 'Cave fish are often blind and pale. Why might eyes disappear over many generations?', c: ['In total darkness eyes give no advantage, so fish without them are not at a disadvantage', 'The fish wore them out', 'Darkness melts eyes', 'They chose to lose them'], a: 0, hint: 'Natural selection.', fact: 'The Mexican blind cave fish has relatives in rivers that still have working eyes.' },
      { lvl: 3, q: 'Astronomers think most matter in the universe gives off no light at all. What is it called?', c: ['Dark matter', 'Black holes only', 'Shadow gas', 'Antimatter'], a: 0, hint: 'We only see its pull.', fact: 'We know dark matter is there because galaxies spin too fast to hold together without its gravity.' }
    ] },
  fossilisk: { name: 'Fossilisk', elem: 'stone', hab: 'cave', move: 'Bone Rattle',
    intro: ['Something rattles in the rock wall. A creature made of old bones steps out.', 'Fossilisk is 150 million years old. Show some respect.'],
    qs: [
      { lvl: 1, q: 'What is a fossil?', c: ['The remains or traces of a living thing from long ago, kept in rock', 'A new kind of rock', 'A type of crystal', 'A living dinosaur'], a: 0, hint: 'Ancient life in stone.', fact: 'Footprints, eggs and even fossilised poo (coprolites) count as fossils.' },
      { lvl: 1, q: 'Fossils are usually found in which kind of rock?', c: ['Sedimentary rock', 'Igneous rock', 'Lava', 'Diamond'], a: 0, hint: 'Layers of mud bury the bones.', fact: 'Heat in igneous rock would destroy a body before it could fossilise.' },
      { lvl: 2, q: 'How do fossils help us know that living things change over time?', c: ['Older rock layers hold different life forms from newer ones', 'Fossils are all the same', 'Fossils grow', 'They don’t help'], a: 0, hint: 'Compare deep layers with shallow layers.', fact: 'Archaeopteryx, a fossil with feathers and teeth, links dinosaurs and birds.' },
      { lvl: 2, q: 'Why is the fossil record incomplete?', c: ['Most living things rot away before they can fossilise', 'Scientists threw fossils away', 'Fossils dissolve every year', 'Only animals fossilise'], a: 0, hint: 'Fossilising needs special conditions.', fact: 'Soft creatures like jellyfish almost never become fossils.' },
      { lvl: 3, q: 'Scientists date some rocks by measuring how much of a radioactive isotope is left. What is this called?', c: ['Radiometric dating', 'Carbon counting', 'Rock reading', 'Tree-ring dating'], a: 0, hint: 'It uses half-lives.', fact: 'Carbon-14 has a half-life of about 5730 years, so it only works for things up to about 50 000 years old.' }
    ] },

  /* ---------- ⚠ rare challenge monsters: stronger, rarer, and to run away you must answer a challenge question ---------- */
  oakwarden: { name: 'Oakwarden', elem: 'leaf', hab: 'grass', legend: true, move: 'Root Crush',
    intro: ['The grass goes quiet. A walking tree with antlers of leaves rises up. Oakwarden!', '⚠ This is a challenge monster. It is strong. If you run, you must answer its challenge question first.'],
    qs: [
      { lvl: 2, q: 'Trees take in carbon dioxide and store the carbon in their wood. Why does cutting down forests add to climate change?', c: ['Fewer trees take in CO₂, and burning or rotting wood releases the stored carbon', 'Trees make the Sun hotter', 'Wood is radioactive', 'It doesn’t'], a: 0, hint: 'Carbon goes back into the air.', fact: 'Forests store about as much carbon as there is in the whole atmosphere.' },
      { lvl: 2, q: 'How can you tell the age of a cut tree?', c: ['Count its growth rings', 'Measure its height', 'Count its leaves', 'Weigh it'], a: 0, hint: 'One ring a year.', fact: 'Wide rings mean good growing years. Narrow rings can mean drought.' },
      { lvl: 3, q: 'Fungi in the soil link tree roots together and trade nutrients for sugar. What is this partnership called?', c: ['Mutualism (a symbiosis)', 'Parasitism', 'Predation', 'Competition'], a: 0, hint: 'Both sides gain.', fact: 'Some people call this underground fungal network the “wood wide web”.' },
      { lvl: 3, q: 'Which process returns carbon from living things to the air, day and night?', c: ['Respiration', 'Photosynthesis', 'Fossilisation', 'Condensation'], a: 0, hint: 'Every living cell does it.', fact: 'Plants respire all the time too. They just photosynthesise faster than they respire in daylight.' },
      { lvl: 3, q: 'Water reaches the top of a 100 m tree without a pump. What mainly pulls it up?', c: ['Transpiration from the leaves pulling a column of water up the xylem', 'The roots squeezing', 'Gravity', 'The phloem pushing'], a: 0, hint: 'Water evaporating at the top pulls the rest.', fact: 'The tallest known living tree, a coast redwood called Hyperion, is about 116 m tall.' }
    ] },
  sunscorch: { name: 'Sunscorch', elem: 'flame', hab: 'sand', legend: true, move: 'Solar Flare',
    intro: ['The air shimmers. A blazing creature with a sun for a halo floats over the dunes. Sunscorch!', '⚠ This is a challenge monster. It is strong. If you run, you must answer its challenge question first.'],
    qs: [
      { lvl: 2, q: 'How does the Sun make its energy?', c: ['Nuclear fusion of hydrogen into helium', 'Burning coal', 'Nuclear fission of uranium', 'Chemical reactions with oxygen'], a: 0, hint: 'Small nuclei join together.', fact: 'Every second the Sun turns about 4 million tonnes of matter into energy.' },
      { lvl: 2, q: 'Light from the Sun takes about how long to reach Earth?', c: ['About 8 minutes', 'About 8 seconds', 'About 8 hours', 'It arrives instantly'], a: 0, hint: '150 million km at 300 000 km per second.', fact: 'So you always see the Sun as it was about 8 minutes ago.' },
      { lvl: 3, q: 'Which part of sunlight causes sunburn?', c: ['Ultraviolet (UV) light', 'Infrared light', 'Radio waves', 'Green light'], a: 0, hint: 'Just past violet.', fact: 'UV light can damage DNA in skin cells, which is why sunscreen matters.' },
      { lvl: 3, q: 'Solar panels turn light straight into electricity. Which energy transfer is this?', c: ['Light energy → electrical energy', 'Chemical → light', 'Kinetic → heat', 'Electrical → chemical'], a: 0, hint: 'What goes in, what comes out?', fact: 'Most solar panels are made from silicon, the main element in sand.' },
      { lvl: 3, q: 'The Sun is a star. What will it eventually become, billions of years from now?', c: ['A red giant, then a white dwarf', 'A black hole', 'A planet', 'A comet'], a: 0, hint: 'It isn’t heavy enough for a black hole.', fact: 'Only stars much heavier than the Sun end as black holes.' }
    ] },
  deepmaw: { name: 'Deepmaw', elem: 'tide', hab: 'water', legend: true, move: 'Abyss Bite',
    intro: ['A light bobs in the dark water. Behind it, a mouth full of teeth. Deepmaw!', '⚠ This is a challenge monster. It is strong. If you run, you must answer its challenge question first.'],
    qs: [
      { lvl: 2, q: 'Why do deep-sea submarines need very thick walls?', c: ['Water pressure increases with depth', 'The water is boiling', 'Fish attack them', 'Deep water is magnetic'], a: 0, hint: 'More water above = more weight pushing.', fact: 'At the bottom of the Mariana Trench the pressure is over 1000 times that at the surface.' },
      { lvl: 2, q: 'The anglerfish dangles a glowing lure. Why?', c: ['To attract prey in the dark', 'To see where it is going', 'To keep warm', 'To scare off sharks'], a: 0, hint: 'Like a fishing rod.', fact: 'The anglerfish’s lure glows because of bacteria living inside it.' },
      { lvl: 3, q: 'Near deep-sea vents there is no sunlight, yet bacteria make food. How?', c: ['Chemosynthesis, using chemicals from the vents', 'Photosynthesis', 'They eat sand', 'They don’t; nothing lives there'], a: 0, hint: 'Chemo = chemicals.', fact: 'Whole communities of giant tube worms, crabs and clams live off these bacteria.' },
      { lvl: 3, q: 'Pressure = force ÷ area. A diver’s mask has an area of 0.02 m² and the water pushes with 4000 N. What is the pressure?', c: ['200 000 Pa', '80 Pa', '4000 Pa', '0.000005 Pa'], a: 0, hint: '4000 ÷ 0.02.', fact: 'Air pressure at sea level is about 100 000 Pa, so this mask feels about two atmospheres.' },
      { lvl: 3, q: 'Most of the ocean floor has never been mapped in detail. Roughly how much of Earth’s surface is ocean?', c: ['About 70%', 'About 30%', 'About 50%', 'About 95%'], a: 0, hint: 'Most of the planet is blue.', fact: 'We have better maps of the surface of Mars than of much of our own sea floor.' }
    ] },
  gravitar: { name: 'Gravitar', elem: 'mind', hab: 'cave', legend: true, move: 'Gravity Well',
    intro: ['Pebbles start floating. A purple orb with a golden ring hovers in the cave. Gravitar!', '⚠ This is a challenge monster. It is strong. If you run, you must answer its challenge question first.'],
    qs: [
      { lvl: 2, q: 'What is the difference between mass and weight?', c: ['Mass is how much matter; weight is the pull of gravity on it', 'They are the same thing', 'Weight never changes; mass does', 'Mass is measured in newtons'], a: 0, hint: 'kg versus N.', fact: 'On the Moon your mass is the same but your weight is about one sixth.' },
      { lvl: 2, q: 'A 50 kg student stands on Earth (g = 10 N/kg). What is their weight?', c: ['500 N', '50 N', '5 N', '50 kg'], a: 0, hint: 'W = m × g.', fact: 'On Jupiter (g ≈ 25 N/kg) the same student would weigh about 1250 N.' },
      { lvl: 3, q: 'Drop a hammer and a feather on the Moon at the same time. What happens?', c: ['They land together, because there is no air resistance', 'The hammer lands first', 'The feather lands first', 'Neither falls'], a: 0, hint: 'Without air, everything falls at the same rate.', fact: 'Astronaut David Scott did exactly this on the Moon in 1971.' },
      { lvl: 3, q: 'Why do astronauts in the space station float?', c: ['They and the station are falling round Earth together', 'There is no gravity in space', 'The station has anti-gravity', 'They are too light'], a: 0, hint: 'Gravity up there is still about 90% as strong.', fact: 'The space station falls round Earth about every 90 minutes.' },
      { lvl: 3, q: 'Light can’t escape from a black hole. Why?', c: ['Its gravity is so strong that even light can’t get out', 'It is painted black', 'It absorbs sound', 'It is too far away'], a: 0, hint: 'Escape speed faster than light.', fact: 'The first picture of a black hole’s shadow was released in 2019.' }
    ] }
};
