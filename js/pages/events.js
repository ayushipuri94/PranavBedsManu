// Events page: the whole schedule on one simple, printable page.
import { renderNav } from "../components/nav.js?v=1796805119";
import { eventList, wirePrint } from "../components/event-list.js?v=1796805119";
import { mount } from "../lib/dom.js?v=1796805119";

renderNav();
wirePrint(mount("content", eventList()));
