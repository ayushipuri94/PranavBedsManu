// Story page.
import { renderNav } from "../components/nav.js?v=1796807215";
import { storyTimeline } from "../components/story-timeline.js?v=1796807215";
import { mount } from "../lib/dom.js?v=1796807215";

renderNav();
mount("content", storyTimeline());
