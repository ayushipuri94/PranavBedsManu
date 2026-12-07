// RSVP page.
import { renderNav } from "../components/nav.js?v=1796628149";
import { rsvpForm, wireRsvp } from "../components/rsvp-form.js?v=1796628149";
import { mount, $ } from "../lib/dom.js?v=1796628149";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
