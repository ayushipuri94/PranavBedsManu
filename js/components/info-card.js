// Info card: kicker, big heading, text and an optional button.
// The look of the Travel page's "Destination" panel, reusable anywhere.
import { html, raw } from "../lib/dom.js?v=1796330704";
import { todo } from "./page-hero.js?v=1796330704";

/**
 * @param {object} c  { kicker, heading, text, button?, href?, external?, todo? }
 */
export function infoCard(c) {
  const link = c.button
    ? html`<p class="card-actions"><a class="btn" href="${c.href}"${raw(c.external ? ' target="_blank" rel="noopener"' : "")}>${c.button}</a></p>`
    : "";
  return html`<div class="card info"><div class="kick">${c.kicker}</div><h2>${c.heading}</h2>
<p>${c.text}</p>${raw(link)}${raw(c.todo ? todo(c.todo) : "")}</div>\n`;
}
