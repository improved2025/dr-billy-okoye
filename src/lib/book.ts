// Everything about the book lives here. Edit this file to add store links,
// prices, endorsements, or an excerpt. The page updates itself.

export type BookFormat = {
  name: string;
  detail: string;
  /** Store link. Leave null until the pre-order link is live; the card shows "Coming soon". */
  url: string | null;
  /** Leave null to hide the price. Example: "$24.99" */
  price: string | null;
  /** Retailer name shown under the button, e.g. "Amazon". Optional. */
  store?: string;
};

export type Endorsement = {
  quote: string;
  name: string;
  title: string;
};

export const BOOK = {
  slug: "ambition-to-assets",
  title: "From Ambition to Assets",
  subtitle:
    "How to Build Wealth Through Entrepreneurship, Real Estate, and Strategic Relationships",
  author: "Dr. Billy Okoye, GRI",
  cover: "/images/book/ambition-to-assets-cover.jpg",
  ogImage: "/images/book/ambition-to-assets-og.jpg",

  // Release: Sunday, February 7, 2027, midnight Eastern.
  releaseISO: "2027-02-07T00:00:00-05:00",
  releaseLabel: "Sunday, February 7, 2027",

  description: [
    "From Ambition to Assets follows Dr. Billy Okoye from his father's motor spare parts shop in Umuahia, Nigeria, to building a real estate brokerage, property management, construction and solar businesses in America.",
    "Part story, part practical guide, it shows aspiring entrepreneurs and investors how to turn earned income into lasting assets, avoid costly mistakes, and prepare the next generation to keep what they build.",
  ],

  // Three takeaways, taken directly from the description.
  pillars: [
    {
      title: "Turn income into assets",
      body: "How earned income becomes property, businesses, and wealth that lasts.",
    },
    {
      title: "Avoid costly mistakes",
      body: "The traps that stall entrepreneurs and investors, and how to see them coming.",
    },
    {
      title: "Keep what you build",
      body: "Preparing the next generation to hold on to what you worked for.",
    },
  ],

  formats: [
    { name: "Hardcover", detail: "Hardcover edition", url: null, price: null },
    { name: "Paperback", detail: "Softcover edition", url: null, price: null },
    { name: "Kindle", detail: "Amazon Kindle", url: null, price: null },
    { name: "eBook", detail: "For other e-readers", url: null, price: null },
    { name: "Audiobook", detail: "Listen anywhere", url: null, price: null },
  ] as BookFormat[],

  // Add only real endorsements, with permission. The section stays hidden while empty.
  endorsements: [] as Endorsement[],

  // Optional short excerpt. The section stays hidden while empty.
  excerpt: [] as string[],

  // Launch event. RSVPs go to Evite. Set time/venue to show them; leave null to hide.
  launch: {
    rsvpUrl: "https://evite.me/ZhDc1WxqZB",
    title: "The Book Launch",
    dateLabel: "Sunday, February 7, 2027",
    time: null as string | null, // e.g. "4:00 PM to 7:00 PM"
    venue: null as string | null, // e.g. "The Hotel Name"
    city: null as string | null, // e.g. "Largo, Maryland"
  },

  authorBio: [
    "Dr. Billy Okoye is the Principal Broker and Owner of Sold 100 Real Estate Inc. and has worked in real estate since 2004. His companies span brokerage, property management, construction, and solar energy.",
    "He serves as Vice Chair of the Prince George's County Planning Board (M-NCPPC) and as an Honorary Commander at Joint Base Anacostia-Bolling.",
    "He and his wife, Matene, live in Maryland with their family, and he mentors the next generation of entrepreneurs and investors.",
  ],
  authorPhoto: "/images/bio pic.jpeg",
};
