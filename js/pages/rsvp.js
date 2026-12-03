// RSVP page.
import { renderNav } from "../components/nav.js?v=1796326497";
import { rsvpForm, wireRsvp } from "../components/rsvp-form.js?v=1796326497";
import { mount, $ } from "../lib/dom.js?v=1796326497";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
