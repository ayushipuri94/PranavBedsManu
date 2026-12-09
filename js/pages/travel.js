// Travel & stay page.
import { renderNav } from "../components/nav.js?v=1796834802";
import { travelCards } from "../components/travel-cards.js?v=1796834802";
import { mount } from "../lib/dom.js?v=1796834802";

renderNav();
mount("content", travelCards());
