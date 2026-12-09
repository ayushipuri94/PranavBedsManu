// RSVP page.
import { renderNav } from "../components/nav.js?v=1796835661";
import { rsvpForm } from "../components/rsvp-form.js?v=1796835661";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796835661";
import { mount, $ } from "../lib/dom.js?v=1796835661";

renderNav();
mount("content", rsvpForm());
wireRsvp($("rsvp"));
