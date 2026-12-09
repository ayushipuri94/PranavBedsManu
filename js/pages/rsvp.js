// RSVP page.
import { renderNav } from "../components/nav.js?v=1796803745";
import { rsvpForm } from "../components/rsvp-form.js?v=1796803745";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796803745";
import { mount, $ } from "../lib/dom.js?v=1796803745";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
