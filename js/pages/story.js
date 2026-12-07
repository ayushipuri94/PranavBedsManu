// Story page.
import { renderNav } from "../components/nav.js?v=1796631681";
import { storyTimeline } from "../components/story-timeline.js?v=1796631681";
import { mount } from "../lib/dom.js?v=1796631681";

renderNav();
mount("content", storyTimeline());
