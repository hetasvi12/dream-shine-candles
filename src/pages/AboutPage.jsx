import { Link } from "react-router-dom";
import { ArrowRight, HandHeart, PenLine, Gift, Sparkles, MessagesSquare } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { usePageMeta } from "../hooks/usePageMeta";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

/** About Us — brand story, craftsmanship, values. Editable sample copy. */
export default function AboutPage() {
  usePageMeta(
    "About Us",
    "The Dream Shine Candles story — a handmade candle studio crafting customised candles, gift hampers and celebration designs. Handcrafted with Love, Designed to Glow."
  );
  const { business } = useConfig();

  return (
    <>
      <PageBanner
        eyebrow="Our Story"
        title="A Small Studio with a Warm Heart"
        description="Dream Shine Candles is a handmade candle studio for people who believe gifts should feel personal — poured, finished and packed with love, one small batch at a time."
        image="/images/lifestyle.jpg"
      />

      {/* Story */}
      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <Reveal className="relative">
          <span className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold/60" aria-hidden="true" />
          <img
            src="/images/cat-flower.jpg"
            alt="Hand-sculpted rose candles on a cream ceramic plate"
            className="aspect-[4/3] w-full border border-brown/10 object-cover shadow-soft"
            loading="lazy"
          />
          <span className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-gold/60" aria-hidden="true" />
        </Reveal>
        <Reveal delay={0.12}>
          <p className="eyebrow">Handmade Candle Craftsmanship</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-espresso sm:text-4xl">
            {business.tagline}
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-brown/85">
            <p>
              It started the way most handmade things do — with a table full of wax, wicks and
              curiosity, and the simple joy of watching a candle take shape. Friends asked for
              candles with names on them. Then birthdays. Then weddings. Soon, Dream Shine Candles
              was born.
            </p>
            <p>
              Today we craft scented pillars, sculpted flowers and blooms, cozy jar candles, wedding
              sets, festival diya collections and gift hampers — and our favourite thing remains the
              fully customised candle: your colours, your fragrance, your message, hand-finished
              with ribbon and detail.
            </p>
            <p>
              Every order is confirmed personally with you over WhatsApp or Instagram, because we
              believe the maker should be part of the celebration too.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-cream/70 py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Stand For"
            title="Our Brand Values"
            description="The little promises behind every candle we pour."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: HandHeart, t: "Handmade Always", d: "Poured and finished by hand in small batches — never mass-produced." },
              { icon: PenLine, t: "Made Personal", d: "Names, messages and moments worked into the design itself." },
              { icon: Gift, t: "Gift-Ready by Heart", d: "Styled and packed like the gift matters — because it does." },
              { icon: Sparkles, t: "Detail Obsessed", d: "Smooth finishes, neat ribbons, thoughtful note cards." },
              { icon: MessagesSquare, t: "Talk to the Maker", d: "Direct, honest conversations on WhatsApp and Instagram." },
            ].map((v, i) => (
              <Reveal key={v.t} delay={0.06 * i}>
                <div className="h-full border border-brown/12 bg-ivory px-6 py-7 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <v.icon className="mx-auto h-5 w-5 text-caramel-dark" />
                  <h3 className="mt-3 font-display text-[17px] text-espresso">{v.t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-brown/80">{v.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Personalized gifting band */}
      <section className="relative overflow-hidden bg-espresso py-16 lg:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow !text-gold">Personalized Gifting</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ivory sm:text-4xl">
              Gifts That Could Only Belong to <em className="text-gold">One Person</em>
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-beige/85">
              A monogram for the newlyweds. A number candle for the milestone. A hamper that says
              “thinking of you.” We love being the small detail that makes a celebration feel
              considered — and we'd love to craft yours.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/collections" className="btn-caramel">
                Explore Collections <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-outline-light">
                Contact Us
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <span className="absolute -right-3 -top-3 h-24 w-24 border-r border-t border-gold/50" aria-hidden="true" />
            <img
              src="/images/cat-hampers.jpg"
              alt="Hand-wrapped luxury candle gift hamper with dried flowers"
              className="aspect-[4/3] w-full border border-ivory/15 object-cover shadow-lift"
              loading="lazy"
            />
            <span className="absolute -bottom-3 -left-3 h-24 w-24 border-b border-l border-gold/50" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      {/* Sample content note */}
      <section className="container-x py-10">
        <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-brown/60">
          This page uses editable sample copy for the brand story. The studio owner can update it
          anytime from the admin dashboard (Admin → Homepage Management) and in the source data
          files.
        </p>
      </section>
    </>
  );
}
