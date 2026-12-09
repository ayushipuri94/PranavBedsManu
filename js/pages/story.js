// Story page.
import { renderNav } from "../components/nav.js?v=1796805381";
import { storyTimeline } from "../components/story-timeline.js?v=1796805381";
import { mount } from "../lib/dom.js?v=1796805381";

renderNav();
mount("content", storyTimeline());
