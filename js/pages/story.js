// Story page.
import { renderNav } from "../components/nav.js?v=1796804883";
import { storyTimeline } from "../components/story-timeline.js?v=1796804883";
import { mount } from "../lib/dom.js?v=1796804883";

renderNav();
mount("content", storyTimeline());
