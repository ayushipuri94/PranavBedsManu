// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796631780";
import { travelCards } from "../components/travel-cards.js?v=1796631780";
import { mount } from "../lib/dom.js?v=1796631780";

renderNav();
mount("content", travelCards());
