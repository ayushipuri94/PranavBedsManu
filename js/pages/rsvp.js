// RSVP page.
import { renderNav } from "../components/nav.js?v=1796628626";
import { rsvpForm, wireRsvp } from "../components/rsvp-form.js?v=1796628626";
import { mount, $ } from "../lib/dom.js?v=1796628626";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
