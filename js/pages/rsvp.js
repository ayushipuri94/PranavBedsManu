// RSVP page.
import { renderNav } from "../components/nav.js?v=1796808205";
import { rsvpForm } from "../components/rsvp-form.js?v=1796808205";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796808205";
import { mount, $ } from "../lib/dom.js?v=1796808205";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
