import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

// Short line under each round category. Add `tagline` to a category in
// src/data/categories.js to override these.
const SHORT_LINES = {
  flower: "Fresh & romantic",
  celebration: "For every celebration",
  festival: "Festive glow",
  "home-fragrance": "Warm & cosy",
  jar: "Elegant & long-lasting",
  gift: "Perfect for gifting",
};

/**
 * Image-forward category card, links to its collection.
 *
 * compact → round style for the homepage category row:
 *   circular photo with a gold ring, name in small caps, a short line underneath,
 *   fades in one after another (pass `index` for the stagger)
 */
export default function CategoryCard({ category, large = false, compact = false }) {
  // Compact = round style for the homepage category row:
  // circular photo with a thin gold ring, name in small caps, one short line underneath.
  if (compact) {
    const subtitle = category.tagline || SHORT_LINES[category.id] || "";
    return (
      <Link
        to={`/collections?cat=${category.id}`}
        className="group flex flex-col items-center text-center"
        aria-label={`Explore ${category.name}`}
      >
        <div className="w-full">
          {/* thin gold ring around the circle */}
          <div className="mx-auto aspect-square w-full max-w-[150px] rounded-full border border-gold/40 p-1.5 transition-colors duration-300 group-hover:border-caramel">
            <div className="h-full w-full overflow-hidden rounded-full bg-cream shadow-soft">
              <img
                src={category.image}
                alt={`${category.name} — handmade candles by Dream Shine Candles`}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          </div>

          <h3 className="mt-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-espresso transition-colors group-hover:text-caramel-dark">
            {category.name}
          </h3>
          {subtitle && <p className="mt-1 text-[12px] text-brown/65">{subtitle}</p>}
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/collections?cat=${category.id}`}
      className={`group relative block overflow-hidden ${large ? "sm:row-span-2" : ""}`}
      aria-label={`Explore ${category.name}`}
    >
      <img
        src={category.image}
        alt={`${category.name} — handmade candles by Dream Shine Candles`}
        className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent transition-opacity duration-500 group-hover:from-espresso/95" />

      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
        <h3 className="font-display text-xl text-ivory sm:text-2xl">{category.name}</h3>
        <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-beige/85">
          {category.description}
        </p>
        <span className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
          Explore Collection
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}