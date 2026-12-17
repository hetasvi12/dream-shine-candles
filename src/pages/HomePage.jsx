import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flame,
  Flower2,
  Gift,
  HandHeart,
  Instagram,
  Leaf,
  Mail,
  MapPin,
  MessagesSquare,
  Palette,
  PenLine,
  Quote,
  Sparkles,
  Star,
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
  const { business, categories, products, homepage, testimonials, gallery } = useConfig();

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
    <>
      <HeroSection homepage={homepage} />
      <MarqueeStrip />
      <BrandIntro intro={homepage.brandIntro} />
      <CategoriesSection categories={featuredCategories} />
      <BestSellersSection products={bestSellers} />
      <NewArrivalsSection products={newArrivals} />
      <CustomPromo />
      <WhyUsAndIngredients />
      <ContactSection business={business} />
      {/* <TestimonialsSection testimonials={testimonials} /> */}
      {/* <InstagramGallery gallery={gallery} business={business} /> */}
    </>
  );
}

/* ————————————————————————— A. Hero ————————————————————————— */
function HeroSection({ homepage }) {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-espresso sm:min-h-[92vh]">
      <motion.img
        src={homepage.hero.image}
        alt="Warm handmade candles glowing against an ivory backdrop — Dream Shine Candles"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/85 via-espresso/45 to-espresso/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-espresso/30" />

      <div className="container-x relative pt-28 pb-20 sm:pt-32">
        <div className="max-w-2xl">
          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
            className="eyebrow !text-gold"
          > */}
          {/* {homepage.hero.eyebrow} */}
          {/* </motion.p> */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
            className="mt-4 font-display text-5xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
          >
            {homepage.hero.heading.split(" ").slice(0, -1).join(" ")}{" "}
            <em className="text-gold">{homepage.hero.heading.split(" ").slice(-1)}</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-6 max-w-lg text-[15px] leading-relaxed text-beige/85 sm:text-base"
          >
            {homepage.hero.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link to="/collections" className="btn-caramel">
              Explore Collections <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/custom-candle" className="btn-outline-light">
              Customize Your Candle <Sparkles className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-beige/60"
          >
            <span className="inline-flex items-center gap-2">
              <Flame className="h-3.5 w-3.5 text-gold" /> Handmade in small batches
            </span>
            <span className="hidden items-center gap-2 sm:inline-flex">
              <Gift className="h-3.5 w-3.5 text-gold" /> Personalised gifting
            </span>
          </motion.div> */}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 lg:flex"
        aria-hidden="true"
      >
        <span className="rotate-90 text-[10px] uppercase tracking-[0.3em] text-ivory/60">Scroll</span>
        <span className="h-14 w-px bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}

/* ————————————————————— Editorial marquee strip ————————————————————— */
function MarqueeStrip() {
  const words = ["Handcrafted", "Customised", "Gift Hampers", "Weddings", "Festivals", "Birthdays"];
  return (
    <div className="border-b border-brown/10 bg-cream" aria-hidden="true">
      <div className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4 text-[11px] font-medium uppercase tracking-[0.28em] text-brown/70">
        {words.map((w, i) => (
          <span key={w} className="inline-flex items-center gap-8">
            {w}
            {i < words.length - 1 && <span className="text-gold">•</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ————————————————————————— B. Brand intro ————————————————————————— */
function BrandIntro({ intro }) {
  return (
    <section id="our-story" className="overflow-hidden py-20 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <div className="relative">
            <span className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold/60" aria-hidden="true" />
            <img
              src={intro.image}
              alt="Hands finishing a handmade pillar candle in the Dream Shine studio"
              className="aspect-[4/3] w-full border border-brown/10 object-cover shadow-soft"
              loading="lazy"
            />
            <span className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-gold/60" aria-hidden="true" />
            <div className="absolute -bottom-6 left-8 hidden bg-espresso px-6 py-4 shadow-lift sm:block">
              <p className="font-display text-2xl text-gold">100%</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-beige/80">Handmade with love</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-espresso sm:text-4xl">
            {intro.title}
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-brown/85">
            {intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {/* <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link to="/about" className="btn-outline">
              Our Story <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/collections" className="text-[12px] font-semibold uppercase tracking-[0.16em] text-caramel-dark underline underline-offset-8 transition hover:text-espresso">
              Browse the collections
            </Link>
          </div> */}
        </Reveal>
      </div>
    </section>
  );
}


/* ——————————————————————— C. Explore by category ——————————————————————— */
function CategoriesSection({ categories }) {
  return (
    <section className="bg-cream/70 py-14 lg:py-20">
      <div className="container-x">
        <SectionHeading
          eyebrow="Explore by Category"
          title="A Collection for Every Celebration"
          description="Six lovingly curated collections — floral candles, celebration candles, our festive collection, home fragrance, luxury jar candles and gifts & hampers."
        />
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Reveal key={cat.id} delay={0.05 * (i % 3)}>
              <CategoryCard category={cat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ——————————————————————— D. Best-selling candles ——————————————————————— */
function BestSellersSection({ products }) {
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
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={0.05 * (i % 4)}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ————————————————————————— E. New arrivals ————————————————————————— */
function NewArrivalsSection({ products }) {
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
        <div className="mt-9 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={0.05 * (i % 4)}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ————————————————————————— F. Custom promo ————————————————————————— */
function CustomPromo() {
  const occasions = [
    "Birthdays",
    "Weddings",
    "Anniversaries",
    "Baby Showers",
    "Festivals",
    "Return Gifts",
    "Corporate Gifting",
    "Every Special Occasion",
  ];
  return (
    <section className="relative overflow-hidden bg-espresso py-20 lg:py-28">
      <span
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full border border-gold/10"
        aria-hidden="true"
      />
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="eyebrow !text-gold">Customised Candles</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl lg:text-[2.75rem]">
            Crafted Around <em className="text-gold">Your Story</em>
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-beige/85">
            Names, dates, messages, colours and fragrance — tell us the occasion and we design a
            candle that could only belong to that moment. Perfect when the gift has to say exactly
            what you mean.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {occasions.map((o) => (
              <span
                key={o}
                className="border border-ivory/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] text-beige/80 transition hover:border-gold/60 hover:text-gold"
              >
                {o}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/custom-candle" className="btn-caramel">
              Customize Your Candle <Sparkles className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => document.getElementById("contact-us")?.scrollIntoView({ behavior: "smooth" })}
              className="btn-outline-light"
            >
              Talk to Us
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative">
          <span className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-gold/50" aria-hidden="true" />
          <img
            src="/images/cat-customized.jpg"
            alt="Customised candle with gold detailing — personalised for a special occasion"
            className="aspect-[4/3] w-full border border-ivory/15 object-cover shadow-lift"
            loading="lazy"
          />
          <span className="absolute -bottom-3 -left-3 h-24 w-24 border-b border-l border-gold/50" aria-hidden="true" />
        </Reveal>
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
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Why Dream Shine"
          title="Why Choose Us"
          description="Handcrafted with love, made from clean and mindful ingredients."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={0.05 * i}>
              <div className="group flex h-full flex-col items-center gap-3 border border-brown/12 bg-white/70 px-5 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/60 text-caramel-dark transition-colors duration-300 group-hover:bg-espresso group-hover:text-gold">
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="font-display text-[15px] leading-snug text-espresso">{item.label}</p>
                <p className="text-[12px] leading-relaxed text-brown/75">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ———————————————————————— H. Contact Us (WhatsApp & Instagram) ———————————————————————— */
function ContactSection({ business }) {
  const { whatsappConfigured, orderOnWhatsApp } = useMessaging();

  const handleWhatsAppEnquiry = () => {
    if (!whatsappConfigured) {
      window.alert(
        `WhatsApp number not set up yet. ${business.whatsappDisplayHint}\n\nPlease message us on Instagram instead: @${business.instagramUsername}`
      );
      return;
    }
    orderOnWhatsApp("Hello Dream Shine Candles!\n\nI have an enquiry about your candles.\n\nThank you!");
  };

  return (
    <section id="contact-us" className="bg-cream/70 py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          // eyebrow="Say Hello"
          title="Contact Us"
          description={business.contactNote || "Reach us directly on WhatsApp or Instagram for orders, custom candles and gift hampers."}
        />
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal>
            <button
              type="button"
              onClick={handleWhatsAppEnquiry}
              className="group flex h-full w-full flex-col items-center gap-3 border border-brown/12 bg-white/85 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/60 text-caramel-dark transition-colors duration-300 group-hover:bg-espresso group-hover:text-gold">
                <WhatsAppGlyph className="h-5 w-5" />
              </span>
              <p className="font-display text-lg text-espresso">WhatsApp</p>
              <p className="text-[13px] text-brown/75">Chat with us</p>
            </button>
          </Reveal>

          <Reveal delay={0.06}>
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full w-full flex-col items-center gap-3 border border-brown/12 bg-white/85 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/60 text-caramel-dark transition-colors duration-300 group-hover:bg-espresso group-hover:text-gold">
                <Instagram className="h-5 w-5" />
              </span>
              <p className="font-display text-lg text-espresso">Instagram</p>
              <p className="text-[13px] text-brown/75">@{business.instagramUsername}</p>
            </a>
          </Reveal>

          <Reveal delay={0.12}>
            <a
              href="mailto:dreamshine009@gmail.com"
              className="group flex h-full w-full flex-col items-center gap-3 border border-brown/12 bg-white/85 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/60 text-caramel-dark transition-colors duration-300 group-hover:bg-espresso group-hover:text-gold">
                <Mail className="h-5 w-5" />
              </span>
              <p className="font-display text-lg text-espresso">Email</p>
              <p className="text-[13px] text-brown/75">dreamshine009@gmail.com</p>
            </a>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="group flex h-full w-full flex-col items-center gap-3 border border-brown/12 bg-white/85 px-6 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-beige/60 text-caramel-dark transition-colors duration-300 group-hover:bg-espresso group-hover:text-gold">
                <MapPin className="h-5 w-5" />
              </span>
              <p className="font-display text-lg text-espresso">Location</p>
              <p className="text-[13px] text-brown/75">Surat, Gujarat</p>
            </div>
          </Reveal>
        </div>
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
