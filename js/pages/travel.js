// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796805119";
import { travelCards } from "../components/travel-cards.js?v=1796805119";
import { mount } from "../lib/dom.js?v=1796805119";

renderNav();
mount("content", travelCards());
