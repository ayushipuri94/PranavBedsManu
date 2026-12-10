// Story page.
import { renderNav } from "../components/nav.js?v=1796888156";
import { storyTimeline } from "../components/story-timeline.js?v=1796888156";
import { mount } from "../lib/dom.js?v=1796888156";

renderNav();
mount("content", storyTimeline());
