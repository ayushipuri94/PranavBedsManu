// RSVP page.
import { renderNav } from "../components/nav.js?v=1796807215";
import { rsvpForm } from "../components/rsvp-form.js?v=1796807215";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796807215";
import { mount, $ } from "../lib/dom.js?v=1796807215";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
