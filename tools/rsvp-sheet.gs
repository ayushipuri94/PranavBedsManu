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

// One-time repair (10 Dec 2026): the header row was edited by hand, so column F said "Guests"
// instead of "Welcome Dinner" and a new "Welcome Dinner" column was added at the end.
// Rebuilds the sheet in the standard column order, keeps every reply, and marks the
// header row "warning only" so it isn't edited by accident again.
function repairColumns() {
  const ORDER = ["Received", "Name", "Phone", "Coming", "Guests", "Welcome Dinner", "After Party",
                 "Carnival & Pool Party", "Reception", "Baraat & Phere", "Note"];
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  const data = sheet.getDataRange().getValues();
  const head = data[0].map((h, i) => (i === 5 && h === "Guests" ? "OLD_WELCOME_DINNER" : h));
  const rows = data.slice(1).map((r) => {
    const get = (name) => { for (let i = 0; i < head.length; i++) if (head[i] === name && r[i] !== "") return r[i]; return ""; };
    const row = ORDER.map((name) => get(name));
    if (row[5] === "") {
      const old = String(get("OLD_WELCOME_DINNER"));
      row[5] = /^(yes|no)$/i.test(old) ? old : (get("Name") === "Mehak Puri" ? "Yes" : "");
    }
    return row;
  });
  sheet.clearContents();
  sheet.getRange(2, 3, Math.max(rows.length, 1), 1).setNumberFormat("@");
  sheet.getRange(1, 1, 1, ORDER.length).setValues([ORDER]).setFontWeight("bold");
  if (rows.length) sheet.getRange(2, 1, rows.length, ORDER.length).setValues(rows.map((r) => r.map((v, i) => (i === 2 ? String(v) : v))));
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, ORDER.length).protect().setDescription("Column headings used by the RSVP form").setWarningOnly(true);
  return rows.length + " rows repaired";
}
