// RSVP sending: posts the answers to the Google Sheet web app (RSVP.sheetUrl).
import { RSVP } from "../config/pages.js?v=1796803960";

const L = RSVP.labels;

/** Turn the form into the flat record the sheet stores (one row per RSVP). */
const toRecord = (form) => {
  const d = new FormData(form);
  return {
    name: d.get("name").trim(), phone: d.get("phone").trim(), coming: d.get("coming"),
    guests: d.get("coming") === L.yes ? d.get("guests") : "0",
    events: d.get("coming") === L.yes ? d.getAll("ev").join(", ") : "",
    note: d.get("msg").trim(),
  };
};

/** Apps Script web apps don't send CORS headers, so post "no-cors" (fire and forget). */
const send = (record) =>
  fetch(RSVP.sheetUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(record) });

export function wireRsvp(form) {
  const btn = form.querySelector("#send");
  const status = form.querySelector("#status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!RSVP.sheetUrl) { btn.textContent = L.sendDisabled; return; }
    btn.disabled = true; btn.textContent = L.sending; status.textContent = "";
    try {
      await send(toRecord(form));
      form.querySelectorAll(".row").forEach((r) => (r.hidden = true));
      btn.hidden = true;
      status.textContent = L.done;
    } catch {
      btn.disabled = false; btn.textContent = L.send; status.textContent = L.failed;
    }
  });
}
