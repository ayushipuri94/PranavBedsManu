// Story page.
import { renderNav } from "../components/nav.js?v=1796835634";
import { storyTimeline } from "../components/story-timeline.js?v=1796835634";
import { mount } from "../lib/dom.js?v=1796835634";

renderNav();
mount("content", storyTimeline());
