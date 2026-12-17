/** Small formatting helpers used across the app. */

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function makeEnquiryRef() {
  const d = new Date();
  const ymd = [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `DSC-${ymd}-${rand}`;
}

export function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function formatDateTime(iso) {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

/** "3 candles" / "1 candle" */
export function itemCountLabel(n) {
  return `${n} ${n === 1 ? "item" : "items"}`;
}

/** Resolve display price for a product, optionally for a selected size. */
export function getProductPrice(product, size) {
  if (!product) return null;
  const sizePrices = product.sizePrices;
  if (sizePrices && typeof sizePrices === "object") {
    const targetSize = size ?? product.sizes?.[0];
    if (targetSize && sizePrices[targetSize] != null) {
      return sizePrices[targetSize];
    }
    const first = Object.values(sizePrices).find((v) => v != null);
    if (first != null) return first;
  }
  return product.price ?? null;
}
