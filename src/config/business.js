/**
 * Business configuration for Dream Shine Candles.
 *
 * The values here are the DEFAULTS. Most fields can also be changed
 * live from the Admin Dashboard (/admin → Business Settings), which
 * stores overrides in the browser's localStorage.
 *
 * WHATSAPP_NUMBER: digits only, including country code.
 * Example for India: "919876543210"
 * Leave it empty ("") until you have the real number — the website
 * will show a helpful notice instead of opening a broken link.
 */
export const defaultBusiness = {
  brandName: "Dream Shine Candles",
  tagline: "Handcrafted with Love, Designed to Glow.",
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  whatsappDisplayHint: "Add your number in Admin → Business Settings (digits only, with country code).",
  instagramUsername: "dream_shine____",
  instagramUrl: "https://www.instagram.com/dream_shine____/",
  instagramDmUrl: "https://ig.me/m/dream_shine____",
  contactNote: "We take enquiries and orders personally through WhatsApp and Instagram direct messages.",
  footerText: "Handcrafted with Love, Designed to Glow. Every Dream Shine candle is poured, finished and packed by hand.",
  logoImage: "", // optional: set a data-URL or /images/... path from the admin dashboard
};
