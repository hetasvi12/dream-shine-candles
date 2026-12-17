import { useState } from "react";
import { Instagram, ClipboardCopy, CircleAlert } from "lucide-react";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { useConfig } from "../context/useConfig";
import { useMessaging, buildOrderMessage, copyToClipboard } from "../utils/messaging";
import { makeEnquiryRef } from "../utils/format";
import WhatsAppGlyph from "./WhatsAppGlyph";

/**
 * Place Order modal — the final enquiry step (cart page + drawer + Order Now).
 * Builds a structured order message, saves a local enquiry record, and hands
 * the customer over to WhatsApp or Instagram. No payment, no fake confirmation.
 */
export default function PlaceOrderModal({ open, onClose, items, clearOnComplete = false }) {
  const [contact, setContact] = useState({
    customerName: "",
    contactNumber: "",
    deliveryCity: "",
    instructions: "",
  });
  const [copied, setCopied] = useState(false);
  const { dispatch, business } = useConfig();
  const { clearCart } = useCart();
  const { whatsappConfigured, orderOnWhatsApp, openInstagramDm } = useMessaging();
  const { showToast } = useUI();

  if (!open) return null;

  const message = buildOrderMessage(items, contact);
  const itemCount = items.reduce((s, it) => s + it.quantity, 0);

  const saveEnquiry = (method) => {
    dispatch({
      type: "ADD_ENQUIRY",
      payload: {
        ref: makeEnquiryRef(),
        date: new Date().toISOString(),
        method, // "whatsapp" | "instagram"
        status: "Enquiry Prepared",
        items: items.map((it) => ({
          name: it.name,
          fragrance: it.fragrance || "",
          colour: it.colour || "",
          size: it.size || "",
          quantity: it.quantity,
          personalization: it.personalization || "",
        })),
        itemCount,
        contact: { ...contact },
      },
    });
    if (clearOnComplete) clearCart();
  };

  const handleWhatsApp = () => {
    if (!whatsappConfigured) {
      window.alert(
        `Our WhatsApp number isn't set up yet.\n${business.whatsappDisplayHint}\n\nPlease use "Place Order via Instagram" for now, or copy your order details and send them to us later.`
      );
      return;
    }
    const ok = orderOnWhatsApp(message);
    if (ok) {
      saveEnquiry("whatsapp");
      showToast("WhatsApp opened with your order — just press send!");
      onClose();
    }
  };

  const handleInstagram = async () => {
    try {
      await copyToClipboard(message);
      setCopied(true);
      showToast("Order details copied — paste them into the Instagram chat.");
    } catch {
      showToast("Could not copy automatically — please copy the order text manually.", "error");
    }
    saveEnquiry("instagram");
    openInstagramDm();
    onClose();
  };

  const set = (k) => (e) => setContact((c) => ({ ...c, [k]: e.target.value }));

  return (
    <div
      className="fixed inset-0 z-[75] flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Place order enquiry"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden bg-ivory shadow-lift sm:max-h-[88vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-brown/10 bg-espresso px-6 py-4">
          <div>
            <p className="eyebrow !text-gold">Almost there</p>
            <h2 className="font-display text-xl text-ivory sm:text-2xl">Place Your Order Enquiry</h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/30 text-ivory transition hover:bg-ivory hover:text-espresso"
          >
            ✕
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-5">
          {/* Order summary */}
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brown">
            Order summary · {itemCount} {itemCount === 1 ? "item" : "items"}
          </h3>
          <ul className="mt-3 divide-y divide-brown/10 border border-brown/15 bg-white/70 px-4">
            {items.map((it, i) => (
              <li key={i} className="py-3 text-sm">
                <p className="font-medium text-espresso">
                  {it.name} <span className="text-brown/70">× {it.quantity}</span>
                </p>
                <p className="mt-0.5 text-xs text-brown/75">
                  {[
                    it.fragrance && `Fragrance: ${it.fragrance}`,
                    it.colour && `Colour: ${it.colour}`,
                    it.size && `Size: ${it.size}`,
                    it.personalization && `Message: “${it.personalization}”`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </li>
            ))}
          </ul>

          {/* Contact fields */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="poc-name" className="label">Customer name</label>
              <input id="poc-name" className="input" placeholder="Your name (optional)" value={contact.customerName} onChange={set("customerName")} />
            </div>
            <div>
              <label htmlFor="poc-phone" className="label">Contact number</label>
              <input id="poc-phone" className="input" placeholder="Phone (optional)" value={contact.contactNumber} onChange={set("contactNumber")} />
            </div>
            <div>
              <label htmlFor="poc-city" className="label">Delivery city</label>
              <input id="poc-city" className="input" placeholder="City (optional)" value={contact.deliveryCity} onChange={set("deliveryCity")} />
            </div>
            <div>
              <label htmlFor="poc-notes" className="label">Special instructions</label>
              <input id="poc-notes" className="input" placeholder="Delivery date, gift note…" value={contact.instructions} onChange={set("instructions")} />
            </div>
          </div>

          {/* Notice */}
          <div className="mt-6 flex gap-3 border border-gold/40 bg-gold/10 px-4 py-3">
            <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
            <p className="text-xs leading-relaxed text-brown">
              Pricing, availability, delivery and payment are confirmed personally through your
              conversation with us — nothing is charged on this website. Your order enquiry is saved
              to <strong>My Enquiries</strong> on this device.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t border-brown/10 bg-cream/70 px-6 py-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button onClick={handleWhatsApp} className="btn-primary w-full">
              <WhatsAppGlyph className="h-4 w-4" /> Place Order via WhatsApp
            </button>
            <button onClick={handleInstagram} className="btn-caramel w-full">
              <Instagram className="h-4 w-4" /> Place Order via Instagram
            </button>
          </div>
          <button
            onClick={async () => {
              try {
                await copyToClipboard(message);
                setCopied(true);
                showToast("Order details copied to clipboard.");
              } catch {
                showToast("Copy failed — please select the text manually.", "error");
              }
            }}
            className="mx-auto mt-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-brown/70 underline underline-offset-4 transition hover:text-espresso"
          >
            <ClipboardCopy className="h-3.5 w-3.5" /> {copied ? "Copied ✓" : "Copy Order Details"}
          </button>
        </div>
      </div>
    </div>
  );
}
