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
| `teacher.html` | Paste the class's result codes: stars, typed answers, feedback, CSV. Also makes new gate codes |

## How it plays

- Walk with the arrow keys or W A S D. On a phone or touch laptop, use the pad, or tap where you want to go.
- Space (or tap) talks to the crew and uses stations, stones and doors.
- **Reading:** the briefing crewmate opens the island's reading. It can't be closed for 30 seconds the first time.
  Reopen it any time with R or from the quest log. The fog creatures' questions come from it.
- **Collect:** sea glass (coins) and glowing orbs (mission pieces and elements) by walking over them.
- **Missions:** `assemble` puts pieces in slots (ordered or not) then asks a follow-up; `forge` builds ionic compounds
  atom by atom (the charges must cancel; everything forged goes in the backpack); `spring` is a Hooke's law puzzle.
- **Logbook stops** (stones with a book): a real-world task (process journal, a reading, an optional link), a minimum
  time, and a typed answer up to 600 characters that travels in the result code.
- **Teacher-code gate:** the dungeon entrance stays locked until the teacher gives the class the code.
- **Dungeon:** an indoor map of three rooms. Lock doors open with something in the backpack. The boss waits in the last room.
- **Boss:** appears when the reading, every mission and stop, and all the fog (outside and in) are done.
- Running out of hearts sends you back to the start of the island but keeps everything you collected and made.
- Q quest log (with "My result code"), B backpack, M sea chart, R reading, P projector mode. Day and night drift by outdoors.
- `?calm=1`, or the computer's reduced-motion setting, turns off drifting fog, fades and wobbles.

## Files

| File | What it is | Edit it? |
|---|---|---|
| `courses/MYP4_T2.js` | Grade 9 Term 2: Element Atoll (L1–2), Rust Harbour (L3), Forge Island (L6–8), Spring Reef (L9–11). The schema is at the top | **Yes.** Teachers only touch course files |
| `courses/MYP1_T1.js` | The old one-island MYP 1 sample | Yes |
| `maps/*.js` | Island templates as rows of letters (key in `harbour.js`); `mine.js` is the indoor template | Copy one to make a new template |
| `art.js` | Code-drawn tiles, sprites, stations and doors. No image files, no licences | Only to change the look |
| `world.js` | The engine | No |
| `teacher.html` | Reads result codes | No |

Positions are `[column, row]` on the map, counting from 0 at the top left. Put things on walkable tiles.

## What comes next

- A side-on platform level (springs and launchers) for forces and Hooke's law.
- More templates (jungle, volcano, shipwreck), painted art through `art/manifest.js`.

`window.__voyage` exposes the state and Grid Engine for automated tests.
