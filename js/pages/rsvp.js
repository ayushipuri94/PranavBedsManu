// RSVP page.
import { renderNav } from "../components/nav.js?v=1796888156";
import { rsvpForm } from "../components/rsvp-form.js?v=1796888156";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796888156";
import { mount, $ } from "../lib/dom.js?v=1796888156";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
