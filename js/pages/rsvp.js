// RSVP page.
import { renderNav } from "../components/nav.js?v=1796836295";
import { rsvpForm } from "../components/rsvp-form.js?v=1796836295";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796836295";
import { mount, $ } from "../lib/dom.js?v=1796836295";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
