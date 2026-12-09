// Story page.
import { renderNav } from "../components/nav.js?v=1796805119";
import { storyTimeline } from "../components/story-timeline.js?v=1796805119";
import { mount } from "../lib/dom.js?v=1796805119";

renderNav();
mount("content", storyTimeline());
