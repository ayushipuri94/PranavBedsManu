// Info card: kicker, big heading, text, optional footnote and buttons.
// The look of the Travel page's "Destination" panel, reusable anywhere.
import { html, raw } from "../lib/dom.js?v=1796836439";
import { ICONS } from "../lib/icons.js?v=1796836439";
import { todo } from "./page-hero.js?v=1796836439";

const isExternal = (href) => /^https?:/.test(href);


const button = ({ label, href, style }) =>
  html`<a class="btn${style ? " btn-" + style : ""}" href="${href}"${raw(isExternal(href) ? ' target="_blank" rel="noopener"' : "")}>${raw(ICONS[style] ?? "")}${label}</a>`;

/**
 * @param {object} c  { kicker, heading, text, footnote?, button?+href?, links?: [{label, href}], todo? }
 */
export function infoCard(c) {
  const links = [...(c.button ? [{ label: c.button, href: c.href }] : []), ...(c.links ?? [])].filter((l) => l.href);
  const actions = links.length ? html`<p class="card-actions">${links.map(button)}</p>` : "";
  const foot = c.footnote ? html`<p class="footnote">${c.footnote}</p>` : "";
  return html`<div class="card info"><div class="kick">${c.kicker}</div><h2>${c.heading}</h2>
<p>${c.text}</p>${raw(foot)}${raw(actions)}${raw(c.todo ? todo(c.todo) : "")}</div>\n`;
}
