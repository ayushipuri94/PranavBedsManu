// RSVP page.
import { renderNav } from "../components/nav.js?v=1796805119";
import { rsvpForm } from "../components/rsvp-form.js?v=1796805119";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796805119";
import { mount, $ } from "../lib/dom.js?v=1796805119";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
