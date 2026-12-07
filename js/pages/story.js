// Story page.
import { renderNav } from "../components/nav.js?v=1796628149";
import { storyTimeline } from "../components/story-timeline.js?v=1796628149";
import { mount } from "../lib/dom.js?v=1796628149";

renderNav();
mount("content", storyTimeline());
