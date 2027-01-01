import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Instagram, Mail, MapPin } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useMessaging } from "../utils/messaging";
import Logo from "./Logo";
import WhatsAppGlyph from "./WhatsAppGlyph";

/**
 * Site footer — built from your live data:
 *   • "Shop" column lists every category from src/data/categories.js (or /admin)
 *   • Instagram / email / location come from business settings, with safe fallbacks
 *   • WhatsApp button uses the same messaging helper as the rest of the site
 */
export default function Footer() {
  const { business = {}, categories = [] } = useConfig();
  const { whatsappConfigured, orderOnWhatsApp } = useMessaging();

  const brandName = business.name || "Dream Shine Candles";
  const tagline = business.tagline || "Handcrafted with Love, Designed to Glow.";
  const instagramUsername = business.instagramUsername || "dream_shine____";
  const instagramUrl = business.instagramUrl || `https://www.instagram.com/${instagramUsername}/`;
  const email = business.email || "dreamshine009@gmail.com";
  const city = business.city || "Surat, Gujarat";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(city)}`;
  const year = new Date().getFullYear();

  const shopCategories = categories.filter((c) => c.visible !== false);

  const handleWhatsApp = () => {
    if (!whatsappConfigured) {
      window.alert(`Our WhatsApp number isn't set up yet.\n\nPlease message us on Instagram: @${instagramUsername}`);
      return;
    }
    orderOnWhatsApp(`Hello ${brandName}!\n\nI have an enquiry about your candles.\n\nThank you!`);
  };

  return (
    <footer className="bg-espresso text-beige/80">
      {/* ——— Custom-candle call to action ——— */}


      {/* ——— Main columns ——— */}
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
        {/* Brand */}
        <div>
          <Logo tone="light" />
          <p className="mt-4 font-display text-[15px] italic text-gold/90">{tagline}</p>
          <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-beige/70">
            Handmade and customised candles, candle bouquets and gift hampers for birthdays,
            weddings and festivals — poured in small batches in {city.split(",")[0]}.
          </p>

          {/* Socials */}
          <div className="mt-6 flex items-center gap-3">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition hover:border-gold hover:text-gold"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={handleWhatsApp}
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition hover:border-gold hover:text-gold"
            >
              <WhatsAppGlyph className="h-4 w-4" />
            </button>
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition hover:border-gold hover:text-gold"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Shop — from your categories */}
        <FooterColumn title="Shop">
          {shopCategories.map((c) => (
            <FooterLink key={c.id} to={`/collections?cat=${c.id}`}>
              {c.name}
            </FooterLink>
          ))}
          <FooterLink to="/collections">All Collections</FooterLink>
        </FooterColumn>

        {/* Explore */}
        <FooterColumn title="Explore">
          <FooterLink to="/collections?filter=bestsellers">Best Sellers</FooterLink>
          <FooterLink to="/collections?filter=new">New Arrivals</FooterLink>
          {/* <FooterLink to="/custom-candle">Custom Candles</FooterLink> */}
          <FooterLink to="/about">Our Story</FooterLink>
          <FooterLink to="/contact">Contact & FAQ</FooterLink>
          <FooterLink to="/my-enquiries">My Enquiries</FooterLink>
          <FooterLink to="/cart">My Cart</FooterLink>
        </FooterColumn>

        {/* Get in touch */}
        <FooterColumn title="Get in Touch">
          <li>
            <button type="button" onClick={handleWhatsApp} className="group inline-flex items-start gap-3 text-left transition hover:text-gold">
              <WhatsAppGlyph className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block text-ivory group-hover:text-gold">WhatsApp</span>
                <span className="text-[12px] text-beige/60">Fastest way to order</span>
              </span>
            </button>
          </li>
          <li>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-3 transition hover:text-gold">
              <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block text-ivory group-hover:text-gold">Instagram</span>
                <span className="text-[12px] text-beige/60">@{instagramUsername}</span>
              </span>
            </a>
          </li>
          <li>
            <a href={`mailto:${email}`} className="group inline-flex items-start gap-3 transition hover:text-gold">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block text-ivory group-hover:text-gold">Email</span>
                <span className="break-all text-[12px] text-beige/60">{email}</span>
              </span>
            </a>
          </li>
          <li>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-3 transition hover:text-gold">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>
                <span className="block text-ivory group-hover:text-gold">{city}</span>
                <span className="text-[12px] text-beige/60">India</span>
              </span>
            </a>
          </li>
        </FooterColumn>
      </div>

      {/* ——— Bottom bar ——— */}
      <div className="container-x flex flex-col items-center justify-between gap-3 border-t border-ivory/10 py-6 text-[11px] tracking-[0.06em] text-beige/50 sm:flex-row">
        <p>© {year} {brandName}. All rights reserved.</p>
        <p className="inline-flex items-center gap-1.5">
          Handmade with love in {city.split(",")[0]} <span className="text-gold">✦</span>
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1 uppercase tracking-[0.18em] transition hover:text-gold"
        >
          Back to top <ArrowUpRight className="h-3 w-3 -rotate-45" />
        </button>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <p className="font-display text-lg text-ivory">{title}</p>
      {/* ——◇—— under each heading, same as the cards */}
      <span className="mt-2 flex items-center gap-1.5" aria-hidden="true">
        <span className="h-px w-6 bg-gold/60" />
        <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
      </span>
      <ul className="mt-5 space-y-3 text-[13px]">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }) {
  return (
    <li>
      <Link to={to} className="group inline-flex items-center gap-1.5 transition hover:text-gold">
        <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
        <span className="-ml-[18px] transition-all duration-300 group-hover:ml-0">{children}</span>
      </Link>
    </li>
  );
}