// Switch between the content pages (Our Story, Events, Travel, RSVP) without reloading:
// the menu and meadow stay put, only <main> changes. The invite page still loads normally
// (it has the animation), and every page still works as a normal link / bookmark.
import { NAV } from "../config/wedding.js?v=1796891416";
import { VERSION } from "../version.js?v=1796891416";
import { renderNav, markActive, pageName } from "./nav.js?v=1796891416";
import { VIEWS } from "../pages/views.js?v=1796891416";

const main = () => document.getElementById("content");
const titleOf = (name) => NAV.find((p) => pageName(p.href) === name)?.title ?? document.title;

/** Make sure the page's own stylesheet is on the page (added once, then kept). */
const ensureCss = (name) => {
  if (!name || document.querySelector(`link[href^="css/${name}.css"]`)) return;
  const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href: `css/${name}.css?v=${VERSION}` });
  document.head.append(link);
};

function show(name) {
  const view = VIEWS[name];
  ensureCss(view.css);
  view.render(main());
  document.title = titleOf(name);
  markActive(name);
  scrollTo({ top: 0 });
}

/** Called by each content page's entry file with its own name. */
export function startSubpage(name) {
  renderNav();
  show(name);
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey || a.origin !== location.origin) return;
    const next = pageName(a.getAttribute("href"));
    if (!VIEWS[next]) return; // the invite page (and anything else) loads normally
    e.preventDefault();
    if (next !== pageName(location.pathname)) history.pushState({}, "", a.href);
    // soft cross-fade where the browser supports it
    document.startViewTransition ? document.startViewTransition(() => show(next)) : show(next);
  });
  addEventListener("popstate", () => {
    const name = pageName(location.pathname);
    VIEWS[name] ? show(name) : location.reload();
  });
}
