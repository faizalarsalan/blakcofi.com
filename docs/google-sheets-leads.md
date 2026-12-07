# Free Google Sheets Lead Capture Setup (`blakcofi.com`)

Collect every **Free Section Redesign** (`/api/teardown`) and **Chat Widget** (`/api/contact`) lead directly inside a Google Sheet for **$0/month** using Google Apps Script.

## Step 1: Create Your Google Sheet
1. Create a new Google Sheet named `Blakcofi Leads`.
2. In Row 1, add these exact headers (`A1` to `F1`):
   `Timestamp` | `Source` | `Email` | `Website URL` | `Market` | `Notes / Message`

## Step 2: Add the Free Apps Script Receiver
1. In the sheet, open **Extensions → Apps Script**.
2. Replace the code with:

```javascript
const EXPECTED_SECRET = "replace-with-your-secret"; // must match GOOGLE_SHEETS_WEBHOOK_SECRET

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    if (EXPECTED_SECRET && data.secret !== EXPECTED_SECRET) {
      return ContentService.createTextOutput(JSON.stringify({ ok: false, error: "Unauthorized" }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.source || "",
      data.email || "",
      data.url || "",
      data.market || "",
      data.notes || ""
    ]);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Click **Deploy → New deployment → Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the generated `https://script.google.com/macros/s/.../exec` URL.

## Step 3: Add to Vercel Environment Variables
In Vercel Project → **Settings → Environment Variables**, add:
- `GOOGLE_SHEETS_WEBHOOK_URL` = your `/exec` URL
- `GOOGLE_SHEETS_WEBHOOK_SECRET` = the same secret string set in `EXPECTED_SECRET`

Redeploy on Vercel and every lead submission automatically appends a new row to your Google Sheet.
