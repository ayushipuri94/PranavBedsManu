// Travel page: every section uses the same info-card template.
import { TRAVEL } from "../config/pages.js?v=1796889660";
import { mapsUrl } from "../config/wedding.js?v=1796889660";
import { pageHero } from "./page-hero.js?v=1796889660";
import { infoCard } from "./info-card.js?v=1796889660";

// sections with `maps: true` link to the venue on Google Maps
const toCard = (s) => infoCard({ ...s, href: s.maps ? mapsUrl() : s.href });

export const travelCards = () => pageHero(TRAVEL) + "\n" + TRAVEL.sections.map(toCard).join("");
