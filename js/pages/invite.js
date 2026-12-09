// Invitation page: animated scene + scrolling cards.
import { renderNav } from "../components/nav.js?v=1796836295";
import { inviteSections } from "../components/invite-sections.js?v=1796836295";
import { revealOnScroll } from "../components/reveal.js?v=1796836295";
import { startCountdown } from "../components/countdown.js?v=1796836295";
import { DATES } from "../config/wedding.js?v=1796836295";
import { mount } from "../lib/dom.js?v=1796836295";
import { startScrollCue } from "../components/scroll-cue.js?v=1796836295";
import { startScene } from "../scene/index.js?v=1796836295";

renderNav();
const main = mount("content", inviteSections());
startCountdown(main, DATES.departure);
revealOnScroll();
startScene();
startScrollCue();
