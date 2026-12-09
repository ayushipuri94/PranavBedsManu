// Story page.
import { renderNav } from "../components/nav.js?v=1796836439";
import { storyTimeline } from "../components/story-timeline.js?v=1796836439";
import { mount } from "../lib/dom.js?v=1796836439";

renderNav();
mount("content", storyTimeline());
