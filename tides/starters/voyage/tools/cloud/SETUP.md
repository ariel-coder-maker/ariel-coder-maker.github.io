# Turn on online saves (about 5 minutes, once)

Students sign in with their **class nickname** and a **4-digit PIN** they make up. Their saves go to a Google
Sheet in your account. Nothing else is stored: no real names, no emails, and PINs are hashed.

## 1. Make the Sheet

1. Go to sheets.new (signed in to the Google account you want the saves in).
2. Name it **Tides saves**.

## 2. Add the script

1. In the Sheet: **Extensions → Apps Script**.
2. Delete what's in `Code.gs` and paste in everything from `tools/cloud/Code.gs`.
3. Click **Save** (the disk icon).

## 3. Publish it as a web app

1. **Deploy → New deployment**.
2. Click the gear next to "Select type" and pick **Web app**.
3. Execute as: **Me**. Who has access: **Anyone**.
4. Click **Deploy**, then **Authorize access** and allow it (Google warns that the app isn't verified because
   you wrote it: Advanced → Go to project → Allow).
5. Copy the **Web app URL**. It ends in `/exec`.

Send that URL to Claude. It goes into `courses/_shared.js` as `window.VOYAGE_CLOUD`, and the sign-in screen
appears in every Tides island from then on.

## Day to day

- **Forgotten PIN:** open the Sheet, tab **accounts**, delete that student's row. Their next sign-in sets a new PIN;
  their progress is kept (it lives in the **saves** tab).
- **See who's playing:** the **accounts** tab shows when each nickname last signed in.
- **Changing the script later:** Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy.
  The URL stays the same.
- Students who choose "Play without saving online" keep the old behaviour: saves stay in that browser.
