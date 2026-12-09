// Story page.
import { renderNav } from "../components/nav.js?v=1796836395";
import { storyTimeline } from "../components/story-timeline.js?v=1796836395";
import { mount } from "../lib/dom.js?v=1796836395";

renderNav();
mount("content", storyTimeline());
