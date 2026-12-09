// Story page: a vertical "flight log" timeline of chapters.
import { STORY } from "../config/pages.js?v=1796808205";
import { html, raw, asset } from "../lib/dom.js?v=1796808205";
import { pageHero } from "./page-hero.js?v=1796808205";

// focus: which part to keep when cropped; ratio: photo shape, e.g. "4/3" for a wide shot (default 4/5)
const style = (c) => {
  const rules = [c.focus && `object-position:${c.focus}`, c.ratio && `aspect-ratio:${c.ratio}`].filter(Boolean);
  return rules.length ? ` style="${rules.join(";")}"` : "";
};

const photo = (c) => {
  if (c.photo === undefined) return "";
  if (!c.photo) return `<div class="ph">Photo</div>`;
  const [name, ext] = c.photo.split(/\.(?=[^.]+$)/);
  return html`<img class="ph" src="${asset("story/" + name, ext)}" alt="${c.title}"${raw(style(c))}>`;
};

// same layout as the Travel cards: kicker, heading, text
// a chapter has either one `text`, or several `parts` (e.g. his version / her version)
const body = (c) =>
  c.parts ? c.parts.map((p) => html`<h4>${p.heading}</h4><p>${p.text}</p>`).join("") : html`<p>${c.text}</p>`;

const chapter = (c) =>
  html`<div class="card"><div class="kick">${c.when}</div><h2>${c.title}</h2>${raw(body(c))}${raw(photo(c))}</div>`;

export const storyTimeline = () =>
  pageHero(STORY) + html`\n<div class="tl">\n ${STORY.chapters.map((c) => chapter(c) + "\n ")}</div>`;
