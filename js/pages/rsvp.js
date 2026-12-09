// RSVP page.
import { renderNav } from "../components/nav.js?v=1796807939";
import { rsvpForm } from "../components/rsvp-form.js?v=1796807939";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796807939";
import { mount, $ } from "../lib/dom.js?v=1796807939";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
