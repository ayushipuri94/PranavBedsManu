// RSVP page.
import { renderNav } from "../components/nav.js?v=1796802801";
import { rsvpForm } from "../components/rsvp-form.js?v=1796802801";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796802801";
import { mount, $ } from "../lib/dom.js?v=1796802801";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
