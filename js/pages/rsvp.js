// RSVP page.
import { renderNav } from "../components/nav.js?v=1796805739";
import { rsvpForm } from "../components/rsvp-form.js?v=1796805739";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796805739";
import { mount, $ } from "../lib/dom.js?v=1796805739";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
