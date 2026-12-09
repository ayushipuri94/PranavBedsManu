// RSVP page.
import { renderNav } from "../components/nav.js?v=1796805381";
import { rsvpForm } from "../components/rsvp-form.js?v=1796805381";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796805381";
import { mount, $ } from "../lib/dom.js?v=1796805381";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
