// ─────────────────────────────────────────────────────────────
//  CONTENT for the Story, Travel and RSVP pages.
//  Text in [brackets] is a placeholder still waiting for real details.
// ─────────────────────────────────────────────────────────────

export const STORY = {
  kicker: "The flight log",
  title: "Our Story",
  sub: "How Manu & Pranav found each other",
  // photo: put an image in assets/story/ and write its file name, e.g. "first-date.jpg"
  // focus: which part of the photo to keep when it's cropped ("50% 30%" = centre, upper third)
  // ratio: photo shape, "4/5" tall (default) or "4/3" for wide shots
  chapters: [
    { when: "Met", title: "A slightly chaotic beginning", photo: "met.webp", focus: "50% 40%",
      text: "Set up by an overly invested mutual friend, their first proper meeting was on a shared ride to the airport. They were running late, Manu was getting anxious, and Pranav somehow managed to calm her down with ease. Little did she know that her calm in the chaos would become her favourite travel companion." },
    { when: "Falling", title: "Different in many ways, perfect in their own little ways", photo: "falling.webp", ratio: "4/3", focus: "50% 50%",
      parts: [
        { heading: "Pranav's version", text: "Life with Manu has brought a quiet sense of peace to Pranav’s world. Together, they strike an effortless balance, complementing each other in every way. Pranav loves how understanding she is—which he is convinced is the only reason she laughs at 90% of his jokes, and loves her enthusiasm for trying new things. Still, between us, the real moment Pranav fell for Manu was the day she finally popped up on his Strava feed. (Yes, he made her join.)" },
        { heading: "Manu's version", text: "Manu, on the other hand, fell for how effortlessly Pranav could make her laugh, even when things were far from going to plan. His ability to adapt to almost anything (a useful skill, given how fixed she can be!), emotional maturity and knack for keeping things light made her realise that life was simply more fun with him around." },
      ] },
    { when: "The question", title: "Sunrise above the clouds", photo: "proposal.webp", focus: "50% 70%",
      text: "If there's one thing Pranav loves, it's an adventure, even if it means throwing the schedule (and Manu's sleep routine) out the window! During their Vietnam trip, he convinced her to take a detour to the little town of Da Lat, only to wake her up at an ungodly hour for a hike in the dark. The mission? Catch the sunrise above the clouds. Despite the sleep deprivation and questionable timing, the view was magical, and Manu said yes before the sun had even fully risen. Turns out, some adventures are worth waking up for!" },
    { when: "Landing · 24 January 2027", title: "Forever begins",
      text: "Manu & Pranav tie the knot at Suraburdi Meadows, Nagpur, with the people they love most around them." },
  ],
};

export const TRAVEL = {
  kicker: "Flight information",
  title: "How to get there",
  sub: "All routes lead to Suraburdi Meadows, Nagpur, even the ones you run or cycle.",
  sections: [
    { kicker: "Destination", heading: "Suraburdi Meadows",
      text: "A lakeside resort on the Nagpur–Amravati highway, about 13 km from Nagpur city. All celebrations happen here.",
      button: "Open in Google Maps", maps: true },
    { kicker: "Feeling sporty?", heading: "Walk, run or bike in",
      text: "You can also walk, run or bike to the venue. We'll be sure to give you a Kudos.",
      footnote: "Remember: if it's not on Strava, it didn't happen.",
      // a link with an empty href is hidden until it's filled in
      links: [
        { label: "Pranav's Strava", href: "https://www.strava.com/athletes/13528231", style: "activity" },
        { label: "Manu's Strava", href: "https://www.strava.com/athletes/140738369", style: "activity" },
      ] },
    { kicker: "By air", heading: "Dr. Babasaheb Ambedkar International Airport (NAG)",
      text: "Nagpur's airport is in Sonegaon, about 8 km southwest of the city centre, with direct flights from most major Indian cities. From the airport, take a cab to the venue." },
    { kicker: "By train", heading: "Nagpur Junction (NGP)",
      text: "The city's main railway station, well connected across India. Cabs and autos are available outside the station." },
    { kicker: "Need help?", heading: "Travel desk",
      text: "For pickups, directions or any travel questions, reach Sanket on 8600001921.",
      button: "Call Sanket", href: "tel:+918600001921" },
  ],
};

export const RSVP = {
  kicker: "Check-in counter",
  title: "RSVP",
  deadline: "20th December",
  // Google Sheet that receives replies: paste the Apps Script "Web app" URL here
  // (setup steps are at the top of tools/rsvp-sheet.gs)
  sheetUrl: "https://script.google.com/macros/s/AKfycbx4Qam-EVuSOdLuWKYpq2T3Kgc4BjCAmjCX-xpC07yk96TqUS58I35ht3L_xspwhxr5/exec",
  // Column headings in the Google Sheet (each event also gets its own Yes/No column)
  columns: { name: "Name", phone: "Phone", coming: "Coming", guests: "Guests", note: "Note" },
  labels: {
    name: "Your name(s)", namePlaceholder: "e.g. Riya & Arjun Sharma",
    phone: "Phone number (so we can coordinate)", phonePlaceholder: "e.g. +91 98123 45678",
    coming: "Will you be boarding?", yes: "Yes, joyfully!", no: "Sadly, can't make it",
    guests: "Number of guests", events: "Which events?",
    note: "A note for the couple (optional)",
    send: "Send RSVP", sending: "Sending…", sent: "RSVP sent", sendDisabled: "RSVP opens soon",
    done: "Thank you! Your RSVP is in. We'll be in touch on your phone to coordinate.",
    failed: "Something went wrong. Please try again in a moment.",
    todo: "Paste the Google Sheet web-app URL into js/config/pages.js → RSVP.sheetUrl (see tools/rsvp-sheet.gs).",
  },
  maxGuests: 10,
};
