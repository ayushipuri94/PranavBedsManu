// Story page.
import { renderNav } from "../components/nav.js?v=1796631780";
import { storyTimeline } from "../components/story-timeline.js?v=1796631780";
import { mount } from "../lib/dom.js?v=1796631780";

renderNav();
mount("content", storyTimeline());
