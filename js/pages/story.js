// Story page.
import { renderNav } from "../components/nav.js?v=1796835069";
import { storyTimeline } from "../components/story-timeline.js?v=1796835069";
import { mount } from "../lib/dom.js?v=1796835069";

renderNav();
mount("content", storyTimeline());
