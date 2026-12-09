// RSVP page.
import { renderNav } from "../components/nav.js?v=1796804353";
import { rsvpForm } from "../components/rsvp-form.js?v=1796804353";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796804353";
import { mount, $ } from "../lib/dom.js?v=1796804353";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
