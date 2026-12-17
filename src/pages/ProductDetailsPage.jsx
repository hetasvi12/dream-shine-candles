import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ChevronRight,
  Copy,
  Instagram,
  Minus,
  Plus,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { usePageMeta } from "../hooks/usePageMeta";
import { useMessaging, buildProductEnquiryMessage, copyToClipboard } from "../utils/messaging";
import { getProductPrice } from "../utils/format";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import Lightbox from "../components/Lightbox";
import PlaceOrderModal from "../components/PlaceOrderModal";
import EmptyState, { EmptyStateAction } from "../components/EmptyState";
import WhatsAppGlyph from "../components/WhatsAppGlyph";
import Reveal from "../components/Reveal";

/** Product details — options, personalization, order/enquiry actions. No prices. */
export default function ProductDetailsPage() {
  const { id } = useParams();
  const { getProduct, getCategory, products, business } = useConfig();
  const { addItem } = useCart();
  const { showToast, openCart } = useUI();
  const { whatsappConfigured, orderOnWhatsApp, openInstagram, openInstagramDm } = useMessaging();

  const product = getProduct(id);
  usePageMeta(
    product ? product.name : "Product not found",
    product ? `${product.name} — ${product.shortDescription}. Handmade by Dream Shine Candles. Enquire on WhatsApp or Instagram.` : undefined
  );

  const [imageIndex, setImageIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [fragrance, setFragrance] = useState(null);
  const [colour, setColour] = useState(null);
  const [size, setSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [personalization, setPersonalization] = useState("");
  const [orderOpen, setOrderOpen] = useState(false);

  const selFragrance = product?.fragrances?.includes(fragrance) ? fragrance : (product?.fragrances?.[0] ?? null);
  const selColour = colour ?? product?.colours?.[0]?.name ?? null;
  const selSize = product?.sizes?.includes(size) ? size : (product?.sizes?.[0] ?? null);
  const displayPrice = getProductPrice(product, selSize);

  const related = useMemo(() => {
    if (!product) return [];
    const same = products.filter((p) => p.category === product.category && p.id !== product.id && p.visible !== false);
    const fill = products.filter((p) => p.id !== product.id && p.bestSeller && p.visible !== false && !same.includes(p));
    return [...same, ...fill].slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <div className="container-x py-28">
        <EmptyState
          title="Candle not found"
          message="This design may have been renamed or removed. Explore our collections to find something beautiful."
          action={<EmptyStateAction to="/collections">Browse Collections</EmptyStateAction>}
        />
      </div>
    );
  }

  const category = getCategory(product.category);
  const images = product.images?.length ? product.images : ["/images/cat-scented.jpg"];

  const buildLine = () => ({
    productId: product.id,
    name: product.name,
    image: images[0],
    fragrance: selFragrance || "",
    colour: selColour || "",
    size: selSize || "",
    personalization: product.personalizable ? personalization.trim() : undefined,
    quantity,
  });

  const handleAddToCart = () => {
    if (product.personalizable && !personalization.trim()) {
      showToast("Add a short personalization note (or leave it for us to suggest) — you can edit it in the cart.", "error");
      return;
    }
    addItem(buildLine());
    showToast(`${product.name} added to your selection.`);
    openCart();
  };

  const handleWhatsAppEnquiry = () => {
    if (!whatsappConfigured) {
      showToast(`Our WhatsApp number isn't set up yet — please DM us on Instagram @${business.instagramUsername} instead.`, "error");
      return;
    }
    orderOnWhatsApp(
      buildProductEnquiryMessage(product, {
        fragrance: selFragrance,
        colour: selColour,
        size: selSize,
        quantity,
        personalization: product.personalizable ? personalization : "",
      })
    );
  };

  const handleInstagramEnquiry = async () => {
    const msg = buildProductEnquiryMessage(product, {
      fragrance: selFragrance,
      colour: selColour,
      size: selSize,
      quantity,
      personalization: product.personalizable ? personalization : "",
    });
    try {
      await copyToClipboard(msg);
      showToast("Enquiry copied — paste it into our Instagram DM.");
    } catch {
      showToast("Could not copy automatically — please type your enquiry in the DM.", "error");
    }
    openInstagramDm();
  };

  return (
    <>
      <div className="container-x pt-28 sm:pt-32">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-brown/60">
          <Link to="/" className="transition hover:text-espresso">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/collections" className="transition hover:text-espresso">Collections</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to={`/collections?cat=${product.category}`} className="transition hover:text-espresso">
            {category?.name}
          </Link>
        </nav>
      </div>

      <section className="container-x grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        {/* Gallery */}
        <Reveal>
          <div className="flex flex-col-reverse gap-4 sm:flex-row">
            {/* Thumbnails */}
            <div className="flex gap-3 sm:flex-col">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  onClick={() => setImageIndex(i)}
                  className={`h-20 w-20 shrink-0 overflow-hidden border transition ${i === imageIndex ? "border-gold" : "border-brown/15 hover:border-caramel"
                    }`}
                  aria-label={`View image ${i + 1} of ${product.name}`}
                  aria-pressed={i === imageIndex}
                >
                  <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
            {/* Main image */}
            <button
              className="group relative flex-1 overflow-hidden border border-brown/10"
              onClick={() => setZoomOpen(true)}
              aria-label="Zoom image"
            >
              <img
                src={images[imageIndex]}
                alt={`${product.name} — handmade ${category?.name || "candle"} by Dream Shine Candles`}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-3 right-3 bg-espresso/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-ivory opacity-0 transition group-hover:opacity-100">
                Click to zoom
              </span>
              <div className="absolute left-0 top-0 flex flex-col gap-1.5 p-3">
                {product.bestSeller && (
                  <span className="bg-espresso/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">Best Seller</span>
                )}
                {product.isNew && (
                  <span className="bg-caramel px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">New</span>
                )}
              </div>
            </button>
          </div>
        </Reveal>

        {/* Info */}
        <Reveal delay={0.1}>
          <p className="eyebrow">{category?.name || "Collection"}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-espresso sm:text-5xl">{product.name}</h1>
          {displayPrice != null && (
            <p className="mt-2 font-['Poppins'] text-xl font-medium text-espresso">
              ₹{displayPrice}
            </p>
          )}

          <p className="mt-4 text-[15px] leading-relaxed text-brown/85">
            {product.description}
          </p>

          {/* Fragrance */}
          {product.fragrances?.length > 0 && (
            <OptionGroup label="Fragrance">
              <div className="flex flex-wrap gap-2">
                {product.fragrances.map((f) => (
                  <button key={f} onClick={() => setFragrance(f)} aria-pressed={selFragrance === f}
                    className={`chip ${selFragrance === f ? "border-brown bg-brown text-ivory" : "border-brown/25 bg-white/70 text-brown hover:border-brown"}`}>
                    {f}
                  </button>
                ))}
              </div>
            </OptionGroup>
          )}

          {/* Colour swatches */}
          {product.colours?.length > 0 && (
            <OptionGroup label="Colour">
              <div className="flex flex-wrap gap-3">
                {product.colours.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColour(c.name)}
                    aria-pressed={selColour === c.name}
                    className={`group flex items-center gap-2 border px-3 py-2 text-xs transition ${selColour === c.name ? "border-brown bg-brown text-ivory" : "border-brown/25 bg-white/70 text-brown hover:border-brown"
                      }`}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-brown/30 shadow-inner"
                      style={{ backgroundColor: c.hex }}
                      aria-hidden="true"
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </OptionGroup>
          )}

          {/* Sizes */}
          {product.sizes?.length > 0 && (
            <OptionGroup label="Size">
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} onClick={() => setSize(s)} aria-pressed={selSize === s}
                    className={`chip ${selSize === s ? "border-brown bg-brown text-ivory" : "border-brown/25 bg-white/70 text-brown hover:border-brown"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </OptionGroup>
          )}

          {/* Personalization */}
          {/* {product.personalizable && (
            <OptionGroup label="Personalization">
              <textarea
                value={personalization}
                onChange={(e) => setPersonalization(e.target.value.slice(0, 180))}
                rows={3}
                className="input resize-none"
                placeholder="Name, message or date to add on the candle (max 180 characters)…"
                aria-label="Personalization message"
              />
              <p className="mt-1.5 text-[11px] text-brown/60">{personalization.length}/180 characters</p>
            </OptionGroup>
          )} */}

          {/* Quantity + actions */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-brown/25 bg-white/70">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3 text-brown transition hover:bg-beige/50 disabled:opacity-30" disabled={quantity <= 1} aria-label="Decrease quantity">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center font-medium text-espresso" aria-live="polite">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(99, q + 1))} className="p-3 text-brown transition hover:bg-beige/50" aria-label="Increase quantity">
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <button onClick={handleAddToCart} className="btn-primary flex-1 sm:flex-none sm:px-8">
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </button>
            {/* <button onClick={() => setOrderOpen(true)} className="btn-caramel flex-1 sm:flex-none sm:px-8">
              <Zap className="h-4 w-4" /> Order Now
            </button> */}
          </div>

          {/* Enquiry row */}
          {/* <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={handleWhatsAppEnquiry} className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#128C4A] transition hover:text-[#0e6e39]">
              <WhatsAppGlyph className="h-4 w-4" /> Enquire on WhatsApp
            </button>
            <button onClick={handleInstagramEnquiry} className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-caramel-dark transition hover:text-espresso">
              <Instagram className="h-4 w-4" /> Message on Instagram
            </button>
          </div> */}

          {/* Pricing note */}

        </Reveal>
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section className="bg-cream/70 py-16 lg:py-20">
          <div className="container-x">
            <SectionHeading
              eyebrow="You May Also Love"
              title="Related Candles"
              align="left"
            />
            <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {zoomOpen && (
        <Lightbox
          images={images}
          index={imageIndex}
          alt={`${product.name} — handmade candle by Dream Shine Candles`}
          onClose={() => setZoomOpen(false)}
        />
      )}

      <PlaceOrderModal
        open={orderOpen}
        onClose={() => setOrderOpen(false)}
        items={[buildLine()]}
        clearOnComplete={false}
      />
    </>
  );
}

function OptionGroup({ label, children }) {
  return (
    <div className="mt-6">
      <p className="label">{label}</p>
      {children}
    </div>
  );
}
