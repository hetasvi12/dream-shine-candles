import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

/** Image-forward category card with hover zoom, links to its collection. */
export default function CategoryCard({ category, large = false }) {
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
