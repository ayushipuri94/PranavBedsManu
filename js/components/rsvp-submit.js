// RSVP sending: posts the answers to the Google Sheet web app (RSVP.sheetUrl).
// The sheet gets one column per field and one Yes/No column per event (easy to filter).
import { RSVP } from "../config/pages.js?v=1796835661";
import { rsvpEvents } from "./rsvp-form.js?v=1796835661";
import { ICONS } from "../lib/icons.js?v=1796835661";

const L = RSVP.labels;
const C = RSVP.columns;

/** Turn the form into ordered [column, value] pairs — one sheet row. */
const toRow = (form) => {
  const d = new FormData(form);
  const coming = d.get("coming") === L.yes;
  const picked = new Set(d.getAll("ev"));
  return [
    [C.name, d.get("name").trim()],
    [C.phone, d.get("phone").trim()],
    [C.coming, coming ? "Yes" : "No"],
    [C.guests, coming ? d.get("guests") : "0"],
    ...rsvpEvents().map((ev) => [ev, coming && picked.has(ev) ? "Yes" : "No"]),
    [C.note, d.get("msg").trim()],
  ];
};

/** Apps Script web apps don't send CORS headers, so post "no-cors" (fire and forget). */
const send = (row) =>
  fetch(RSVP.sheetUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams({ row: JSON.stringify(row) }) });

export function wireRsvp(form) {
  const btn = form.querySelector("#send");
  const status = form.querySelector("#status");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!RSVP.sheetUrl) { btn.textContent = L.sendDisabled; return; }
    btn.disabled = true; btn.textContent = L.sending; status.textContent = "";
    try {
      await send(toRow(form));
      form.querySelectorAll(".row").forEach((r) => (r.hidden = true));
      btn.innerHTML = `${ICONS.send}<span></span>`;
      btn.querySelector("span").textContent = L.sent;
      btn.classList.add("sent");
      status.textContent = L.done;
    } catch (err) {
      console.error("RSVP send failed", err);
      btn.disabled = false; btn.textContent = L.send; status.textContent = L.failed;
    }
  });
}
