import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Instagram,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Zap,
} from "lucide-react";
import { useCart } from "../context/useCart";
import { usePageMeta } from "../hooks/usePageMeta";
import PlaceOrderModal from "../components/PlaceOrderModal";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState, { EmptyStateAction } from "../components/EmptyState";
import WhatsAppGlyph from "../components/WhatsAppGlyph";
import { useMessaging, buildOrderMessage } from "../utils/messaging";
import { useConfig } from "../context/useConfig";
import { itemCountLabel } from "../utils/format";

/** Full cart page — options, quantities and the Place Order enquiry modal. */
export default function CartPage() {
  usePageMeta(
    "Your Cart",
    "Review your selected handmade candles and place your order enquiry via WhatsApp or Instagram."
  );
  const { cart, increment, decrement, removeItem, clearCart } = useCart();
  const { business } = useConfig();
  const { whatsappConfigured } = useMessaging();
  const [orderOpen, setOrderOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const itemCount = cart.reduce((s, it) => s + it.quantity, 0);

  const directWhatsApp = async () => {
    const message = buildOrderMessage(cart, {});
    if (!whatsappConfigured) {
      window.alert(
        `Our WhatsApp number isn't set up yet.\n${business.whatsappDisplayHint}\n\nUse "Place Order" to send via Instagram instead.`
      );
      return;
    }
    window.open(`https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  // Opens our Instagram chat with the order filled in (like WhatsApp) — no copying.
  // Instagram doesn't officially support pre-filled text, so on some phones
  // the message box may open empty.
  const directInstagram = () => {
    const message = buildOrderMessage(cart, {});
    const username = (business.instagramUsername || "").replace(/^@/, "");
    const dmUrl = username
      ? `https://ig.me/m/${username}?text=${encodeURIComponent(message)}`
      : business.instagramUrl;
    window.open(dmUrl, "_blank", "noopener,noreferrer");
  };

  if (cart.length === 0) {
    return (
      <div className="container-x py-24 lg:py-32">
        <EmptyState
          title="Your cart is empty"
          message="Browse our collections or design a customised candle — your selections will appear here."
          action={
            <>
              <EmptyStateAction to="/collections">Continue Exploring</EmptyStateAction>
              {/* <EmptyStateAction to="/custom-candle">Customize Your Candle</EmptyStateAction> */}
            </>
          }
        />
      </div>
    );
  }

  return (
    <div className="container-x py-28 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Your Selection</p>
          <h1 className="mt-2 font-display text-4xl text-espresso sm:text-5xl">Shopping Cart</h1>
          <p className="mt-3 text-sm text-brown/75">
            {itemCountLabel(itemCount)} · pricing and delivery are confirmed personally on WhatsApp or
            Instagram.
          </p>
        </div>
        <button
          onClick={() => setConfirmClear(true)}
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-brown/60 underline underline-offset-4 transition hover:text-red-800"
        >
          <Trash2 className="h-3.5 w-3.5" /> Clear Cart
        </button>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
        {/* Items */}
        <ul className="divide-y divide-brown/10 border-y border-brown/10">
          {cart.map((item) => (
            <li key={item.lineId} className="flex gap-4 py-6 sm:gap-6">
              <Link to={`/product/${item.productId}`} className="shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 border border-brown/10 object-cover sm:h-28 sm:w-28"
                  loading="lazy"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg text-espresso">
                      <Link to={`/product/${item.productId}`} className="transition hover:text-caramel-dark">
                        {item.name}
                      </Link>
                    </h2>
                    <ul className="mt-1.5 space-y-0.5 text-[12px] text-brown/75">
                      {item.fragrance && <li><span className="text-brown/50">Fragrance:</span> {item.fragrance}</li>}
                      {item.colour && <li><span className="text-brown/50">Colour:</span> {item.colour}</li>}
                      {item.size && <li><span className="text-brown/50">Size:</span> {item.size}</li>}
                      {item.personalization && (
                        <li className="italic text-caramel-dark">
                          <span className="not-italic text-brown/50">Message: </span>“{item.personalization}”
                        </li>
                      )}
                      {item.notes && <li className="text-brown/60">{item.notes}</li>}
                    </ul>
                  </div>
                  <button
                    onClick={() => removeItem(item.lineId)}
                    aria-label={`Remove ${item.name}`}
                    className="p-1.5 text-brown/50 transition hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center border border-brown/25 bg-white/70">
                    <button onClick={() => decrement(item.lineId)} disabled={item.quantity <= 1}
                      className="p-2.5 text-brown transition hover:bg-beige/50 disabled:opacity-30" aria-label="Decrease quantity">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-medium text-espresso" aria-live="polite">{item.quantity}</span>
                    <button onClick={() => increment(item.lineId)} className="p-2.5 text-brown transition hover:bg-beige/50" aria-label="Increase quantity">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {item.isCustom && (
                    <span className="text-[10px] uppercase tracking-[0.18em] text-caramel-dark">Custom design</span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="h-fit border border-brown/15 bg-white/80 p-7 shadow-soft lg:sticky lg:top-28">
          <h2 className="font-display text-2xl text-espresso">Order Summary</h2>
          <p className="mt-3 text-[13px] leading-relaxed text-brown/80">
            {itemCountLabel(itemCount)} selected. When you place your order, we'll continue the
            conversation on WhatsApp or Instagram to confirm availability, pricing, delivery and
            payment — nothing is charged on this website.
          </p>
          {/* <button onClick={() => setOrderOpen(true)} className="btn-caramel mt-6 w-full">
            <Zap className="h-4 w-4" /> Place Order
          </button> */}
          <div className="mt-3 grid grid-cols-1 gap-2.5">
            <button onClick={directWhatsApp} className="btn-outline w-full">
              <WhatsAppGlyph className="h-4 w-4" /> Send via WhatsApp
            </button>
            <button onClick={directInstagram} className="btn-outline w-full">
              <Instagram className="h-4 w-4" /> Send via Instagram
            </button>
          </div>
          <Link to="/collections" className="mt-6 flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-caramel-dark transition hover:text-espresso">
            Continue Exploring <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>

      <PlaceOrderModal open={orderOpen} onClose={() => setOrderOpen(false)} items={cart} clearOnComplete />
      <ConfirmDialog
        open={confirmClear}
        title="Clear your cart?"
        message="This removes every selected candle and customisation from your cart."
        confirmLabel="Clear Cart"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearCart();
          setConfirmClear(false);
        }}
      />
    </div>
  );
}