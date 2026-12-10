// Top menu shared by every page. Highlights the current page.
import { NAV } from "../config/wedding.js?v=1796889660";
import { html } from "../lib/dom.js?v=1796889660";

// "story.html", "/story" and "/story/" are the same page (hosts like Cloudflare drop the .html);
// "/" (or a site folder like /PranavBedsManu/) is the invite page.
const KNOWN = NAV.map((p) => p.href.replace(/\.html$/, ""));
export const pageName = (path) => {
  const name = new URL(path, location.href).pathname.replace(/\/+$/, "").split("/").pop().replace(/\.html$/, "");
  return KNOWN.includes(name) ? name : "index";
};

/** Highlight the menu item for page `name` (used again when pages switch without reloading). */
export function markActive(name = pageName(location.pathname)) {
  document.querySelectorAll(".nav a").forEach((a) => {
    const on = pageName(a.getAttribute("href")) === name;
    a.classList.toggle("on", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
}

export function renderNav(target = document.querySelector("[data-nav]")) {
  target.outerHTML = html`<nav class="nav"><div class="in">${NAV.map((p) => html`<a href="${p.href}">${p.label}</a>`)}</div></nav>`;
  markActive();
}
