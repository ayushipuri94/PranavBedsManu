// Travel page: every section uses the same info-card template.
import { TRAVEL } from "../config/pages.js?v=1796330704";
import { mapsUrl } from "../config/wedding.js?v=1796330704";
import { pageHero } from "./page-hero.js?v=1796330704";
import { infoCard } from "./info-card.js?v=1796330704";

// sections with `maps: true` link to the venue on Google Maps
const toCard = (s) => infoCard({ ...s, href: s.maps ? mapsUrl() : s.href, external: !!s.maps });

export const travelCards = () => pageHero(TRAVEL) + "\n" + TRAVEL.sections.map(toCard).join("");
