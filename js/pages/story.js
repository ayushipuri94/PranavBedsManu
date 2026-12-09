// Story page.
import { renderNav } from "../components/nav.js?v=1796802685";
import { storyTimeline } from "../components/story-timeline.js?v=1796802685";
import { mount } from "../lib/dom.js?v=1796802685";

renderNav();
mount("content", storyTimeline());
