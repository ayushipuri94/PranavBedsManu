// Story page.
import { renderNav } from "../components/nav.js?v=1796802801";
import { storyTimeline } from "../components/story-timeline.js?v=1796802801";
import { mount } from "../lib/dom.js?v=1796802801";

renderNav();
mount("content", storyTimeline());
