# Turn on class saves with a game PIN (about 10 minutes, once)

Each class gets a **6-digit game PIN**. Students type it plus their **class nickname** when they open any Tides
island. From then on their save point (crew, levels, sea glass, cleared islands) follows them to every island and
term, and every answer they pick lands in **their class's own spreadsheet** in your Google account.
Anyone who plays without a game PIN saves nothing online.

No real names, no emails: only class nicknames.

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
3. Back in the control sheet, the **classes** tab now lists **MYP 1 to MYP 5**, each with its game PIN and a link to
   its own spreadsheet (Tides · MYP 1, Tides · MYP 2, …), all in your Drive.

You can rename a class, change its PIN (keep it 6 digits) or add a row for another section. To add a class
with its own spreadsheet, add its name to the `CLASSES` list at the top of the script and run makeClassSheets again;
existing classes are left alone.

## 4. Publish it as a web app

1. **Deploy → New deployment**, gear next to "Select type" → **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**. **Deploy**.
3. Copy the **Web app URL** (it ends in `/exec`) and send it to Claude. It goes into `courses/_shared.js`, and the
   game PIN screen appears on every island from then on.

## What's in each class spreadsheet

- **students**: one row per student per course, plus a `_profile` row for their character. Columns: last played,
  islands cleared with stars, accuracy %, right, wrong, renown, sea glass, crew and levels. The last columns hold the
  save itself; leave them alone.
- **answers**: one row for every answer picked: time, nickname, course, island, topic, the question, the answer they
  picked and whether it was right. Written logbook answers and island results are here too (correct? is blank).
  Filter or pivot it for analysis: which questions most students miss, who needs help on which topic.

## Day to day

- **Give the PIN out at the start of a lesson.** Students type it once per computer; the game remembers it.
- **Change a PIN** (say it leaked): edit it in the classes tab. Students then see "game PIN changed" and type the new one.
  Their progress is kept. Allow up to 5 minutes for the change to take effect.
- **Changing the script later:** Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy.
  The URL stays the same.
- **Nicknames are the key.** Two students using the same nickname in the same class share one save, so keep class
  nicknames unique.
