// Story page.
import { renderNav } from "../components/nav.js?v=1796806776";
import { storyTimeline } from "../components/story-timeline.js?v=1796806776";
import { mount } from "../lib/dom.js?v=1796806776";

renderNav();
mount("content", storyTimeline());
