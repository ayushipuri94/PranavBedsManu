// Story page.
import { renderNav } from "../components/nav.js?v=1796805739";
import { storyTimeline } from "../components/story-timeline.js?v=1796805739";
import { mount } from "../lib/dom.js?v=1796805739";

renderNav();
mount("content", storyTimeline());
