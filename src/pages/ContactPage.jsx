import { useState } from "react";
import { Instagram, Send, CircleAlert, ChevronDown } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { usePageMeta } from "../hooks/usePageMeta";
import { useMessaging, buildContactEnquiryMessage, copyToClipboard } from "../utils/messaging";
import PageBanner from "../components/PageBanner";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import WhatsAppGlyph from "../components/WhatsAppGlyph";

/** Contact Us — WhatsApp/Instagram enquiry + FAQ accordion + local enquiry form. */
export default function ContactPage() {
  usePageMeta(
    "Contact Us",
    "Reach Dream Shine Candles on WhatsApp or Instagram for orders, customised candles and gift hampers. We reply personally."
  );
  const { business, faqs } = useConfig();
  const { whatsappConfigured, orderOnWhatsApp, openInstagram, openInstagramDm, whatsappNumber } = useMessaging();
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", city: "", topic: "General enquiry", message: "" });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Please tell us your name.";
    if (!form.message.trim()) errs.message = "Please write a short message.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const sendOnWhatsApp = () => {
    if (!validate()) return;
    if (!whatsappConfigured) {
      window.alert(
        `Our WhatsApp number isn't set up yet.\n${business.whatsappDisplayHint}\n\nPlease send your message to us on Instagram instead: @${business.instagramUsername}`
      );
      return;
    }
    orderOnWhatsApp(buildContactEnquiryMessage(form));
  };

  const sendOnInstagram = async () => {
    if (!validate()) return;
    try {
      await copyToClipboard(buildContactEnquiryMessage(form));
    } catch {
      /* ignore */
    }
    openInstagramDm();
  };

  return (
    <>
      <PageBanner
        eyebrow="Say Hello"
        title="Contact Dream Shine Candles"
        description={business.contactNote}
        image="/images/cat-jar.jpg"
      >
        <button onClick={() => whatsappConfigured ? orderOnWhatsApp("Hello Dream Shine Candles!\n\nI have an enquiry.\n\nThank you!") : window.alert(`WhatsApp number not set up yet. ${business.whatsappDisplayHint}`)} className="btn-caramel">
          <WhatsAppGlyph className="h-4 w-4" /> WhatsApp Enquiry
        </button>
        <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
          <Instagram className="h-4 w-4" /> Message on Instagram
        </a>
      </PageBanner>

      {/* Contact cards + form */}
      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:py-20">
        <Reveal>
          <p className="eyebrow">Reach Us</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-espresso sm:text-4xl">
            We Reply Between Pours
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-brown/85">
            The fastest way to reach us is a direct message — we'll talk through designs,
            customisation, delivery dates and everything in between.
          </p>

          <div className="mt-8 space-y-4">
            <button
              onClick={() =>
                whatsappConfigured
                  ? orderOnWhatsApp("Hello Dream Shine Candles!\n\nI have an enquiry about your candles.\n\nThank you!")
                  : window.alert(`WhatsApp number not set up yet. ${business.whatsappDisplayHint}`)
              }
              className="flex w-full items-center gap-4 border border-brown/15 bg-white/80 px-6 py-5 text-left transition hover:border-gold/60 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366]/15 text-[#128C4A]">
                <WhatsAppGlyph className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-lg text-espresso">WhatsApp</span>
                <span className="block text-[13px] text-brown/75">Quickest for orders & custom quotes</span>
              </span>
            </button>

            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center gap-4 border border-brown/15 bg-white/80 px-6 py-5 text-left transition hover:border-gold/60 hover:shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-caramel/15 text-caramel-dark">
                <Instagram className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-display text-lg text-espresso">Instagram</span>
                <span className="block text-[13px] text-brown/75">@{business.instagramUsername} — DMs open</span>
              </span>
            </a>

            <div className="border border-brown/15 bg-white/80 px-6 py-5">
              <p className="flex gap-2 text-[12px] leading-relaxed text-brown/75">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
                We don't publish a street address or email — all enquiries are handled personally
                through WhatsApp and Instagram so nothing gets lost in an inbox.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Enquiry form → WhatsApp message */}
        <Reveal delay={0.12}>
          <div className="border border-brown/15 bg-white/80 p-7 shadow-soft sm:p-9">
            <h2 className="font-display text-2xl text-espresso sm:text-3xl">Send an Enquiry</h2>
            <p className="mt-2 text-[13px] leading-relaxed text-brown/75">
              Fill this in and we'll generate a tidy WhatsApp message for you — the form sends
              through WhatsApp, not to a server.
            </p>
            <form
              className="mt-6 space-y-4"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                sendOnWhatsApp();
              }}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-name" className="label">Your name *</label>
                  <input id="c-name" className="input" value={form.name} onChange={set("name")} placeholder="Name" />
                  {errors.name && <p className="mt-1 text-xs text-red-800">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="c-city" className="label">City</label>
                  <input id="c-city" className="input" value={form.city} onChange={set("city")} placeholder="City (optional)" />
                </div>
              </div>
              <div>
                <label htmlFor="c-topic" className="label">Topic</label>
                <select id="c-topic" className="input" value={form.topic} onChange={set("topic")}>
                  <option>General enquiry</option>
                  <option>Order enquiry</option>
                  <option>Customised candle</option>
                  <option>Gift hampers</option>
                  <option>Bulk / return gifts</option>
                  <option>Festival collections</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="label">Message *</label>
                <textarea id="c-msg" rows={4} className="input resize-none" value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value.slice(0, 400) }))} placeholder="Tell us what you're dreaming up…" />
                {errors.message && <p className="mt-1 text-xs text-red-800">{errors.message}</p>}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <button type="submit" className="btn-primary">
                  <WhatsAppGlyph className="h-4 w-4" /> Send via WhatsApp
                </button>
                <button type="button" onClick={sendOnInstagram} className="btn-outline">
                  <Instagram className="h-4 w-4" /> Copy for Instagram
                </button>
              </div>
            </form>
          </div>
        </Reveal>
      </section>

      {/* FAQs */}
      {/* <section id="faqs" className="bg-cream/70 py-16 lg:py-24 scroll-mt-24">
        <div className="container-x">
          <SectionHeading eyebrow="Good to Know" title="Frequently Asked Questions" />
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={0.04 * i}>
                <div className="border border-brown/12 bg-ivory">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                    aria-expanded={openFaq === i}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-display text-[16px] text-espresso">{f.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-caramel-dark transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <p className="border-t border-brown/10 px-6 py-4 text-[13.5px] leading-relaxed text-brown/85">
                      {f.a}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section> */}
    </>
  );
}
