// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796803960";
import { travelCards } from "../components/travel-cards.js?v=1796803960";
import { mount } from "../lib/dom.js?v=1796803960";

renderNav();
mount("content", travelCards());
