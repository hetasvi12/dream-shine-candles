import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flame,
  HandHeart,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  MessagesSquare,
  Palette,
} from "lucide-react";
import { useConfig } from "../context/useConfig";
import { usePageMeta } from "../hooks/usePageMeta";
import { useMessaging } from "../utils/messaging";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import CategoryCard from "../components/CategoryCard";
import ProductCard from "../components/ProductCard";
import WhatsAppGlyph from "../components/WhatsAppGlyph";

const ease = [0.22, 1, 0.36, 1];

export default function HomePage() {
  usePageMeta(
    "Handcrafted Luxury Candles",
    "Dream Shine Candles — handmade, customised candles and gift hampers for birthdays, weddings and festivals. Handcrafted with Love, Designed to Glow. Order via WhatsApp or Instagram."
  );
  const { business, categories, products, homepage } = useConfig();

  const bestSellers = useMemo(() => products.filter((p) => p.bestSeller && p.visible !== false).slice(0, 8), [products]);
  const newArrivals = useMemo(() => products.filter((p) => p.isNew && p.visible !== false).slice(0, 4), [products]);
  const featuredCategories = useMemo(
    () =>
      homepage.featuredCategoryIds
        .map((id) => categories.find((c) => c.id === id))
        .filter(Boolean),
    [categories, homepage.featuredCategoryIds]
  );

  return (
    // reducedMotion="user" → visitors who turn off animations in their phone/OS settings get a calm page
    <MotionConfig reducedMotion="user">
      <HeroSection homepage={homepage} />
      <MarqueeStrip />
      {/* Categories handles its own staggered card entrance; other sections use ScrollSection */}
      <CategoriesSection categories={featuredCategories} />
      <ScrollSection>
        <BestSellersSection products={bestSellers} />
      </ScrollSection>
      <ScrollSection>
        <NewArrivalsSection products={newArrivals} />
      </ScrollSection>
      <ScrollSection>
        <BrandIntro intro={homepage.brandIntro} />
      </ScrollSection>
      <ScrollSection>
        <WhyUsAndIngredients />
      </ScrollSection>
      <ScrollSection>
        <ContactSection business={business} />
      </ScrollSection>
      {/* <TestimonialsSection testimonials={testimonials} /> */}
      {/* <InstagramGallery gallery={gallery} business={business} /> */}
    </MotionConfig>
  );
}

/* ——————————— Scroll motion: wraps a whole section ———————————
   Starts slightly lower and invisible, then rises into place and fades in
   once about 12% of the section is on screen. Plays once per page visit. */
function ScrollSection({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.9, ease }}
    >
      {children}
    </motion.div>
  );
}

/* ————————————————————————— A. Hero ————————————————————————— */
function HeroSection({ homepage }) {
  /*
    Simple full-width hero:
      one photo across the whole screen, with a soft light fade on the left
      so the dark text sits cleanly over the photo (candles stay clear on the right).
  */
  const words = homepage.hero.heading.split(" ");
  const last = words.pop();

  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden lg:min-h-[92vh]">
      {/* photo */}
      <motion.img
        src={homepage.hero.image}
        alt="Handmade candles glowing softly — Dream Shine Candles"
        className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        initial={{ scale: 1.06, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease }}
      />
      {/* soft light fade from the left (stronger on phones, where text covers more of the photo) */}
      <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/80 to-ivory/10 lg:via-ivory/60 lg:to-transparent" />

      <div className="container-x relative pb-16 pt-28 sm:pt-32">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-brown/70"
          >
            Handcrafted with love · Designed to glow
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="mt-4 font-display text-[2.6rem] leading-[1.1] text-espresso sm:text-6xl lg:text-[4.1rem]"
          >
            {words.join(" ")} <span className="text-caramel-dark">{last}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease }}
            className="mt-5 max-w-md text-[15px] leading-relaxed text-brown/85 sm:text-base"
          >
            {homepage.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link to="/collections" className="btn-primary">
              Shop the Collection <ArrowRight className="h-4 w-4" />
            </Link>
            {/* Scrolls smoothly down to the "Our Story" section on this page */}
            <button
              type="button"
              onClick={() =>
                document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }
              className="btn-outline"
            >
              Our Story
            </button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[10.5px] uppercase tracking-[0.18em] text-brown/75"
          >
            <li className="inline-flex items-center gap-2">
              <Flame className="h-3.5 w-3.5 text-caramel-dark" /> Handmade in small batches
            </li>
            <li className="inline-flex items-center gap-2">
              <MessagesSquare className="h-3.5 w-3.5 text-caramel-dark" /> Order on WhatsApp
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— Editorial marquee strip ————————————————————— */
function MarqueeStrip() {
  const words = ["Handcrafted", "Customised", "Gift Hampers", "Weddings", "Festivals", "Birthdays"];
  return (
    <div className="border-b border-brown/10 bg-cream" aria-hidden="true">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 sm:gap-x-8 text-[11px] font-medium uppercase tracking-[0.28em] text-brown/70">
        {words.map((w, i) => (
          <span key={w} className="inline-flex items-center gap-8">
            {w}
            {i < words.length - 1 && <span className="hidden text-gold sm:inline">•</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ————————————————————————— B. Brand intro ————————————————————————— */
function BrandIntro({ intro }) {
  // Text on the left, photo on the right inside an arch ("gate") shape.
  // On phones the arch photo comes first, then the text.
  // scroll-mt-20 leaves room for the fixed navbar when the "Our Story" button scrolls here.
  return (
    <section id="our-story" className="scroll-mt-20 overflow-hidden py-20 lg:py-28">
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        {/* ——— Text ——— */}
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-espresso sm:text-4xl">
            {intro.title}
          </h2>
          {/* ——◇ small ornament under the heading */}
          <span className="mt-4 flex items-center gap-1.5" aria-hidden="true">
            <span className="h-px w-10 bg-gold/60" />
            <span className="h-1.5 w-1.5 rotate-45 border border-gold" />
          </span>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-brown/85">
            {intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-6 font-display text-lg italic text-caramel-dark">
            Handcrafted with Love, Designed to Glow.
          </p>
        </Reveal>

        {/* ——— Arch photo ——— */}
        <motion.div
          className="order-1 mx-auto w-full max-w-[400px] lg:order-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* thin gold arch outline around the photo */}
          <div className="rounded-t-[999px] border border-gold/45 p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] bg-cream shadow-soft">
              <motion.div
                className="h-full w-full"
                variants={{
                  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
                  show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.3, ease } },
                }}
              >
                <img
                  src={intro.image}
                  alt="Handmade candles from the Dream Shine studio"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


/* ——————————————————————— C. Explore by category ——————————————————————— */
function CategoriesSection({ categories }) {
  const rowRef = useRef(null);
  if (!categories.length) return null;

  // Arrow buttons scroll the row by roughly one card
  const scrollRow = (dir) => {
    const row = rowRef.current;
    if (!row) return;
    const card = row.firstElementChild;
    const step = card ? card.getBoundingClientRect().width + 20 : row.clientWidth * 0.8;
    row.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="bg-cream/70 py-14 lg:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Explore by Category"
          title="A Collection for Every Celebration"
          description="Lovingly curated collections — from floral and celebration candles to festive pieces, home fragrance and gift hampers."
        />

        <div className="relative mt-9">
          {/* One horizontal line of cards with a minimum size (never squashed).
              Round photos — phone ≈ 2½ · tablet ≈ 4 · laptop = 6, the rest scroll sideways. */}
          {/* The row triggers the motion; the round photos then pop up one by one, left → right */}
          <motion.div
            ref={rowRef}
            className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 py-4 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:scroll-px-0 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
          >
            {categories.map((cat) => (
              <motion.div
                key={cat.id}
                className="w-[38%] shrink-0 snap-start py-1 sm:w-[24%] lg:w-[calc(16.666%-17px)]"
                variants={{
                  hidden: { opacity: 0, y: 36, scale: 0.88 },
                  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
                }}
              >
                <CategoryCard category={cat} compact />
              </motion.div>
            ))}
          </motion.div>

          {/* Arrows — laptop only, and only when there are more than 6 categories */}
          {categories.length > 6 && (
            <>
              <button
                type="button"
                onClick={() => scrollRow(-1)}
                aria-label="Previous categories"
                className="absolute -left-5 top-[34%] hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-brown/15 bg-ivory text-brown shadow-soft transition hover:bg-espresso hover:text-gold lg:flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRow(1)}
                aria-label="Next categories"
                className="absolute -right-5 top-[34%] hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-brown/15 bg-ivory text-brown shadow-soft transition hover:bg-espresso hover:text-gold lg:flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}


/* ——————————————————————— D. Best-selling candles ——————————————————————— */
/*
  Shared product row.
  • Phones: one swipeable row (scroll-snap) instead of a long 2-column wall of 8 cards,
    so visitors reach the next section quickly. Cards peek at the edge to hint "swipe".
  • Tablet/desktop: the normal grid.
*/
function ProductRail({ products }) {
  return (
    <div className="-mx-4 mt-9 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
      {products.map((p, i) => (
        // Same size as the category cards: ≈1½ per screen on phones, 4 per row on laptop.
        // No <Reveal> wrapper: the card animates itself (photo reveals bottom → top).
        <div key={p.id} className="w-[64%] min-w-[220px] shrink-0 snap-start py-1 sm:w-auto sm:min-w-0">
          <ProductCard product={p} index={i % 4} />
        </div>
      ))}
    </div>
  );
}

function BestSellersSection({ products }) {
  if (!products.length) return null;
  return (
    <section className="py-14 lg:py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Loved by Many"
            title="Best-Selling Candles"
            description="The designs our customers keep coming back for — each one finished by hand."
          />
          <Reveal delay={0.15}>
            <Link to="/collections?filter=bestsellers" className="btn-outline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <ProductRail products={products} />
      </div>
    </section>
  );
}

/* ————————————————————————— E. New arrivals ————————————————————————— */
function NewArrivalsSection({ products }) {
  if (!products.length) return null; // hide the whole section instead of showing an empty heading
  return (
    <section className="bg-cream/70 py-14 lg:py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Fresh from the Studio"
            title="New Arrivals"
            description="The latest pours and designs — freshly added to the collection."
          />
          <Reveal delay={0.15}>
            <Link to="/collections?filter=new" className="btn-outline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <ProductRail products={products} />
      </div>
    </section>
  );
}


/* ———————————————————————— G. Why choose us ———————————————————————— */
/* ———————————————————— G. Why Us & Ingredients (combined) ———————————————————— */

function WhyUsAndIngredients() {

  const items = [
    {
      icon: HandHeart,
      label: "Handcrafted Designs",
      description:
        "Every candle is handcrafted with love, creativity and attention to detail.",
    },
    {
      icon: Leaf,
      label: "Natural Soy & Wax Blends",
      description:
        "Carefully selected wax blends for a smooth finish, elegant texture and beautiful glow.",
    },
    {
      icon: Droplets,
      label: "Premium Fragrance Oils",
      description:
        "Beautifully selected fragrances that create a warm, relaxing and inviting atmosphere.",
    },
    {
      icon: Flame,
      label: "Cotton & Wood Wicks",
      description:
        "Quality wicks carefully selected to complement each candle's size and design.",
    },
    {
      icon: Palette,
      label: "Premium Candle Colour Dyes",
      description:
        "Specially formulated candle dyes, from soft pastel shades to rich vibrant colours, customized to match your style and occasion.",
    },

  ];



  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="container-x relative">
        <div className="text-center">
          <p className="eyebrow">Why Dream Shine</p>
          <h2 className="mt-3 font-display text-4xl text-espresso sm:text-5xl">Why Choose Us?</h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-brown/75">
            Handcrafted with love, made from clean and mindful ingredients.
          </p>
        </div>

        <div className="relative mt-14 lg:mt-16">
          {/* Dashed line that connects card 1 → 2 → 3 → 4 → 5 (laptop only).
              It runs behind the cards, so it shows in the gaps and links them together,
              and it draws itself from left to right when the section appears. */}
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1000 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <mask id="why-line-mask">
                <motion.path
                  d={WHY_LINE}
                  fill="none"
                  stroke="white"
                  strokeWidth="14"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 2.2, ease: "easeInOut", delay: 0.2 }}
                />
              </mask>
            </defs>
            <path
              d={WHY_LINE}
              fill="none"
              stroke="#C0A25D"
              strokeOpacity="0.55"
              strokeWidth="3"
              strokeDasharray="12 12"
              strokeLinecap="round"
              mask="url(#why-line-mask)"
            />
          </svg>

          {/* 5 cards in one zig-zag row on laptop (2nd and 4th sit lower),
              2 per row on tablet, 1 per row on phone. They appear one by one. */}
          <ul className="relative grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
            {items.map((item, i) => (
              <motion.li
                key={item.label}
                className={`${i % 2 === 1 ? "lg:mt-20" : ""} ${i === items.length - 1 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-12px)] lg:col-span-1 lg:mx-0 lg:w-auto" : ""
                  }`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.25 * i, ease }}
              >
                <div className="group rounded-2xl border border-brown/5 bg-white px-6 py-7 shadow-[0_18px_50px_-22px_rgba(48,33,23,0.28)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_60px_-22px_rgba(48,33,23,0.38)]">
                  <item.icon className="h-9 w-9 text-caramel-dark" strokeWidth={1.4} aria-hidden="true" />
                  <h3 className="mt-4 text-[13px] font-semibold uppercase leading-snug tracking-[0.08em] text-espresso">
                    {item.label}
                  </h3>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-brown/70">{item.description}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Path through the middle of each card: 1 (up) → 2 (down) → 3 (up) → 4 (down) → 5 (up)
const WHY_LINE =
  "M 100 140 C 200 140, 200 250, 300 250 C 400 250, 400 140, 500 140 C 600 140, 600 250, 700 250 C 800 250, 800 140, 900 140";

/* ———————————————————————— H. Contact Us (WhatsApp & Instagram) ———————————————————————— */
const OCCASIONS = ["Birthday", "Wedding", "Anniversary", "Festival / Diwali", "Return Gifts", "Corporate Gifting", "Just for me", "Other"];

function ContactSection({ business }) {
  const { whatsappConfigured, orderOnWhatsApp } = useMessaging();
  // Read from business config when available, so you can change them in /admin later
  const email = business.email || "dreamshine009@gmail.com";
  const city = business.city || "Surat, Gujarat";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(city)}`;
  const igUser = (business.instagramUsername || "").replace(/^@/, "");

  const [form, setForm] = useState({ name: "", phone: "", occasion: "", message: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (error) setError("");
  };

  // The enquiry text that goes into WhatsApp / Instagram
  const buildMessage = () =>
    [
      "Hello Dream Shine Candles!",
      "",
      form.name.trim() ? `Name: ${form.name.trim()}` : null,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.occasion ? `Occasion: ${form.occasion}` : null,
      "",
      form.message.trim(),
      "",
      "Thank you!",
    ]
      .filter((line) => line !== null) // empty strings stay as blank lines
      .join("\n");

  const valid = () => {
    if (form.message.trim().length < 3) {
      setError("Please write a short message so we know how to help.");
      return false;
    }
    return true;
  };

  const sendWhatsApp = () => {
    if (!valid()) return;
    if (!whatsappConfigured) {
      window.alert(
        `WhatsApp number not set up yet. ${business.whatsappDisplayHint || ""}\n\nPlease use "Send on Instagram" instead.`
      );
      return;
    }
    orderOnWhatsApp(buildMessage());
  };

  const sendInstagram = () => {
    if (!valid()) return;
    const url = igUser ? `https://ig.me/m/${igUser}?text=${encodeURIComponent(buildMessage())}` : business.instagramUrl;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const quickWhatsApp = () => {
    if (!whatsappConfigured) {
      window.alert(`WhatsApp number not set up yet.\n\nPlease message us on Instagram: @${igUser}`);
      return;
    }
    orderOnWhatsApp("Hello Dream Shine Candles!\n\nI have an enquiry about your candles.\n\nThank you!");
  };

  const rows = [
    { icon: WhatsAppGlyph, label: "WhatsApp", value: "Chat with us — fastest way to order", onClick: quickWhatsApp },
    { icon: Instagram, label: "Instagram", value: `@${igUser}`, href: business.instagramUrl, external: true },
    { icon: Mail, label: "Email", value: email, href: `mailto:${email}` },
    { icon: MapPin, label: "Location", value: city, href: mapsUrl, external: true },
  ];

  const field =
    "w-full rounded-xl border border-brown/15 bg-ivory/60 px-4 py-3 text-[14px] text-espresso placeholder:text-brown/40 transition focus:border-caramel focus:bg-white focus:outline-none";

  return (
    <section id="contact-us" className="scroll-mt-20 bg-cream/70 py-20 lg:py-28">
      <div className="container-x grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* ——— Left: heading + contact rows ——— */}
        <div>
          <p className="eyebrow">Get in Touch</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-espresso sm:text-5xl">Contact Us</h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-brown/75">
            {business.contactNote ||
              "Orders, custom candles and gift hampers — message us and we'll reply personally with details, pricing and delivery."}
          </p>

          <ul className="mt-9 space-y-3">
            {rows.map((r, i) => {
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 text-caramel-dark transition-colors duration-300 group-hover:border-espresso group-hover:bg-espresso group-hover:text-gold">
                    <r.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-brown/60">{r.label}</span>
                    <span className="mt-0.5 block break-words text-[15px] text-espresso">{r.value}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brown/40 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-caramel-dark" />
                </>
              );
              const cls =
                "group flex w-full items-center gap-4 rounded-2xl border border-brown/10 bg-white px-5 py-4 shadow-[0_12px_36px_-24px_rgba(48,33,23,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/40";
              return (
                <motion.li
                  key={r.label}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.1 * i, ease }}
                >
                  {r.onClick ? (
                    <button type="button" onClick={r.onClick} className={cls}>
                      {inner}
                    </button>
                  ) : (
                    <a
                      href={r.href}
                      target={r.external ? "_blank" : undefined}
                      rel={r.external ? "noopener noreferrer" : undefined}
                      className={cls}
                    >
                      {inner}
                    </a>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* ——— Right: quick enquiry form ——— */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="rounded-3xl border border-brown/10 bg-white p-6 shadow-[0_24px_60px_-30px_rgba(48,33,23,0.4)] sm:p-9"
        >
          <h3 className="font-display text-2xl text-espresso">Send a quick enquiry</h3>
          <p className="mt-1.5 text-[13px] text-brown/65">
            Fill this in and we'll open WhatsApp or Instagram with your message ready to send.
          </p>

          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              sendWhatsApp();
            }}
            className="mt-7 space-y-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/70">Your name</span>
                <input className={field} value={form.name} onChange={set("name")} placeholder="e.g. Priya" autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/70">
                  Phone <span className="normal-case tracking-normal text-brown/45">(optional)</span>
                </span>
                <input className={field} value={form.phone} onChange={set("phone")} placeholder="+91" inputMode="tel" autoComplete="tel" />
              </label>
            </div>

            <div>
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/70">Occasion</span>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, occasion: f.occasion === o ? "" : o }))}
                    aria-pressed={form.occasion === o}
                    className={`rounded-full border px-3.5 py-1.5 text-[12px] transition ${form.occasion === o
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-brown/20 bg-white text-brown hover:border-caramel hover:text-caramel-dark"
                      }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-brown/70">Message</span>
              <textarea
                className={`${field} resize-none`}
                rows={4}
                value={form.message}
                onChange={set("message")}
                placeholder="Which candles, how many, delivery date, any custom name or colour…"
              />
              {error && <span className="mt-1.5 block text-[12px] text-red-800">{error}</span>}
            </label>

            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <button type="submit" className="btn-primary w-full">
                <WhatsAppGlyph className="h-4 w-4" /> Send on WhatsApp
              </button>
              <button type="button" onClick={sendInstagram} className="btn-outline w-full">
                <Instagram className="h-4 w-4" /> Send on Instagram
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

/* ———————————————————————— H. Customer reviews (hidden for now) ————————————————————————
function TestimonialsSection({ testimonials }) {
  const [index, setIndex] = useState(0);
  const perView = 3;
  const max = Math.max(0, testimonials.length - 1);
  const visible = Array.from({ length: Math.min(perView, testimonials.length) }, (_, k) => {
    const idx = (index + k) % testimonials.length;
    return { ...testimonials[idx], key: `${testimonials[idx].id}-${idx}` };
  });

  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1 > max ? 0 : i + 1));

  return (
    <section className="bg-cream/70 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Kind Words"
          title="What Customers Say"
          description="Sample reviews shown for now — our real customer stories will shine here soon."
        />
        <div className="relative mt-12">
          <div className="grid gap-5 md:grid-cols-3">
            {visible.map((t, k) => (
              <Reveal key={t.key} delay={0.08 * k}>
                <figure className="flex h-full flex-col border border-brown/12 bg-ivory px-7 py-8 shadow-soft">
                  <Quote className="h-6 w-6 text-gold/70" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-[14px] leading-relaxed text-brown/90">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center justify-between border-t border-brown/10 pt-4">
                    <div>
                      <p className="font-display text-[15px] text-espresso">{t.name}</p>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-brown/60">{t.city}</p>
                    </div>
                    <div className="flex items-center gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${i < t.rating ? "fill-gold text-gold" : "text-beige"}`}
                        />
                      ))}
                    </div>
                  </figcaption>
                  {t.isSample && (
                    <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-caramel/80">
                      Sample testimonial
                    </p>
                  )}
                </figure>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              onClick={prev}
              aria-label="Previous reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/25 text-brown transition hover:bg-brown hover:text-ivory"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-[11px] uppercase tracking-[0.2em] text-brown/60">
              {index + 1} / {Math.max(1, testimonials.length)}
            </span>
            <button
              onClick={next}
              aria-label="Next reviews"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brown/25 text-brown transition hover:bg-brown hover:text-ivory"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

*/

/* ———————————————————————— I. Instagram gallery (hidden for now) ————————————————————————
function InstagramGallery({ gallery, business }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Follow the Glow"
          title="From Our Instagram"
          description={`Daily pours, behind-the-scenes and new designs — follow @${business.instagramUsername}`}
        />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {gallery.slice(0, 8).map((g, i) => (
            <Reveal key={g.id} delay={0.04 * (i % 4)}>
              <a
                href={g.link || business.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block overflow-hidden"
                aria-label={`Open Instagram post: ${g.alt}`}
              >
                <img
                  src={g.image}
                  alt={g.alt}
                  className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-espresso/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram className="h-6 w-6 text-gold" />
                  <p className="px-3 text-center text-[11px] leading-snug text-ivory/90">{g.caption}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Instagram className="h-4 w-4" /> Follow Us on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  );
}

*/