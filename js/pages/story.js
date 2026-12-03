// Story page.
import { renderNav } from "../components/nav.js?v=1796330704";
import { storyTimeline } from "../components/story-timeline.js?v=1796330704";
import { mount } from "../lib/dom.js?v=1796330704";

renderNav();
mount("content", storyTimeline());
