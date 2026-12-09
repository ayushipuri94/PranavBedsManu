// Story page.
import { renderNav } from "../components/nav.js?v=1796808592";
import { storyTimeline } from "../components/story-timeline.js?v=1796808592";
import { mount } from "../lib/dom.js?v=1796808592";

renderNav();
mount("content", storyTimeline());
