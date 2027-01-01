import { Link } from "react-router-dom";
import { Instagram, PackageSearch } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { usePageMeta } from "../hooks/usePageMeta";
import { useMessaging, buildOrderMessage } from "../utils/messaging";
import { formatDateTime, itemCountLabel } from "../utils/format";
import PageBanner from "../components/PageBanner";
import EmptyState, { EmptyStateAction } from "../components/EmptyState";
import Reveal from "../components/Reveal";
import ConfirmDialog from "../components/ConfirmDialog";
import { useState } from "react";
import WhatsAppGlyph from "../components/WhatsAppGlyph";

/**
 * My Enquiries — local enquiry history (frontend-only).
 * Shows the enquiry reference, items and contact method; final order status
 * is always confirmed by the business on WhatsApp or Instagram.
 */
export default function MyEnquiriesPage() {
  usePageMeta(
    "My Enquiries",
    "View your locally saved Dream Shine Candles order enquiries and their references."
  );
  const { enquiries, dispatch } = useConfig();
  const { addItem } = useCart();
  const { showToast } = useUI();
  const { whatsappConfigured, orderOnWhatsApp, openInstagramDm } = useMessaging();
  const [confirmClear, setConfirmClear] = useState(false);

  const resend = (enquiry) => {
    const items = enquiry.items.map((it) => ({ ...it, quantity: it.quantity || 1 }));
    const message = buildOrderMessage(items, enquiry.contact || {});
    if (!whatsappConfigured) {
      showToast("WhatsApp number not set up yet — DM us on Instagram instead.", "error");
      openInstagramDm();
      return;
    }
    orderOnWhatsApp(message);
  };

  const reAddToCart = (enquiry) => {
    enquiry.items.forEach((it) => {
      addItem({
        productId: "enquiry-reorder",
        name: it.name,
        image: "/images/cat-scented.jpg",
        fragrance: it.fragrance,
        colour: it.colour,
        size: it.size,
        personalization: it.personalization || undefined,
        quantity: it.quantity || 1,
      });
    });
    showToast("Enquiry items added back to your cart.");
  };

  return (
    <>
      <PageBanner
        eyebrow="Your Records"
        title="My Enquiries"
        description="Order enquiries you've prepared on this device. Final status, pricing and delivery are always confirmed by us directly on WhatsApp or Instagram."
        image="/images/cat-hampers.jpg"
      />

      <section className="container-x py-14 lg:py-20">
        {enquiries.length === 0 ? (
          <EmptyState
            title="No enquiries yet"
            message="When you place an order enquiry, its reference and summary are saved here on your device."
            action={
              <>
                <EmptyStateAction to="/collections">Explore Collections</EmptyStateAction>
                {/* <EmptyStateAction to="/custom-candle">Customize a Candle</EmptyStateAction> */}
              </>
            }
          />
        ) : (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-brown/60">
                {enquiries.length} saved {enquiries.length === 1 ? "enquiry" : "enquiries"} · stored locally on this device
              </p>
              <button
                onClick={() => setConfirmClear(true)}
                className="text-[11px] uppercase tracking-[0.16em] text-brown/60 underline underline-offset-4 transition hover:text-red-800"
              >
                Clear history
              </button>
            </div>

            <div className="space-y-5">
              {enquiries.map((e, i) => (
                <Reveal key={e.ref} delay={0.04 * i}>
                  <article className="border border-brown/15 bg-white/80 shadow-soft">
                    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-brown/10 bg-cream/60 px-6 py-4">
                      <div>
                        <p className="font-display text-lg text-espresso">Ref: {e.ref}</p>
                        <p className="text-[11px] uppercase tracking-[0.16em] text-brown/60">
                          {formatDateTime(e.date)} · {itemCountLabel(e.itemCount)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-gold/15 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-caramel-dark">
                          {e.status || "Enquiry Prepared"}
                        </span>
                        <span className="border border-brown/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-brown/70">
                          Awaiting Business Confirmation
                        </span>
                      </div>
                    </header>

                    <div className="grid gap-6 px-6 py-5 lg:grid-cols-[1.5fr_1fr]">
                      <div>
                        <h3 className="label">Selected products</h3>
                        <ul className="mt-1 divide-y divide-brown/10 border border-brown/10 bg-ivory/60 px-4">
                          {e.items.map((it, idx) => (
                            <li key={idx} className="py-2.5 text-sm">
                              <span className="font-medium text-espresso">{it.name}</span>
                              <span className="text-brown/70"> × {it.quantity}</span>
                              <p className="mt-0.5 text-[11px] text-brown/60">
                                {[it.fragrance && `Fragrance: ${it.fragrance}`, it.colour && `Colour: ${it.colour}`, it.size && `Size: ${it.size}`, it.personalization && `Message: “${it.personalization}”`]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </p>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="label">Contact method</h3>
                        <p className="mt-1 inline-flex items-center gap-2 text-sm text-brown">
                          {e.method === "whatsapp" ? (
                            <>
                              <WhatsAppGlyph className="h-4 w-4 text-[#128C4A]" /> WhatsApp
                            </>
                          ) : (
                            <>
                              <Instagram className="h-4 w-4 text-caramel-dark" /> Instagram DM
                            </>
                          )}
                        </p>
                        {(e.contact?.customerName || e.contact?.deliveryCity) && (
                          <p className="mt-2 text-xs text-brown/70">
                            {[e.contact.customerName, e.contact.deliveryCity].filter(Boolean).join(" · ")}
                          </p>
                        )}
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button onClick={() => resend(e)} className="btn-outline !px-4 !py-2 text-[11px]">
                            <WhatsAppGlyph className="h-3.5 w-3.5" /> Contact Business
                          </button>
                          <button onClick={() => reAddToCart(e)} className="btn-outline !px-4 !py-2 text-[11px]">
                            Add Items to Cart
                          </button>
                        </div>
                      </div>
                    </div>

                    <footer className="border-t border-brown/10 bg-ivory/60 px-6 py-3">
                      <p className="text-[11px] leading-relaxed text-brown/65">
                        Enquiry summary is saved only on this browser. Final order status, pricing and
                        delivery are confirmed by Dream Shine Candles directly through WhatsApp or
                        Instagram — there is no live tracking on this website.
                      </p>
                    </footer>
                  </article>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>

      <ConfirmDialog
        open={confirmClear}
        title="Clear enquiry history?"
        message="All locally saved enquiries will be removed from this browser. This cannot be undone."
        confirmLabel="Clear History"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          dispatch({ type: "CLEAR_ENQUIRIES" });
          setConfirmClear(false);
        }}
      />
    </>
  );
}
