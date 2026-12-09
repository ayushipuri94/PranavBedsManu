// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796806776";
import { travelCards } from "../components/travel-cards.js?v=1796806776";
import { mount } from "../lib/dom.js?v=1796806776";

renderNav();
mount("content", travelCards());
