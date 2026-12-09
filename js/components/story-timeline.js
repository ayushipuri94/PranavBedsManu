// Story page: a vertical "flight log" timeline of chapters.
import { STORY } from "../config/pages.js?v=1796802572";
import { html, raw, asset } from "../lib/dom.js?v=1796802572";
import { pageHero } from "./page-hero.js?v=1796802572";

const photo = (c) => {
  if (c.photo === undefined) return "";
  if (!c.photo) return `<div class="ph">Photo</div>`;
  const [name, ext] = c.photo.split(/\.(?=[^.]+$)/);
  return html`<img class="ph" src="${asset("story/" + name, ext)}" alt="${c.title}"${raw(c.focus ? ` style="object-position:${c.focus}"` : "")}>`;
};

// a chapter has either one `text`, or several `parts` (e.g. his version / her version)
const body = (c) =>
  c.parts ? c.parts.map((p) => html`<h4>${p.heading}</h4><p>${p.text}</p>`).join("") : html`<p>${c.text}</p>`;

const chapter = (c) =>
  html`<div class="card"><div class="when">${c.when}</div><h3>${c.title}</h3>${raw(body(c))}${raw(photo(c))}</div>`;

export const storyTimeline = () =>
  pageHero(STORY) + html`\n<div class="tl">\n ${STORY.chapters.map((c) => chapter(c) + "\n ")}</div>`;
