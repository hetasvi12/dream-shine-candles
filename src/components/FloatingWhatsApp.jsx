import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import WhatsAppGlyph from "./WhatsAppGlyph";
import { useConfig } from "../context/useConfig";
import { useMessaging } from "../utils/messaging";

/** Floating WhatsApp button (site-wide) + back-to-top helper. */
export function FloatingWhatsApp() {
  const { business } = useConfig();
  const { whatsappConfigured, orderOnWhatsApp } = useMessaging();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e) => {
    e.preventDefault();
    if (!whatsappConfigured) {
      window.alert(
        `Our WhatsApp number isn't set up yet.\n${business.whatsappDisplayHint}\n\nMeanwhile, please send us a message on Instagram: @${business.instagramUsername}`
      );
      return;
    }
    orderOnWhatsApp(
      "Hello Dream Shine Candles!\n\nI found you through your website and have an enquiry about your candles.\n\nThank you!"
    );
  };

  return (
    <a
      href={whatsappConfigured ? "#whatsapp" : "#instagram"}
      onClick={handleClick}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:bottom-6 sm:right-6"
    >
      <WhatsAppGlyph className="h-6 w-6" />
    </a>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-[60] hidden h-11 w-11 items-center justify-center rounded-full border border-brown/25 bg-ivory/95 text-brown shadow-soft transition hover:bg-brown hover:text-ivory sm:flex"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

export function InstagramCta() {
  const { business } = useConfig();
  return (
    <a
      href={business.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-outline-light"
    >
      Follow @dream_shine____ <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}
