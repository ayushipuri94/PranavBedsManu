// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796802758";
import { travelCards } from "../components/travel-cards.js?v=1796802758";
import { mount } from "../lib/dom.js?v=1796802758";

renderNav();
mount("content", travelCards());
