// ─────────────────────────────────────────────────────────────
//  WEDDING DETAILS: edit names, dates, venue and copy here.
//  Every page reads from this file; nothing is typed into the HTML.
// ─────────────────────────────────────────────────────────────

export const COUPLE = {
  short: "Manu & Pranav",
  groom: { name: "Pranav", parents: "S/o Lucy Pooja & Group Capt Anil Bhagwanani" },
  bride: { name: "Manu", parents: "D/o Swati & Latesh Agrawal" },
  // order the two appear in the welcome and the captain's note
  order: ["bride", "groom"],
};

/** First names in display order, e.g. "Manu & Pranav". */
export const namesInOrder = () => COUPLE.order.map((k) => COUPLE[k].name).join(" & ");

export const DATES = {
  range: "22 – 24 January 2027",
  // countdown target (welcome dinner), with timezone offset
  departure: "2027-01-22T20:00:00+05:30",
};

export const VENUE = {
  name: "Suraburdi Meadows",
  city: "Nagpur",
  address: "Nagpur–Amravati Highway, Nagpur",
  mapsQuery: "Suraburdi Meadows Nagpur",
};

export const mapsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(VENUE.mapsQuery)}`;

// Copy for the scrolling invitation (index.html), top to bottom.
export const INVITE = {
  welcome: {
    tag: "Flight M&P \u00a0·\u00a0 Now Boarding",
    title: "Welcome aboard",
    lead: "You are invited to the wedding of",
  },
  // Bouncing pill pinned to the bottom of the screen: shown at the very top,
  // hidden while scrolling, and back at the end as a link to the RSVP page.
  cue: { start: "Scroll to take off", end: "RSVP now", endHref: "rsvp.html" },
  captain: {
    blessing: "॥ श्री गणेशाय नमः ॥",
    tag: "A note to our passengers",
    // each line is its own paragraph
    lead: [
      "Ladies and gentlemen,",
      "We are delighted to embark on our greatest adventure yet.",
      "Your presence would make this journey even more special as we celebrate the wedding of",
    ],
    joiner: "with",
  },
  destination: { tag: "Destination", note: "All celebrations take place here", button: "Get directions" },
  countdown: {
    tag: "Departure in",
    units: ["Days", "Hrs", "Min", "Sec"],
    note: "So fasten your seatbelts, bring your smiles and get ready for a celebration to remember!",
  },
  final: { tag: "Landed safely", note: "…into forever. We can’t wait to have you on board!" },
};

// Top menu, shared by every page.
// title = browser-tab title for that page.
export const NAV = [
  { href: "index.html", label: "Invite", title: "Manu & Pranav · Welcome Aboard" },
  { href: "story.html", label: "Our Story", title: "Our Story · Manu & Pranav" },
  { href: "events.html", label: "Events", title: "Events · Manu & Pranav" },
  { href: "travel.html", label: "Travel", title: "How to get there · Manu & Pranav" },
  { href: "rsvp.html", label: "RSVP", title: "RSVP · Manu & Pranav" },
];

// Link preview (WhatsApp, iMessage…) and search description. Written into the
// HTML <head> by `node tools/release.mjs`, because previews can't run JavaScript.
export const SHARE = {
  description: "Welcome aboard! You are invited to the wedding of Manu & Pranav · 22–24 January 2027 · Suraburdi Meadows, Nagpur",
  title: "Welcome aboard! Manu & Pranav are getting married",
  text: "22–24 January 2027 · Suraburdi Meadows, Nagpur. Tap to board.",
  // Where the site lives (link previews need the full address). End with "/".
  url: "https://pranavmanu-takeoff-2027.in/",
  image: "assets/scene/share-preview.jpg",
};
