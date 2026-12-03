// Story page.
import { renderNav } from "../components/nav.js?v=1796326497";
import { storyTimeline } from "../components/story-timeline.js?v=1796326497";
import { mount } from "../lib/dom.js?v=1796326497";

renderNav();
mount("content", storyTimeline());
