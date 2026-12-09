// Story page.
import { renderNav } from "../components/nav.js?v=1796836295";
import { storyTimeline } from "../components/story-timeline.js?v=1796836295";
import { mount } from "../lib/dom.js?v=1796836295";

renderNav();
mount("content", storyTimeline());
