// Story page.
import { renderNav } from "../components/nav.js?v=1796808205";
import { storyTimeline } from "../components/story-timeline.js?v=1796808205";
import { mount } from "../lib/dom.js?v=1796808205";

renderNav();
mount("content", storyTimeline());
