// RSVP page.
import { renderNav } from "../components/nav.js?v=1796802572";
import { rsvpForm } from "../components/rsvp-form.js?v=1796802572";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796802572";
import { mount, $ } from "../lib/dom.js?v=1796802572";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
