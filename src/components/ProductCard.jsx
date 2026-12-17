import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { useMessaging, buildProductEnquiryMessage } from "../utils/messaging";
import { getProductPrice } from "../utils/format";
import WhatsAppGlyph from "./WhatsAppGlyph";

/** Product grid card — image, name + price in same row, add-to-cart. */
export default function ProductCard({ product }) {
  const { getCategory, business } = useConfig();
  const { addItem } = useCart();
  const { showToast, openCart } = useUI();
  const { whatsappConfigured, orderOnWhatsApp } = useMessaging();
  const category = getCategory(product.category);
  const image = product.images?.[0] || "/images/cat-scented.jpg";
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

  return (
    <article className="group flex h-full flex-col border border-brown/10 bg-white/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
      <Link to={`/product/${product.id}`} className="relative block overflow-hidden" aria-label={`View details for ${product.name}`}>
        <img
          src={image}
          alt={`${product.name} — handmade ${category?.name || "candle"} by Dream Shine Candles`}
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        {displayPrice != null && (
          <div className="absolute right-0 top-0 m-2.5 bg-white/95 px-3 py-1.5 shadow-sm">
            <span className="font-sans text-[14px] font-medium text-espresso">
              ₹{displayPrice}
            </span>

          </div>
        )}
        <div className="absolute left-0 top-0 flex flex-col gap-1.5 p-2.5">
          {product.bestSeller && (
            <span className="bg-espresso/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
              Best Seller
            </span>
          )}
          {product.isNew && (
            <span className="bg-caramel px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
              New
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        {/* Name + price on same row */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[17px] leading-snug text-espresso">
            <Link to={`/product/${product.id}`} className="transition hover:text-caramel-dark">
              {product.name}
            </Link>
          </h3>



        </div>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-brown/80">
          {product.shortDescription}
        </p>
        <div className="mt-auto pt-3">
          <button onClick={handleAddToCart} className="btn-primary w-full !px-3 !py-2" aria-label={`Add ${product.name} to cart`}>
            <ShoppingBag className="h-3.5 w-3.5" /> Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
