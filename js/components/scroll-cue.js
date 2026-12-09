// Bouncing pill pinned to the bottom of the invitation page.
// Top of page → "Scroll to take off ⌄"; while scrolling → a small ⌄ button that keeps
// nudging people down; at the end → "RSVP now" link. On wide screens it lines up with
// the cards' column (the welcome card), not the middle of the screen.
import { INVITE } from "../config/wedding.js?v=1796835634";
import { html, raw } from "../lib/dom.js?v=1796835634";
import { ICONS } from "../lib/icons.js?v=1796835634";

const C = INVITE.cue;
const TOP = 60;        // px scrolled before the start cue hides
const END = 0.12;      // last 12% of a screen counts as "the end"

/** Scroll position that puts the next card (below the middle of the screen) in the
 *  vertical centre of the screen. The last card is sticky, so it just goes to the end. */
// page position of an element's centre, ignoring the cards' fade-in shift (transforms)
const pageCentre = (el) => {
  let top = 0;
  for (let n = el; n; n = n.offsetParent) top += n.offsetTop;
  return top + el.offsetHeight / 2;
};
const nextStop = () => {
  const mid = innerHeight / 2, max = document.documentElement.scrollHeight - innerHeight;
  const cards = [...document.querySelectorAll("main section:not(.final) > .card")];
  const next = cards.find((c) => pageCentre(c) > scrollY + mid + 40);
  return next ? Math.min(max, pageCentre(next) - mid) : max;
};

export function startScrollCue() {
  const el = document.createElement("a");
  el.className = "cue";
  document.body.append(el);
  const start = html`<span>${C.start}</span>${raw(ICONS.down)}`;
  const mid = ICONS.down;
  const end = html`<span>${C.end}</span>${raw(ICONS.send)}`;
  const content = { start, mid, end };

  const set = (mode) => {
    if (el.dataset.mode === mode) return;
    el.dataset.mode = mode;
    el.innerHTML = content[mode];
    if (mode === "end") el.href = C.endHref; else el.removeAttribute("href");
    el.setAttribute("aria-label", mode === "end" ? C.end : C.start);
    el.classList.add("on");
  };

  let queued = false;
  const update = () => {
    queued = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    set(y < TOP ? "start" : y > max - innerHeight * END ? "end" : "mid");
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  // line up with the cards' column (centre of the welcome card)
  // (phones: the cards are centred, so CSS simply centres the cue on the screen)
  const wide = matchMedia("(min-width: 761px)");
  const align = () => {
    const card = document.querySelector("#welcome .card");
    el.style.left = wide.matches && card ? `${card.getBoundingClientRect().left + card.offsetWidth / 2}px` : "";
  };
  addEventListener("resize", () => { align(); update(); });
  addEventListener("load", align);
  document.fonts?.ready.then(align);
  align();
  el.addEventListener("click", (e) => {
    if (el.dataset.mode === "end") return;
    e.preventDefault();
    scrollTo({ top: nextStop(), behavior: "smooth" });
  });
  update();
}
