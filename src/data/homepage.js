/**
 * Editable homepage content (hero + brand intro).
 * Stored in the DataContext store and editable in /admin.
 */
export const defaultHomepage = {
  hero: {
    image: "/images/hero.jpg",
    eyebrow: "Handmade Candle Studio",
    heading: "Handmade Decorative Candles",
    description:
      "Handcrafted candles that bring warmth, beauty and a personal touch to every special occasion.",
  },
  brandIntro: {
    title: " with Love. Crafted to Shine.",
    paragraphs: [
      "Dream Shine Candles began with a simple love for warm light and handmade things. Every candle in our studio is poured, finished and packed by hand — no two are ever exactly alike.",
      "From birthdays and weddings to quiet Sunday mornings, we craft candles that make moments feel personal: customised names and messages, curated gift hampers, and designs you won't find in a store aisle.",
      "Handcrafted with Love, Designed to Glow — it's not just our tagline, it's how we work.",
    ],
    image: "/images/lifestyle.jpg",
  },
  featuredCategoryIds: [
    "flower",
    "celebration",
    "festival",
    "home-fragrance",
    "jar",
    "gift",
  ],
};
