// RSVP page.
import { renderNav } from "../components/nav.js?v=1796802758";
import { rsvpForm } from "../components/rsvp-form.js?v=1796802758";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796802758";
import { mount, $ } from "../lib/dom.js?v=1796802758";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
