// RSVP page.
import { renderNav } from "../components/nav.js?v=1796806776";
import { rsvpForm } from "../components/rsvp-form.js?v=1796806776";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796806776";
import { mount, $ } from "../lib/dom.js?v=1796806776";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
