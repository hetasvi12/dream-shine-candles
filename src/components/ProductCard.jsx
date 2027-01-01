import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { getProductPrice } from "../utils/format";

const ease = [0.22, 1, 0.36, 1];

/**
 * Product card — same style as the homepage category cards:
 *   • double border frame (outer card + thin gold inner line)
 *   • photo reveals BOTTOM → TOP with a gold line when it scrolls into view
 *     (pass `index` so cards in a row reveal one after another)
 *   • left-aligned text: category, name, short description
 *   • price at the bottom, above Add to Cart
 *   • products with 2+ photos switch photos automatically
 * Cart / price / badge logic is unchanged.
 */
export default function ProductCard({ product, index = 0 }) {
  const { getCategory } = useConfig();
  const { addItem } = useCart();
  const { showToast, openCart } = useUI();
  const reduceMotion = useReducedMotion();
  const category = getCategory(product.category);
  const photos = product.images?.length ? product.images : ["/images/cat-scented.jpg"];
  const image = photos[0];
  const [loaded, setLoaded] = useState(false);

  // Products with 2+ photos switch photos automatically (like Urbio).
  // Pauses while the mouse is over the card. Cards are slightly out of step
  // with each other (index), so they don't all change at the same moment.
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (photos.length < 2 || paused || reduceMotion) return;
    const t = setTimeout(() => setSlide((n) => (n + 1) % photos.length), 3500 + (index % 4) * 450);
    return () => clearTimeout(t);
  }, [slide, paused, photos.length, index, reduceMotion]);
  const displayPrice = getProductPrice(product);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      image,
      fragrance: product.fragrances?.[0] || "",
      colour: product.colours?.[0]?.name || "",
      size: product.sizes?.[0] || "",
      personalization: product.personalizable ? "" : undefined,
      quantity: 1,
    });
    showToast(`${product.name} added to your selection.`);
    openCart();
  };

  // Animation steps. The scroll trigger sits on the always-visible frame;
  // "show" flows down to the photo, the gold line and the text.
  const delay = 0.12 * index;
  const photo = {
    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.1, delay, ease } },
  };
  const line = {
    hidden: { top: "100%", opacity: 1 },
    show: {
      top: "0%",
      opacity: [1, 1, 0],
      transition: { duration: 1.1, delay, ease, opacity: { duration: 1.3, delay, times: [0, 0.85, 1] } },
    },
  };
  const text = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, delay: delay + 0.6, ease } },
  };

  return (
    <article className="group h-full border border-brown/10 bg-ivory p-1.5 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
      {/* inner thin frame — this is the scroll trigger */}
      <motion.div
        className="flex h-full flex-col border border-gold/35 p-2"
        initial={reduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        {/* Photo */}
        <div className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Link
            to={`/product/${product.id}`}
            className="relative block overflow-hidden bg-cream"
            aria-label={`View details for ${product.name}`}
          >
            <motion.div variants={photo} className="relative aspect-square overflow-hidden">
              {/* soft shimmer while the photo is still loading */}
              {!loaded && (
                <span className="absolute inset-0 animate-pulse bg-gradient-to-br from-beige/50 via-cream to-beige/50" aria-hidden="true" />
              )}

              {/* all photos stacked; the current one is visible, the others fade out */}
              {photos.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={i === 0 ? `${product.name} — handmade ${category?.name || "candle"} by Dream Shine Candles` : ""}
                  aria-hidden={i === 0 ? undefined : "true"}
                  loading={i === 0 ? undefined : "lazy"}
                  onLoad={i === 0 ? () => setLoaded(true) : undefined}
                  onError={i === 0 ? () => setLoaded(true) : undefined}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${i === slide && loaded ? "opacity-100" : "opacity-0"
                    }`}
                />
              ))}
            </motion.div>

            {/* gold line that travels up with the reveal edge */}
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                variants={line}
                className="pointer-events-none absolute inset-x-0 h-[2px] bg-gold shadow-[0_0_12px_rgba(192,162,93,0.8)]"
              />
            )}

            {/* Badges */}
            <div className="absolute left-0 top-0 flex flex-col gap-1.5 p-2">
              {product.bestSeller && (
                <span className="bg-espresso/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold">
                  Best Seller
                </span>
              )}
              {product.isNew && (
                <span className="bg-ivory/95 px-2.5 py-1 font-display text-[11px] italic text-caramel-dark">
                  New
                </span>
              )}
            </div>

          </Link>

        </div>

        {/* Text — left aligned */}
        <motion.div variants={text} className="flex flex-1 flex-col items-start px-1 pt-4 text-left">
          {category?.name && (
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-caramel">{category.name}</p>
          )}
          <h3 className="mt-1 font-display text-[17px] leading-snug text-espresso sm:text-lg">
            <Link to={`/product/${product.id}`} className="transition hover:text-caramel-dark">
              {product.name}
            </Link>
          </h3>

          {product.shortDescription && (
            <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-snug text-brown/75">
              {product.shortDescription}
            </p>
          )}

          {/* Price + button at the bottom */}
          <div className="mt-auto w-full pt-4">
            {displayPrice != null && (
              <p className="mb-3 font-sans text-[15px] font-semibold text-espresso">₹{displayPrice}</p>
            )}
            <button
              onClick={handleAddToCart}
              className="btn-primary w-full !px-3 !py-2"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
            </button>
          </div>
        </motion.div>
      </motion.div>
    </article>
  );
}