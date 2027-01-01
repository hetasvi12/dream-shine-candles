import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Menu, ShoppingBag, X } from "lucide-react";
import Logo from "./Logo"; // flame logo + "Dream Shine / Candles" (tapping it goes home and scrolls to top)
import WhatsAppGlyph from "./WhatsAppGlyph";
import { useCart } from "../context/useCart";
import { useConfig } from "../context/useConfig";
import { useClickOutside } from "../hooks/useClickOutside";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/collections", label: "Collections" },
  { to: "/collections?filter=bestsellers", label: "Best Sellers" },
  // { to: "/custom-candle", label: "Custom Candles" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { business } = useConfig();
  const location = useLocation();
  const navigate = useNavigate();
  const toggleRef = useRef(null);
  // Ignore taps on the menu/X button itself: it does its own toggling, and closing here
  // first would make that same tap open the menu again.
  const menuRef = useClickOutside((e) => {
    if (!toggleRef.current?.contains(e.target)) setMenuOpen(false);
  }, menuOpen);

  const scrollToSection = (sectionId) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    const scroll = () => document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    if (location.pathname === "/") {
      scroll();
    } else {
      navigate("/");
      setTimeout(scroll, 300);
    }
  };

  // The bar is always solid white on every page (never see-through).
  // `transparent` stays false so all text and icons use the dark style.
  const transparent = false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname, location.search]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isNavActive = (to) => {
    const [path, search] = to.split("?");
    if (location.pathname !== path) return false;
    const currentFilter = new URLSearchParams(location.search).get("filter");
    if (search) {
      const targetFilter = new URLSearchParams(search).get("filter");
      return currentFilter === targetFilter;
    }
    if (path === "/collections") return currentFilter !== "bestsellers";
    return true;
  };

  const linkClass = (active) =>
    `relative text-[13px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${active ? "after:w-full" : ""
    } ${transparent
      ? active
        ? "text-espresso"
        : "text-brown/80 hover:text-espresso"
      : active
        ? "text-caramel-dark"
        : "text-brown/80 hover:text-espresso"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-brown/10 bg-white py-2 transition-shadow duration-500 ${scrolled ? "shadow-soft" : ""
        }`}
    >
      <div className="container-x flex items-center justify-between gap-4 py-1.5">
        <Logo tone="dark" />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={() => linkClass(isNavActive(l.to))} end={l.to === "/"}>
              {l.label}
            </NavLink>
          ))}
          {[
            { label: "About Us", sectionId: "our-story" },
            { label: "Contact Us", sectionId: "contact-us" },
          ].map(({ label, sectionId }) => (
            <button
              key={sectionId}
              onClick={scrollToSection(sectionId)}
              className={`relative text-[13px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full text-brown/80 hover:text-espresso`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <a
            href={business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dream Shine Candles on Instagram"
            className={`hidden h-9 w-9 items-center justify-center rounded-full border transition sm:flex ${transparent
              ? "border-brown/25 text-brown hover:border-brown hover:bg-brown hover:text-ivory"
              : "border-brown/20 text-brown hover:border-brown hover:bg-brown hover:text-ivory"
              }`}
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={business.whatsappNumber ? `https://wa.me/${business.whatsappNumber}` : business.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className={`hidden h-9 w-9 items-center justify-center rounded-full border transition sm:flex ${transparent
              ? "border-brown/25 text-brown hover:border-brown hover:bg-brown hover:text-ivory"
              : "border-brown/20 text-brown hover:border-brown hover:bg-brown hover:text-ivory"
              }`}
          >
            <WhatsAppGlyph className="h-4 w-4" />
          </a>

          <Link
            to="/cart"
            aria-label={`Shopping cart, ${itemCount} item${itemCount === 1 ? "" : "s"}`}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition ${transparent
              ? "border-brown/25 text-brown hover:border-brown hover:bg-brown hover:text-ivory"
              : "border-brown/20 text-brown hover:border-brown hover:bg-brown hover:text-ivory"
              }`}
          >
            <ShoppingBag className="h-4 w-4" />
            <AnimatePresence>
              {itemCount > 0 && (
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-bold text-white"
                >
                  {itemCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>

          <button
            ref={toggleRef}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition lg:hidden ${transparent
              ? "border-brown/25 text-brown"
              : "border-brown/20 text-brown"
              }`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            ref={menuRef}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-b border-brown/10 bg-ivory lg:hidden"
            aria-label="Mobile"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={() =>
                    `rounded-none px-2 py-3 font-display text-lg transition ${isNavActive(l.to) ? "text-caramel-dark" : "text-espresso hover:text-caramel-dark"
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              {[
                { label: "About Us", sectionId: "our-story" },
                { label: "Contact Us", sectionId: "contact-us" },
              ].map(({ label, sectionId }) => (
                <button
                  key={sectionId}
                  onClick={scrollToSection(sectionId)}
                  className="rounded-none px-2 py-3 text-left font-display text-lg text-espresso transition hover:text-caramel-dark"
                >
                  {label}
                </button>
              ))}
              <div className="mt-3 flex items-center gap-3 border-t border-brown/10 pt-4">
                <a
                  href={business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline !px-4 !py-2"
                >
                  <Instagram className="h-4 w-4" /> Instagram
                </a>
                <a
                  href={business.whatsappNumber ? `https://wa.me/${business.whatsappNumber}` : business.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary !px-4 !py-2"
                >
                  <WhatsAppGlyph className="h-4 w-4" /> WhatsApp
                </a>
              </div>
              <Link to="/my-enquiries" className="mt-2 px-2 py-2 text-xs uppercase tracking-[0.18em] text-brown/70">
                My Enquiries
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}