/**
 * Messaging integration helpers — WhatsApp & Instagram.
 *
 * Everything here is frontend-only. The WhatsApp number comes from the
 * business config (admin-editable). If it isn't configured yet, callers
 * show a helpful notice instead of opening a broken link.
 */
import { useConfig } from "../context/useConfig";

export function waUrl(number, text) {
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Structured order message from cart lines (WhatsApp + Instagram share the same format). */
export function buildOrderMessage(items, contact = {}) {
  const lines = [
    "Hello Dream Shine Candles!",
    "",
    "I would like to place an order.",
    "",
  ];
  items.forEach((item, i) => {
    const n = i + 1;
    lines.push(`Product ${n}: ${item.name}`);
    if (item.fragrance) lines.push(`Fragrance: ${item.fragrance}`);
    if (item.colour) lines.push(`Colour: ${item.colour}`);
    if (item.size) lines.push(`Size: ${item.size}`);
    lines.push(`Quantity: ${item.quantity}`);
    if (item.personalization) lines.push(`Personalized message: ${item.personalization}`);
    if (item.notes) lines.push(`Notes: ${item.notes}`);
    lines.push("");
  });
  lines.push(`Customer name: ${contact.customerName || ""}`);
  lines.push(`Contact number: ${contact.contactNumber || ""}`);
  lines.push(`Delivery city: ${contact.deliveryCity || ""}`);
  lines.push(`Additional instructions: ${contact.instructions || ""}`);
  lines.push("");
  lines.push("Please confirm availability, pricing and delivery details.");
  lines.push("");
  lines.push("Thank you!");
  return lines.join("\n");
}

/** Single-product enquiry message (WhatsApp Enquiry buttons). */
export function buildProductEnquiryMessage(product, options = {}) {
  const lines = ["Hello Dream Shine Candles!", "", "I would like to enquire about a candle.", ""];
  lines.push(`Product: ${product.name}`);
  if (options.fragrance) lines.push(`Fragrance: ${options.fragrance}`);
  if (options.colour) lines.push(`Colour: ${options.colour}`);
  if (options.size) lines.push(`Size: ${options.size}`);
  if (options.quantity) lines.push(`Quantity: ${options.quantity}`);
  if (options.personalization) lines.push(`Personalized message: ${options.personalization}`);
  lines.push("");
  lines.push("Please share availability and pricing details.");
  lines.push("Thank you!");
  return lines.join("\n");
}

/** Custom-candle enquiry message (Custom Candle page). */
export function buildCustomEnquiryMessage(c, hasImage) {
  const lines = [
    "Hello Dream Shine Candles!",
    "",
    "I would like to order a customized candle.",
    "",
    `Candle type: ${c.candleType || "-"}`,
    `Fragrance: ${c.fragrance || "-"}`,
    `Colour: ${c.colour || "-"}`,
    `Size: ${c.size || "-"}`,
    `Occasion: ${c.occasion || "-"}`,
    `Personalized message: ${c.message || "-"}`,
    `Quantity: ${c.quantity || 1}`,
  ];
  if (c.requirements) lines.push(`Additional requirements: ${c.requirements}`);
  if (hasImage) {
    lines.push("");
    lines.push("Reference image: I will attach it here in this chat.");
  }
  lines.push("");
  lines.push("Please confirm availability, pricing and delivery details.");
  lines.push("");
  lines.push("Thank you!");
  return lines.join("\n");
}

/** Contact-page enquiry message. */
export function buildContactEnquiryMessage(form) {
  const lines = [
    "Hello Dream Shine Candles!",
    "",
    "I have an enquiry.",
    "",
    `Name: ${form.name || "-"}`,
    `City: ${form.city || "-"}`,
    `Topic: ${form.topic || "General enquiry"}`,
    "",
    form.message || "",
    "",
    "Thank you!",
  ];
  return lines.join("\n");
}

export function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
  // Fallback for older browsers / non-secure contexts
  return new Promise((resolve, reject) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      resolve();
    } catch (e) {
      reject(e);
    }
  });
}

/** React hook: returns helpers bound to the current business config. */
export function useMessaging() {
  const { business } = useConfig();
  return {
    whatsappNumber: business.whatsappNumber,
    whatsappConfigured: Boolean(business.whatsappNumber),
    orderOnWhatsApp(text) {
      const url = waUrl(business.whatsappNumber, text);
      if (!url) return false;
      window.open(url, "_blank", "noopener,noreferrer");
      return true;
    },
    openInstagram() {
      window.open(business.instagramUrl, "_blank", "noopener,noreferrer");
    },
    openInstagramDm() {
      window.open(business.instagramDmUrl || business.instagramUrl, "_blank", "noopener,noreferrer");
    },
  };
}
