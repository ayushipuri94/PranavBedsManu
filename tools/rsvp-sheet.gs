/**
 * RSVP → Google Sheet. Live copy: Apps Script project "Wedding RSVP receiver"
 * (script.google.com), deployed as a Web app (Execute as: Me, Access: Anyone).
 * After editing: Deploy → Manage deployments → ✏️ → Version: New version → Deploy
 * (keeps the same URL, which lives in js/config/pages.js → RSVP.sheetUrl).
 *
 * The site posts `row` = JSON [[column, value], ...]. Columns are matched by heading,
 * and any new heading (e.g. a newly added event) is added as a new column.
 */
const SHEET_ID = "1A_0k3LmVoFxmqiTxRHLlkAwQWOBo0XusYN9Jo9kHmfw";

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
    const pairs = JSON.parse((e && e.parameter && e.parameter.row) || "[]").slice(0, 40);
    const clean = (v) => String(v == null ? "" : v).slice(0, 1000);
    // Header row: "Received" first, then each column in the order the site sends them.
    let head = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
    if (!head.length || head[0] !== "Received") head = ["Received"];
    pairs.forEach(([k]) => { if (head.indexOf(clean(k)) < 0) head.push(clean(k)); });
    sheet.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold");
    sheet.setFrozenRows(1);
    const row = head.map(() => "");
    row[0] = new Date();
    // Leading ' keeps phone numbers like +91… as text.
    pairs.forEach(([k, v]) => { row[head.indexOf(clean(k))] = (k === "Phone" ? "'" : "") + clean(v); });
    sheet.appendRow(row);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

// Run once from the editor to grant access to the sheet.
function setup() {
  SpreadsheetApp.openById(SHEET_ID).getName();
}

// One-time: convert rows saved in the old layout (all events in one "Events" cell)
// into one Yes/No column per event. Safe to run again: it does nothing once converted.
function migrateEventsColumn() {
  const EVENTS = ["Welcome Dinner", "After Party", "Carnival & Pool Party", "Reception", "Baraat & Phere"];
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const head = data[0], iEv = head.indexOf("Events");
  if (iEv < 0) return "nothing to convert";
  const iCome = head.indexOf("Coming");
  const out = data.map((r, n) => {
    if (n === 0) return [...head.slice(0, iEv), ...EVENTS, ...head.slice(iEv + 1)];
    const coming = /^yes/i.test(String(r[iCome]));
    const picked = String(r[iEv]).split(",").map((s) => s.trim());
    const row = [...r.slice(0, iEv), ...EVENTS.map((e) => (coming && picked.includes(e) ? "Yes" : "No")), ...r.slice(iEv + 1)];
    row[iCome] = coming ? "Yes" : "No";
    return row;
  });
  sheet.clearContents();
  sheet.getRange(1, 1, out.length, out[0].length).setValues(out);
  sheet.getRange(1, 1, 1, out[0].length).setFontWeight("bold");
  sheet.getRange(2, head.indexOf("Phone") + 1, Math.max(out.length - 1, 1), 1).setNumberFormat("@");
  return "converted " + (out.length - 1) + " rows";
}
