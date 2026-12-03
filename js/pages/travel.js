// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796326497";
import { travelCards } from "../components/travel-cards.js?v=1796326497";
import { mount } from "../lib/dom.js?v=1796326497";

renderNav();
mount("content", travelCards());
