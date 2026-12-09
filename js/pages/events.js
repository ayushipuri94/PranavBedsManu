// Events page: the whole schedule on one simple, printable page.
import { renderNav } from "../components/nav.js?v=1796808592";
import { eventList, wirePrint } from "../components/event-list.js?v=1796808592";
import { mount } from "../lib/dom.js?v=1796808592";

renderNav();
wirePrint(mount("content", eventList()));
