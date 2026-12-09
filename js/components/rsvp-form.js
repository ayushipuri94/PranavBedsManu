// RSVP form: the fields guests fill in. Sending lives in rsvp-submit.js.
import { RSVP } from "../config/pages.js?v=1796835634";
import { DAYS } from "../config/events.js?v=1796835634";
import { html, raw } from "../lib/dom.js?v=1796835634";
import { pageHero, todo } from "./page-hero.js?v=1796835634";

const L = RSVP.labels;
// events guests can RSVP for, with their day (date shown in front, time under the name)
const rsvpList = () =>
  DAYS.flatMap((d) => d.events.map((e) => ({ ...e, day: d }))).filter((e) => e.rsvp !== false);
export const rsvpEvents = () => rsvpList().map((e) => e.name);
const date = (d) => `${d.day} ${d.month[0]}${d.month.slice(1).toLowerCase()}`; // "22 Jan"

const row = (label, field) => html`<div class="row"><label class="t">${label}</label>${raw(field)}</div>`;
const choice = (value) => html`<label><input type="radio" name="coming" value="${value}"${raw(value === L.yes ? " required" : "")}><span>${value}</span></label>`;
const check = (e) => html`<label><input type="checkbox" name="ev" value="${e.name}" checked><span class="date"><b>${e.day.weekday.slice(0, 3)}</b>${date(e.day)}</span><span class="txt"><span class="nm">${e.name}</span><span class="when">${e.time}</span></span></label>`;

export function rsvpForm() {
  const fields = [
    row(L.name, html`<input type="text" name="name" required autocomplete="name" placeholder="${L.namePlaceholder}">`),
    row(L.phone, html`<input type="tel" name="phone" required autocomplete="tel" inputmode="tel" pattern="[\\d\\s\\(\\)\\+\\-]{7,}" placeholder="${L.phonePlaceholder}">`),
    row(L.coming, html`<div class="yn">${[L.yes, L.no].map(choice)}</div>`),
    row(L.guests, html`<input type="number" name="guests" min="1" max="${RSVP.maxGuests}" value="1">`),
    row(L.events, html`<div class="chk">${rsvpList().map(check)}</div>`),
    row(L.note, `<textarea name="msg" rows="3"></textarea>`),
  ];
  return (
    pageHero({ kicker: RSVP.kicker, title: RSVP.title, sub: `Kindly respond by ${RSVP.deadline}` }) +
    html`\n<form class="card" id="rsvp">${raw(fields.join(""))}
 <button class="btn" type="submit" id="send">${L.send}</button>
 <p class="note help" id="status" role="status" aria-live="polite"></p>
 ${raw(RSVP.sheetUrl ? "" : todo(L.todo))}
</form>`
  );
}
