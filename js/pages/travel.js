// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796805381";
import { travelCards } from "../components/travel-cards.js?v=1796805381";
import { mount } from "../lib/dom.js?v=1796805381";

renderNav();
mount("content", travelCards());
