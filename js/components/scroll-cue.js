// Bouncing pill pinned to the bottom of the invitation page.
// Top of page → "Scroll to take off"; while scrolling → hidden; at the end → "RSVP now" link.
import { INVITE } from "../config/wedding.js?v=1796805119";
import { html, raw } from "../lib/dom.js?v=1796805119";
import { ICONS } from "../lib/icons.js?v=1796805119";

const C = INVITE.cue;
const TOP = 60;        // px scrolled before the start cue hides
const END = 0.12;      // last 12% of a screen counts as "the end"

export function startScrollCue() {
  const el = document.createElement("a");
  el.className = "cue";
  document.body.append(el);
  const start = html`<span>${C.start}</span>${raw(ICONS.down)}`;
  const end = html`<span>${C.end}</span>${raw(ICONS.send)}`;

  const set = (mode) => {
    if (el.dataset.mode === mode) return;
    el.dataset.mode = mode;
    if (mode === "start") { el.innerHTML = start; el.removeAttribute("href"); }
    if (mode === "end") { el.innerHTML = end; el.href = C.endHref; }
    el.classList.toggle("on", mode !== "off");
  };

  let queued = false;
  const update = () => {
    queued = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    set(y < TOP ? "start" : y > max - innerHeight * END ? "end" : "off");
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  el.addEventListener("click", (e) => { if (el.dataset.mode === "start") { e.preventDefault(); scrollBy({ top: innerHeight * 0.8, behavior: "smooth" }); } });
  update();
}
