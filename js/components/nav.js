// Top menu shared by every page. Highlights the current page.
import { NAV } from "../config/wedding.js?v=1796888156";
import { html, raw } from "../lib/dom.js?v=1796888156";

// "story.html", "/story" and "/story/" are the same page (hosts like Cloudflare drop the .html);
// "/" is the invite page.
const pageName = (path) => path.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "") || "index";

export function renderNav(target = document.querySelector("[data-nav]")) {
  const known = NAV.map((p) => pageName(p.href));
  const name = pageName(location.pathname);
  const here = known.includes(name) ? name : "index"; // e.g. a site folder like /PranavBedsManu/
  target.outerHTML = html`<nav class="nav"><div class="in">${NAV.map(
    (p) => html`<a href="${p.href}"${raw(pageName(p.href) === here ? ' class="on" aria-current="page"' : "")}>${p.label}</a>`
  )}</div></nav>`;
}
