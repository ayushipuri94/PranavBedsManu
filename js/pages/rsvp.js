// RSVP page.
import { renderNav } from "../components/nav.js?v=1796804490";
import { rsvpForm } from "../components/rsvp-form.js?v=1796804490";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796804490";
import { mount, $ } from "../lib/dom.js?v=1796804490";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
