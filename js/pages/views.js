// The content pages (everything except the animated invite). Each view says which
// stylesheet it needs and how to draw itself into <main id="content">.
import { storyTimeline } from "../components/story-timeline.js?v=1796889711";
import { eventList, wirePrint } from "../components/event-list.js?v=1796889711";
import { travelCards } from "../components/travel-cards.js?v=1796889711";
import { rsvpForm } from "../components/rsvp-form.js?v=1796889711";
import { wireRsvp } from "../components/rsvp-submit.js?v=1796889711";

export const VIEWS = {
  story: { css: "page-story", render: (main) => { main.innerHTML = storyTimeline(); } },
  events: { css: "page-events", render: (main) => { main.innerHTML = eventList(); wirePrint(main); } },
  travel: { css: null, render: (main) => { main.innerHTML = travelCards(); } },
  rsvp: { css: "page-rsvp", render: (main) => { main.innerHTML = rsvpForm(); wireRsvp(main.querySelector("#rsvp")); } },
};
