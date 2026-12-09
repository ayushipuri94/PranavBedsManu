// Story page.
import { renderNav } from "../components/nav.js?v=1796803838";
import { storyTimeline } from "../components/story-timeline.js?v=1796803838";
import { mount } from "../lib/dom.js?v=1796803838";

renderNav();
mount("content", storyTimeline());
