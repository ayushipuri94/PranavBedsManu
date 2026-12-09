// Story page.
import { renderNav } from "../components/nav.js?v=1796805603";
import { storyTimeline } from "../components/story-timeline.js?v=1796805603";
import { mount } from "../lib/dom.js?v=1796805603";

renderNav();
mount("content", storyTimeline());
