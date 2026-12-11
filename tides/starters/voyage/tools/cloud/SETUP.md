# Turn on class saves (about 10 minutes, once)

Every student signs in with their **nickname** and their **own 4-digit PIN**. The script works out their class from
the **roster** tab, so nobody types a class code, and a classmate can't open someone else's save without that
student's PIN. From then on their save point (crew, levels, sea glass, cleared islands) follows them to every island
and term, and every answer they pick lands in **their class's own spreadsheet** in your Google account.
Anyone who plays without signing in saves nothing online.

No emails, no surnames: only the nickname the school already uses (the Preferred Name).

## 1. Make the control sheet

1. Go to **sheets.new**, signed in to the Google account you want the data in.
2. Name it **Tides control**.

## 2. Add the script

1. In that sheet: **Extensions → Apps Script**.
2. Delete what's in `Code.gs` and paste in everything from `tools/cloud/Code.gs`. Click **Save**.

## 3. Make the class spreadsheets

1. In the Apps Script editor, pick **makeClassSheets** in the function box at the top and press **Run**.
2. Google asks for permission the first time: **Review permissions** → your account → **Advanced** →
   **Go to project (unsafe)** → **Allow**. (It says "unsafe" only because you wrote the script yourself.)
3. Back in the control sheet, the **classes** tab now lists **MYP 1 to MYP 5**, each with a link to its own
   spreadsheet (Tides · MYP 1, Tides · MYP 2, …), all in your Drive.

## 4. Fill the roster and hand out PINs

1. Open the **roster** tab (the script makes it). Columns: class | nickname | PIN | login card.
2. Paste each student's class (`MYP 1` … `MYP 5`) and nickname into the first two columns. Leave PIN empty.
3. Menu **Tides → Give PINs to new students (roster)**. Every empty PIN gets a unique 4-digit number (unique across
   the whole school) and the login card column fills in. Duplicate nicknames inside one class are flagged; change
   one of them (e.g. "Max K") before handing out cards.
4. Print or copy the login card column and cut it into slips. Don't post PINs anywhere public.

New student mid-year: add a row with class and nickname, run the menu item again. Existing PINs never change.
Forgotten PIN: look it up in the roster. Leaked PIN: clear that cell and run the menu item; they get a new one,
and their progress is kept.

## 5. Publish it as a web app

1. **Deploy → New deployment**, gear next to "Select type" → **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**. **Deploy**.
3. Copy the **Web app URL** (it ends in `/exec`) and send it to Claude. It goes into `courses/_shared.js`, and the
   sign-in screen appears on every island from then on.

## What's in each class spreadsheet

- **students**: one row per student per course, plus a `_profile` row for their character. Columns: last played,
  islands cleared with stars, accuracy %, right, wrong, renown, sea glass, crew and levels. The last columns hold the
  save itself; leave them alone.
- **answers**: one row for every answer picked: time, nickname, course, island, topic, the question, the answer they
  picked and whether it was right. Written logbook answers and island results are here too (correct? is blank).
  Filter or pivot it for analysis: which questions most students miss, who needs help on which topic.

## Day to day

- **Changing the script later:** Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy.
  The URL stays the same.
- Roster edits (new students, new PINs) take up to 5 minutes to reach the game.
- `CLASS_PIN_LOGIN` near the middle of the script: `true` also accepts the old 6-digit class game PIN. Keep it `false`
  once everyone is on personal PINs.
