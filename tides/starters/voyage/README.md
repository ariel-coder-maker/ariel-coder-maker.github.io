# Voyage: the open-world RPG (stage E1)

Island-hopping adventure built on **Phaser 4** and **Grid Engine** (ENGINE_PLAN.md). One island is one learning
experience: a lesson, or a homework. Open `index.html` in a browser. No internet needed once the files are there.

## Links a teacher uses

| Link | What it does |
|---|---|
| `index.html` | The sea chart for the default course (`MYP4_T2`, grade 9 Term 2). Islands unlock in order |
| `index.html?island=L03` | Straight to one island, even if earlier ones aren't cleared. Use this for a lesson |
| `…&code=off` | Skips the teacher-code gates. Use this for homework |
| `index.html?course=MYP1_T1` | Another course file from `courses/` |
| `…&quick=1&unlock=all` | Teacher testing: timers wait 3 seconds, every island open |
| `index.html?course=MYP2_T2&island=L04` | Lesson 4 islands: Shrink Lab for MYP 2 (`MYP2_T2`) and MYP 5 (`MYP5_T2`), Gut Tower (`MYP3_T2`), Key Jungle (`MYP4_T2`). On the site: `/tides/shrink-lab-2/`, `/tides/shrink-lab-5/`, `/tides/gut-tower/`, `/tides/key-jungle/` |
| `index.html?course=MYP5_T2&island=L06` | Glowstone Isle, MYP 5 lessons 6–7: lesson 6 review outside, lesson 7 inside the observatory. On the site: `/tides/glowstone-isle/` |
| `teacher.html` | Paste the class's result codes: stars, typed answers, feedback, CSV. Also makes new gate codes |

## How it plays

- Walk with the arrow keys or W A S D. On a phone or touch laptop, use the pad, or tap where you want to go.
- Space (or tap) talks to the crew and uses stations, stones and doors.
- **Reading:** the briefing crewmate (gold **!** over their head) opens the island's reading. It can't be closed for
  `minSeconds` (2 minutes on Rust Harbour) and the countdown resumes if the page is closed. Until it's read, stones,
  stations and monsters say "I can't read this yet". Reopen it any time with R or from the quest log.
- **Markers:** gold **!** = something to do, ✎ = a logbook stone not done yet, ? = crew you haven't talked to, ♥ = the fizz.
- **Collect:** glowing orbs (mission pieces and elements) by walking over them. Sea glass comes from battles, chests and research tasks; spark potions from the Tide Mart (loose glass and potion orbs on the ground were removed 16 Dec 2026; `island.pickups: true` brings them back).
- **Missions:** `assemble` puts pieces in slots (ordered or not) then asks a follow-up; `forge` builds ionic compounds
  atom by atom (the charges must cancel; everything forged goes in the backpack); `spring` is a Hooke's law puzzle;
  `punnett` fills in a Punnett grid by tapping boxes (`p1`, `p2`, `given` boxes as a worked example, or `gametes: true` to fill
  in just the gametes each parent makes); `key` walks mystery organisms (`creatures`) through a dichotomous key (`key`), one two-way step at a time.
- **Logbook stops** (stones with a book): a real-world task (process journal, a reading, an optional link), and a typed
  answer up to 600 characters that travels in the result code. A question stays open at least a minute.
- **Battles:** turn by turn. Right answers knock bars off the monster; wrong ones hurt Fizz, then hearts. No fights until you have Fizz
  (on islands with a `pal`). Each monster first **talks** (`intro: [lines]`: who it is, what it does, why it's here), then asks only
  **its own** questions: `q` first, then `more: [{ q, c, a, hint }]`. `tier` 1, 2 or 3 sets its HP (2, 3, 4; boss 5) and XP (10 per tier,
  boss 30). XP also levels Fizz up (`SAVE.fxp`, kept across islands; see Stat battles below). Older islands without `more` still
  borrow other monsters' questions, and `story` still works as a one-line intro. `drops` may be one piece id or a list; a gold ◆ shows
  over a monster still holding something you need, and its intro says so. `tools/check_course.js` errors if two monsters ask the same
  question. Every monster beaten goes to the Google Form with how many wrong tries it took. Spark potions (`potions: [[x, y]]`) heal.
- **Finish before moving on:** `door.after: true` keeps a door shut until its room is done (reading, monsters, missions, stops);
  `door.needs: 'Item'` also waits for something made elsewhere; `mission.requires: 'Item'` + `locked: [lines]` holds a mission until then
  (and `after` skips it meanwhile). `room.exitAt: [x, y]` is where you land outside when you leave by that room's exit.
- **Lesson plans:** `island.uses: { 3: 'review', 4: 'learning' }` says how the island fits each lesson. `node tools/export_games.js`
- **Before, during or after:** the export turns `uses` into `when_by_lesson` ('learning' → during the lesson, 'review' → after it, as homework or the next starter) and writes `projects/gamification/GAMES_BY_LESSON.md`, sorted by grade, term and lesson. Lesson titles come from `tools/lesson_titles.json`, a snapshot of the unit plans on Ariel’s PC (newer than the repo copies); refresh it with `node tools/export_games.js --titles <folder with unit_*.html>`.
  writes `school_data/games/games_catalog.json` and `GAMES.md`, which the n8n lesson builder reads (`/data/games/`). Re-run it after any island change.
- **Saving:** progress inside an island saves every few seconds and resumes after a reload; on clearing, the result code is also sent to the Google Form.
- **Radar and music:** edge arrows point to quests (gold) and monsters (red). Music is made on the spot (sea, mine, battle); the sound button cycles music → effects → off.
- **Art and themes:** grass, paths, trees, roofs and house walls come from Kenney's Tiny Town (CC0, `kenney/`); `?skin=off` shows the drawn tiles.
  `island.theme` = `sea` (default), `reef` (underwater), `sky` (floating islands) or `jungle` (dinosaur island) restyles the ground, adds a colour wash,
  and has its own monsters (`kind: 'jelly' | 'cloudling' | 'raptor'`). Two indoor themes: `body` (flesh walls, finger-like folds,
  monsters `food` and `organ`) and `cell` (cytoplasm, membrane, mitochondria, monsters `chromo` and `cellblob`). A room can have its own tint (`wash: [0x9be04a, 0.3]`). Preview any island in any theme with `&theme=reef`.
- **Google Form (optional):** give the course a `form` (see `world.js`, "Google Form") and every stop answer and the
  feedback also land in that form as rows of nickname, grade and island, question, answer. Courses without a `form` use the shared one in
  `courses/_shared.js`. The reading asks for the student's **class nickname** before it can be closed, so every row is credited.
- **Houses:** walk into houses through their door (`rooms` in the course). Rooms can lead to other rooms by stairs (a door with
  `enter: 'otherRoom'`), and to the dungeon (`enter: true`); you arrive next to the door that leads back. The Gut Tower chains
  mouth → stomach → helper organs → small intestine this way. Rust Harbour has Old Saw's workshop and
  Mira's cottage; Forge Island has Tavi's forge, where the forge station is.
- **Monsters:** fog wisps, rust mites, zinc crabs and mine bats. Each drops sea glass; some carry an element you need (`drops`).
- **Fizz:** a friendly spark creature waits on Rust Harbour. Say hi and it follows you to every island.
- **Teacher-code gate:** the dungeon entrance stays locked until the teacher gives the class the code.
- **Dungeon:** an indoor map of three rooms. Lock doors open with something in the backpack. The boss waits in the last room.
- **Boss:** appears when the reading, every mission and stop, and all the fog (outside and in) are done.
- Running out of hearts sends you back to the pier (or to the entrance of the dungeon or house you were in) with full hearts. Nothing is lost: beaten monsters stay beaten, and everything collected and made is kept. Progress autosaves every few seconds and whenever a monster is beaten or a mission done, so a reload carries on too, in the same room.
- **Last chance:** at zero hearts the game asks one question from the island. Right = keep going from that spot with one heart; wrong = back to the checkpoint. Once per life.
- **Accuracy:** every answer click counts, right or wrong, per topic. A topic is the room a question belongs to (each Gut Tower floor), or `topic: '…'` on the question. It rides in the result code; teacher.html shows each student's accuracy and weakest topic, the class's trouble areas worst first, and the most-missed questions. The Google Form gets an ACCURACY row when an island is cleared.
- **Save code:** 💾 Save code (quest log or sea chart) gives a code that holds the whole course save. On another computer, open the sea chart, choose Load a save code and paste it. Nothing is overwritten: stars, items and answers merge.
- Q quest log (with "My result code"), B backpack, M sea chart, R reading, P projector mode. Day and night drift by outdoors.
- `?calm=1`, or the computer's reduced-motion setting, turns off drifting fog, fades and wobbles.

## Files

| File | What it is | Edit it? |
|---|---|---|
| `courses/MYP4_T2.js` | Grade 9 Term 2: Element Atoll (L1–2), Rust Harbour (L3), Forge Island (L6–8), Spring Reef (L9–11). The schema is at the top | **Yes.** Teachers only touch course files |
| `courses/MYP2_T2.js`, `MYP3_T2.js`, `MYP5_T2.js` | Lesson 4 islands: Shrink Lab (MYP 2 and MYP 5 share the map, each with its own words) and Gut Tower | Yes |
| `courses/MYP1_T1.js` | The old one-island MYP 1 sample | Yes |
| `maps/*.js` | Island templates as rows of letters (key in `harbour.js`). `cove.js` = Rust Harbour (mountain, huge tree, dock); `mine.js` = dungeon; `room.js` = inside a house; `market.js` = open village for the Gut Tower head; `cell.js` = inside a cell; `gutroom.js` and `gut.js` = inside the body | Copy one to make a new template |
| `art.js` | Code-drawn tiles, sprites, stations and doors. No image files, no licences | Only to change the look |
| `world.js` | The engine | No |
| `teacher.html` | Reads result codes | No |

Positions are `[column, row]` on the map, counting from 0 at the top left. Put things on walkable tiles.

## What comes next

- A side-on platform level (springs and launchers) for forces and Hooke's law.
- More templates (jungle, volcano, shipwreck), painted art through `art/manifest.js`.

`window.__voyage` exposes the state and Grid Engine for automated tests.

## Stat battles and the attack library (stage 2, Dec 2026)

Once a student has Fizz, battles use real stats (`statsOf`). Pick an attack from the menu (click or tap), then
answer. Right = the attack lands. Wrong = it misses; a wrong answer never costs health on its own. Then the monster
swings back unless Fizz dodges (Evasion %). Faster than the monster = a chance to strike twice. Monsters sit below
your level (tier 1 at 70%, tier 2 at 80%, tier 3 at 90%, boss at your level with 95% stats), and their health is set
so a battle still takes about `foeHp` right answers. Knocked out = lose a heart, Fizz gets back up at half health.
A win gives back 20% health; a spark potion heals 30%.

`ATTACKS` in world.js is the shared attack library: name, kind (power, speed, magic, charge), and properties
(`pow`, `pierce`, `twice`, `solo`, `store`, `drain`, `heal`). Each species lists what it learns and when, in
`learns: [[id, level], ...]`; it starts with one attack and unlocks the rest as it levels. It knows at most 4 at a time (`known`); a new one with all 4 slots full waits in `pending` until the player picks an attack to forget, or skips it. To give a new creature
its moves, add any new attacks to `ATTACKS` first, then list their ids in the species' `learns`.

## Two-lesson islands, ray stands and the ray cannon (Glowstone Isle, Dec 2026)

- **A reading per area:** a room or the dungeon can carry its own `reading` (same shape as the island's). The crewmate
  with `briefing: true` in that area hands it over; until it's read, that area's monsters, missions and stops say
  "talk to them first". Use it when one island covers two lessons: the island reading reviews the first lesson outside,
  the room reading teaches the second one inside. It counts as a task for the boss and reopens with R.
- **`assemble` with `cards`:** `cards: [{ id, label, name }]` puts the pieces in the mission itself (shuffled), so nothing has to be collected first. For ordering puzzles: the half-life tunnel, the longest ruler, the spectrum dial (Glowstone Isle).
- **`raystand` mission:** a Geiger–Müller absorber test (`ray`, `counts` per absorber in counts per minute, background
  included) the student must run with every absorber, then the questions in `qs`, one after another. `makes` the core.
- **`rays` mission:** the ray cannon. `rays` lists each ray's ionising rank (`ion`), range in air (`range`, cm) and what
  stops it (`stoppedBy`); `targets` lists each lock's distance (`cm`) and `shield`. A lock shatters only when it's hit by
  the most ionising ray that can reach it; wrong picks say why and cost a heart. `breaks: 'door id'` blows that door
  open on the map afterwards (look `sealdoor` shows it open once you have the door's `needs` item).

## RPG v3: types, wild monsters, items, the Tide Mart and the design studio (16 Dec 2026)

Dillon asked for these on 16 Dec 2026. They work on every island with no course changes.

- **Lead crewmate.** The crewmate you pick to lead (backpack B → "Lead with …", or "Who fights?" in a battle) follows you round the map and fights first. Fizz until you choose someone else.
- **Types.** 12 types with our own names: Spark, Tide, Flame, Leaf, Stone, Gust, Toxic, Frost, Metal, Mind, Critter, Shade (`ELEM` in world.js). Every species, attack and monster has one. A strong match hits ×1.5 ("Super effective!"), a weak one ×0.6; the attack buttons show ▲ and ▼ against the monster in front of you. Island monsters take their type from `foe.elem`, or else from their look; fog creatures and bosses are Shade. A battle still ends after the monster's own questions are answered, so types change damage, never how many questions a student must answer.
- **Wild monsters** (`wilddex.js`). 20 wild monsters plus 4 rare ⚠ challenge ones, each with 5 questions of its own, written for MYP 1–5 (`lvl` 1–3; a battle picks questions near the course's grade, and stretch ones beyond it). Many go past the lessons on purpose, and each right answer shows a new fact. They appear in tall grass, desert sand, the sea (only while a water crewmate carries you) and mine floors. Outdoor areas with almost no tall grass get two or three patches painted on open grass. Wild answers go to the class sheet with the topic `Wild · name`; they don't count in the island's accuracy or stars.
  - Off switches: `?wild=off` on the link, `island.wild = false`, or `area.wild = false`. Rates per area: `area.wild = { grass: 0.12, sand: 0.035, water: 0.07, cave: 0.04 }`. `area.tallGrass = false` stops the painted patches; `area.cave = true` makes another indoor map's stone floor a cave.
  - An island can add its own: `island.wildMons = [{ id, name, elem, hab, look, move, intro: [...], qs: [{ lvl, q, c, a, hint, fact }] }]`, where `look` is any critter in art.js.
- **Running away.** 🏃 Run in any battle. Ordinary monsters let you go. A ⚠ challenge monster or a boss asks a challenge question first: right = you escape, wrong = it attacks and you can't run again this battle. A Smoke Puff escapes anything.
- **Losing.** Your fighter knocked out = the battle is lost. You drop a random 5–10% of your sea glass, the crewmate gets back up with half its health, and an island monster or boss also costs a heart. The monster stays.
- **Items** (`ITEMS`, saved in the shared profile as `PROF.inv`). Monsters drop them sometimes (wild 30%, island monsters 15%, ⚠ legends always). Use items: Tide Tonic, Smoke Puff, Heart Shell. Held items, one per crewmate, given in the backpack: Kelp Band, Iron Tooth, Swift Fin, Mist Veil, Tide Pearl, Grit Band, Lucky Clover, Study Lens, and a Charm for each type.
- **The Tide Mart** (the shop at every Tide Station): Supplies, Gear, Style and Crew corners, all paid in sea glass.
- **Design studio** (Mart → Style, or backpack): colours and hats for you and every crewmate. Buy a look once, then anyone can wear it. Looks show on the map and in battles (`PROF.ward`, `PROF.look`).
- **Ordered puzzles** (`assemble` with `ordered: true`) now show the pieces you carry in a shuffled order. `area.shuffleFog: true` makes an area's monsters swap places each visit; the Shrink Lab cell uses it so the mitosis cards never turn up in order.

## Round 2: stations everywhere, mixed questions, research tasks (16 Dec 2026)

- **Tide Station everywhere.** The heal hut and Tide Mart now also stand inside the main building and in every room
  that has monsters. In a narrow corridor they sit in one lane, never blocking the way. `area.station: false` hides
  one, `area.station: true` forces one into a quiet room.
- **🔎 Research board** next to the station outdoors (and a 🔎 Research button in the quest log). Each topic has two
  tasks, one on the lesson and one beyond it, in `topicdex.js`. Students leave the game, read one article, then write
  what they understood and an APA 7 reference. `checkSummary` and `checkAPA` in world.js check both at once, by rules
  (no AI), and say what to fix; they can retry as often as they like. First pass: +5 sea glass and 2 Tonics (a Study
  Lens for the beyond-the-lesson task). With sign-in on, every check goes to the class sheet as topic
  "Research · title", with the summary and the source. An island can bring its own `research: [...]` or turn it off
  with `research: false`.
- **Mixed questions in wild battles.** Three questions: the monster's own, one lesson question from the section asked
  least so far on that island (`SAVE.secN`), and one "beyond the lesson" question from `topicdex.js`, picked near the
  course's grade. Each shows a small tag (✦ own, 📘 Lesson · section, 🔭 Beyond the lesson · section). Lesson monsters
  with their own question lists still ask only about their own topic.
