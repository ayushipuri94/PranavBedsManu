// Story page.
import { renderNav } from "../components/nav.js?v=1796834802";
import { storyTimeline } from "../components/story-timeline.js?v=1796834802";
import { mount } from "../lib/dom.js?v=1796834802";

renderNav();
mount("content", storyTimeline());
