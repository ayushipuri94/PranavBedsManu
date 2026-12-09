// Story page.
import { renderNav } from "../components/nav.js?v=1796807504";
import { storyTimeline } from "../components/story-timeline.js?v=1796807504";
import { mount } from "../lib/dom.js?v=1796807504";

renderNav();
mount("content", storyTimeline());
