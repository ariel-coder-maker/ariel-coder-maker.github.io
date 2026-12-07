/* LEARNING GAMES — the list behind the "Learning Games" tab.
   To add a game: copy one { ... } block below, fill it in, and put the game's files
   in their own folder next to index.html (like outbreak/). Nothing else needs changing.

   Fields
     id          short name, no spaces (used for the card's link: #games/<id>)
     title       game name
     tagline     one line: what it is
     image       a picture for the card (path inside the game's folder), or '' for none
     subject     e.g. 'Science'
     grades      who it is for, e.g. 'MYP 2–5 (Grades 7–10)'
     players     e.g. 'Teams of 3–6, one laptop per team'
     time        e.g. '40 minutes'
     description 2–4 sentences: what students do and why it helps them learn
     howToPlay   short steps, in order
     goodFor     when to use it, e.g. 'End-of-term review'
     versions    one button row per class: { label, note, play, extra: [{ label, url }] }
*/
window.LEARNING_GAMES = [
  {
    id: 'tides',
    title: 'Tides of Inquiry',
    tagline: 'An island-hopping science adventure. Every island is one lesson.',
    image: 'tides/cover.jpg',
    subject: 'Science',
    grades: 'MYP 1–5 (Grades 6–10) · play-test build',
    players: 'One student per laptop or phone',
    time: 'About 20–25 minutes per island',
    description: 'Students sail between islands, each built from one lesson. They do a short reading they can’t skip, find Fizz, their crewmate, then beat monsters that each explain their own job before asking questions about it (the monsters hold the items students need for the missions). They answer written questions at logbook stones, and every door stays shut until that room is done. Each grade has its own page of islands. Students type their class nickname, and their answers go straight to the teacher’s form; a result code is the backup. No login.',
    howToPlay: [
      'Open your grade’s page and start the island your teacher names. Arrow keys or W A S D to walk, Space to talk; on a phone, use the pad or tap.',
      'Talk to the crewmate who briefs you, then read the logbook page carefully: the monsters ask about it.',
      'Find Fizz (follow the ♥) before you fight. Beat the monsters to win the items you need, do the missions and answer the questions at the stones. Each door opens once its room is done.',
      'When your teacher gives the code, open the dungeon and beat the boss.',
      'Press Q, then “My result code”, and paste it where your teacher asks. Use “Tell us” to give feedback.'
    ],
    goodFor: 'Independent practice in a lesson, or homework (add &code=off to the link to skip the teacher code).',
    versions: [
      { label: 'All grades', note: 'Start here: pick your grade, then your island', play: 'tides/', extra: [{ label: 'Teacher page', url: 'tides/starters/voyage/teacher.html' }] },
      { label: 'MYP 1 · Grade 6', note: 'Lesson 4: Safety Harbour (lab safety and planning the egg-strength test)', play: 'tides/myp1/' },
      { label: 'MYP 2 · Grade 7', note: 'Lessons 3–4: the Shrink Lab (mitosis review, then meiosis and Punnett squares)', play: 'tides/myp2/' },
      { label: 'MYP 3 · Grade 8', note: 'Lessons 1–4: the Gut Tower (digestion review, then respiration)', play: 'tides/myp3/' },
      { label: 'MYP 4 · Grade 9', note: 'Lessons 1–12: Element Atoll, Rust Harbour, Key Jungle, Forge Island, Spring Reef', play: 'tides/myp4/' },
      { label: 'MYP 5 · Grade 10', note: 'Lessons 3–4: the Shrink Lab (meiosis review, then Punnett grids)', play: 'tides/myp5/' }
    ]
  },
  {
    id: 'outbreak',
    title: 'Outbreak Lab Escape',
    tagline: 'A zombie-lab escape room for reviewing the term.',
    image: 'outbreak/assets/MYP5/room-01-biomechanics.jpg',
    subject: 'Science',
    grades: 'MYP 1–5 (Grades 6–10)',
    players: 'Teams of 3–6, one laptop per team',
    time: 'About 40 minutes, plus an 8-minute term review',
    description: 'The lab is sealed and the infection is spreading. Teams search six rooms, answer four questions in each from their own Lesson 1–16 worksheets, and earn the four letters that open each door. Every question is built from what the class actually did this term, so the game is a review that students run themselves, under pressure, as a team.',
    howToPlay: [
      'Make a team of 3–6 and type every player’s name on the start screen.',
      'Click the objects in each room to open a question. Find the answer in your worksheets.',
      'Each correct answer earns a letter. Four letters make the code that opens the door.',
      'Six minutes per room. From 7:00, a player turns into a zombie every minute.',
      'A wrong answer adds 15 seconds. A perfect room earns an antidote.',
      'Escape all six rooms and print your pass: it names who survived.'
    ],
    goodFor: 'End-of-term review (Lesson 17). No AI or web search: the worksheets are the evidence.',
    versions: [
      { label: 'Grade 10 · MYP 5', note: 'Circuits, Forces and the Human Machine', play: 'outbreak/play.html?grade=MYP5', extra: [{ label: 'Term review', url: 'outbreak/recap.html?grade=MYP5' }] },
      { label: 'Grade 9 · MYP 4', note: 'How Do We Know?', play: 'outbreak/play.html?grade=MYP4', extra: [{ label: 'Term review', url: 'outbreak/recap.html?grade=MYP4' }] },
      { label: 'Grade 8 · MYP 3', note: 'Powering the Planet', play: 'outbreak/play.html?grade=MYP3', extra: [{ label: 'Term review', url: 'outbreak/recap.html?grade=MYP3' }] },
      { label: 'Grade 7 · MYP 2', note: 'Mapping Motion and Matter', play: 'outbreak/play.html?grade=MYP2', extra: [{ label: 'Term review', url: 'outbreak/recap.html?grade=MYP2' }] },
      { label: 'Grade 6 · MYP 1', note: 'Purifying Water in Myanmar', play: 'outbreak/play.html?grade=MYP1', extra: [{ label: 'Term review', url: 'outbreak/recap.html?grade=MYP1' }] }
    ]
  },
  {
    id: 'minigames',
    title: 'Mini-game library',
    tagline: 'Five-minute science games for a starter, a plenary or the end of a lesson.',
    image: 'minigames/cover.jpg',
    subject: 'Science',
    grades: 'MYP 1 and MYP 4 so far (Grades 6 and 9)',
    players: 'Whole class on the projector, or one student per device',
    time: '5–15 minutes',
    description: 'Four short games that all read the same question bank for a unit: a quiz board for the projector, memory pairs for key words, a falling sort, and a put-it-in-order game. Pick your unit once, narrow it to the lessons you’ve taught, and any of the games works. No login, nothing to install.',
    howToPlay: [
      'Open the library and pick your class and unit.',
      'Type the lessons you’ve covered, or leave it empty for the whole unit.',
      'Pick a game. Press P for projector mode.',
      'Copy the link from the address bar to send students straight to the same game and lessons.'
    ],
    goodFor: 'Starters, plenaries and quick vocabulary review. For a full lesson’s independent practice, use Tides of Inquiry.',
    versions: [
      { label: 'All units', note: 'Pick your unit, then a game', play: 'minigames/' },
      { label: 'MYP 4 · Grade 9', note: 'Term 2: Bonds, structures and systems', play: 'minigames/?bank=MYP4_T2' },
      { label: 'MYP 1 · Grade 6', note: 'Term 1: Purifying water in Myanmar', play: 'minigames/?bank=MYP1_T1' }
    ]
  }
];
