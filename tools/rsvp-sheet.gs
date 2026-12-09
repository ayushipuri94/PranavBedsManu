/**
 * RSVP → Google Sheet. One-time setup (about 3 minutes):
 *  1. Create a Google Sheet (e.g. "Manu & Pranav RSVPs").
 *  2. Extensions → Apps Script. Delete what's there and paste this whole file. Save.
 *  3. Deploy → New deployment → type "Web app".
 *       Execute as: Me      Who has access: Anyone
 *     Click Deploy, allow access, and copy the "Web app" URL (ends in /exec).
 *  4. Paste that URL into js/config/pages.js → RSVP.sheetUrl.
 * Every RSVP then lands as a new row. File → Download → .xlsx gives an Excel copy anytime.
 * If you edit this script later: Deploy → Manage deployments → edit → New version
 * (keeps the same URL).
 */
// Live copy: Apps Script project "Wedding RSVP receiver" (standalone, writes to the sheet by ID).
const SHEET_ID = "1A_0k3LmVoFxmqiTxRHLlkAwQWOBo0XusYN9Jo9kHmfw";
const COLUMNS = ["Received", "Name", "Phone", "Coming", "Guests", "Events", "Note"];
const FIELDS = ["name", "phone", "coming", "guests", "events", "note"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    if (sheet.getLastRow() === 0) { sheet.appendRow(COLUMNS); sheet.setFrozenRows(1); }
    const p = e.parameter || {};
    // Leading ' keeps phone numbers like +91… as text instead of formulas/numbers.
    const clean = (v) => String(v || "").slice(0, 1000);
    const row = FIELDS.map((f) => (f === "phone" ? "'" + clean(p[f]) : clean(p[f])));
    sheet.appendRow([new Date(), ...row]);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}
