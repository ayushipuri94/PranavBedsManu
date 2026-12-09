// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796835069";
import { travelCards } from "../components/travel-cards.js?v=1796835069";
import { mount } from "../lib/dom.js?v=1796835069";

renderNav();
mount("content", travelCards());
