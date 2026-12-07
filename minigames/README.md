# Mini-game framework

**Built so far (2026-12-02):** Wave 1 is playable. Open [`index.html`](index.html) for the games menu.

| Game | Folder | Built with |
|---|---|---|
| Quiz board | `quiz-board/` | Plain web page (projector, teams, steal for half, undo) |
| Memory pairs | `memory-pairs/` | Plain web page (6/8/10 pairs, two-player mode) |
| Sequence it | `sequence-it/` | Plain web page (tap order, right steps lock in) |
| Falling sort | `falling-sort/` | **Phaser 4** (groups or true/false, combos, lives, calm mode) |

Shared pieces: `shared/shell.js` + `shell.css` (bank loading, `?lessons=`, title and results screens,
result codes, projector mode), `banks/MYP1_T1.js` (a full sample bank) and `banks/TEMPLATE.js`.
Not built yet from the Wave 1 plans: the quiz board's final wager round and sequence-it's speed round.

Fourteen classic game styles, one shared way of feeding them questions. The plan
for each game is in [`plans/`](plans/). This page covers what they share and the
order we build them in.

## The big idea: write questions once, play them fourteen ways

Every unit gets **one question bank** (`bank.js`). Every mini-game reads from it
and takes only the kinds of item it can use. A teacher who fills in a bank for a
unit gets all the games for that unit at once, with no extra work.

The bank format is in [`QUESTION_BANK.md`](QUESTION_BANK.md). It has nine kinds
of item:

| Kind | What it is | Easy to write? |
|---|---|---|
| `mcq` | Question, 4 choices, hint, source | Yes, and the platform already writes these |
| `terms` | Word + short definition | Yes: straight from each lesson's `key_vocabulary` |
| `groups` | Named groups and the items in each | Yes |
| `sequences` | Steps of a process, in order | Yes |
| `statements` | A true or false sentence, with why | Yes, and the false ones are real misconceptions |
| `numeric` | A calculation with an answer and a tolerance | Yes |
| `flawed` | A short method with deliberate flaws | Medium |
| `graphs` | A small data set plus four stories | Medium |
| `webs` / `stories` | Food webs, branching scenarios | Harder: one per unit is enough |

## Which games use which items

| # | Game | mcq | terms | groups | sequences | statements | numeric | flawed | graphs | webs/stories |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Escape room (built) | ✓ | ✓ | ✓ |  |  | ✓ |  |  |  |
| 2 | Falling sort |  |  | ✓ |  | ✓ |  |  |  |  |
| 3 | Word guess |  | ✓ |  |  |  |  |  |  |  |
| 4 | Memory pairs |  | ✓ |  |  |  |  |  |  |  |
| 5 | Sequence it |  |  |  | ✓ |  |  |  |  |  |
| 6 | True-or-false shooter |  |  |  |  | ✓ |  |  |  |  |
| 7 | Quiz board | ✓ | ✓ |  |  | ✓ | ✓ |  |  |  |
| 8 | Graph detective |  |  |  |  |  |  |  | ✓ |  |
| 9 | Fix the experiment |  |  |  |  |  |  | ✓ |  |  |
| 10 | Lab builder |  |  |  | ✓ |  |  |  |  | (setups) |
| 11 | Snake grow |  | ✓ | ✓ |  |  |  |  |  |  |
| 12 | Brick breaker | ✓ |  |  |  | ✓ | ✓ |  |  |  |
| 13 | Food-web builder |  |  |  |  |  |  |  |  | ✓ webs |
| 14 | Choose-your-path |  |  |  |  |  |  |  |  | ✓ stories |

A bank with just `mcq`, `terms`, `groups`, `sequences` and `statements` already
runs ten of the fourteen games.

## Build order

Ranked on four things: how easy it is to build, how fun it is, how easy it is
to fill with questions, and how often a teacher would actually use it.

### Wave 1: build first
Simple to build, fun, and they run on the easiest item kinds.

| Order | Game | Why it goes first | Build |
|---|---|---|---|
| 1 | **Quiz board** | Zero learning curve for teachers or students, whole class on a projector, uses `mcq` the platform already writes | ½ day |
| 2 | **Memory pairs** | Runs on `terms` alone, which every lesson already lists. Great for EAL students | ½ day |
| 3 | **Falling sort** | The most "real game" feel of the easy ones, plays on a phone, very replayable homework | 1 day |
| 4 | **Sequence it** | Tiny to build, and processes are in every unit | ½ day |

### Wave 2: build next
A bit more work, but each one fills a gap Wave 1 leaves.

| Order | Game | What it adds | Build |
|---|---|---|---|
| 5 | **Word guess** | A 3-minute daily starter | ½ day |
| 6 | **Fix the experiment** | Criterion B practice. Reuses the escape room's tap tiles | 1 day |
| 7 | **True-or-false shooter** | Misconception busting with an arcade feel | 1–2 days |
| 8 | **Snake grow** | Pure fun with a sorting rule | 1 day |

### Wave 3: bigger builds
Worth it, but each needs its own content or art.

| Order | Game | What makes it bigger | Build |
|---|---|---|---|
| 9 | **Brick breaker** | Physics and power-ups | 2 days |
| 10 | **Graph detective** | Needs a small graph drawer | 2 days |
| 11 | **Choose-your-path** | Writing branching stories takes longest | 2 days + writing |
| 12 | **Food-web builder** | Drag-to-connect interface | 2–3 days |
| 13 | **Lab builder** | Needs a drawing of every piece of apparatus | 1 week |

The escape room (#1 on the idea list) is already built.

## What every mini-game shares

So each new game is mostly its own gameplay, not plumbing again:

- **`bank.js` loading**, plus `?bank=` in the address to switch unit, exactly
  like the escape room's `?content=`
- **A lesson filter**: `?lessons=1-6` plays only those lessons' items, so a game
  can follow the class through the unit
- **A title screen** with the unit name, how to play in three lines, and a Start button
- **Hints** in the same two levels: a nudge, then where to look
- **A results screen** with score, best score (saved in the browser) and a
  **result code** students can hand in, in the same format as the RPG save code
- **Touch and keyboard controls** for everything. Every game must work on a
  phone with thumbs and on a laptop with arrow keys
- **Phone and projector sizes** with text that scales, and nothing wider than
  the screen
- **No network calls** while playing, and no student data leaving the device
- **Reduced motion respected**: a game with movement gets a slower, calmer mode

These live in one shared file, `minigames/shared/shell.js`, written alongside the
first Wave 1 game.

## Folder layout (as games get built)

```
minigames/
  README.md           this file
  QUESTION_BANK.md    the bank format
  plans/              one plan per game (done)
  shared/             shell.js, shell.css: title, results, hints, result codes
  banks/              one bank.js per unit, e.g. MYP1_T1.js
  quiz-board/         index.html + game.js, reads a bank
  memory-pairs/       ...
```
