// Story page.
import { renderNav } from "../components/nav.js?v=1796802758";
import { storyTimeline } from "../components/story-timeline.js?v=1796802758";
import { mount } from "../lib/dom.js?v=1796802758";

renderNav();
mount("content", storyTimeline());
