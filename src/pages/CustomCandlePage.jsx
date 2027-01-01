import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CircleAlert,
  ImagePlus,
  Instagram,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { usePageMeta } from "../hooks/usePageMeta";
import {
  useMessaging,
  buildCustomEnquiryMessage,
  copyToClipboard,
  waUrl,
} from "../utils/messaging";
import { compressImageToDataUrl } from "../utils/image";
import PageBanner from "../components/PageBanner";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import WhatsAppGlyph from "../components/WhatsAppGlyph";

/** ——— Option presets — matched to the products in src/data/products.js ———
 *  If you add a new kind of candle or fragrance to products.js, add it here too. */
const CANDLE_TYPES = [
  "Flower Candle",          // rose, peony, lotus, daisy, tealights
  "Jar Candle",             // heart, daisy, mini rose, sand wax, coffee latte
  "Scented Candle",
  "Coconut Shell Candle",
  "Pillar Candle",          // wedding pillars
  "Sculpted Candle",        // swan, teddy, tulip, hand in hand, lady
  "Bubble Candle",
  "Urli Candle",
  "Diya Set",
  "Laddu Candle",
  "Candle Bouquet",
  "Scented Wax Sachet",
  "Not sure — suggest me",
];
// Every fragrance used across your products
const FRAGRANCES = [
  "Rose",
  "Jasmine",
  "Vanilla",
  "Lavender",
  "Sandalwood",
  "Coconut",
  "Coffee",
  "Mocha",
  "Lemon",
  "Saffron",
  "Cardamom",
  "Unscented",
  "Open to suggestions",
];
const OCCASIONS = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Baby Shower",
  "Housewarming",
  "Festival",
  "Return Gifts",
  "Corporate Gifting",
  "Other",
];
const COLOUR_SWATCHES = [
  { name: "Ivory", hex: "#F1E9DA" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Blush Pink", hex: "#E8B4B8" },
  { name: "Deep Pink", hex: "#C96A82" },
  { name: "Peach", hex: "#F3C2A6" },
  { name: "Lavender", hex: "#C8B7D8" },
  { name: "Beige", hex: "#E5D5C0" },
  { name: "Caramel", hex: "#BC8B5E" },
  { name: "Gold", hex: "#C0A25D" },
  { name: "Red", hex: "#B83B48" },
  { name: "Yellow", hex: "#F2D06B" },
  { name: "Powder Blue", hex: "#B9C7D3" },
  { name: "Sage", hex: "#B7C4B0" },
  { name: "Espresso", hex: "#302117" },
];

const initial = {
  candleType: "",
  fragrance: "",
  colour: "",
  occasion: "",
  message: "",
  requirements: "",
  quantity: 1,
};

/** Custom Candle — interactive two-column customization builder (frontend-only). */
export default function CustomCandlePage() {
  usePageMeta(
    "Custom Candles",
    "Design a customised candle — choose the type, fragrance, colour, occasion and your personal message. Dream Shine Candles crafts it by hand."
  );
  const { dispatch } = useConfig();
  const { addItem } = useCart();
  const { showToast, openCart } = useUI();
  const { whatsappConfigured, orderOnWhatsApp, openInstagramDm, whatsappNumber } = useMessaging();
  const navigate = useNavigate();
  const fileRef = useRef(null);

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [referenceImage, setReferenceImage] = useState(null);
  const [imageName, setImageName] = useState("");
  const [imageNote, setImageNote] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.candleType) errs.candleType = "Please choose a candle type.";
    if (!form.occasion) errs.occasion = "Please tell us the occasion.";
    if (form.message.length > 120) errs.message = "Keep the message under 120 characters.";
    if (form.quantity < 1) errs.quantity = "Quantity must be at least 1.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 760, quality: 0.7 });
      setReferenceImage(dataUrl);
      setImageName(file.name);
      setImageNote(true);
    } catch (err) {
      showToast(err.message || "Could not read that image.", "error");
    }
  };

  const clearImage = () => {
    setReferenceImage(null);
    setImageName("");
    if (fileRef.current) fileRef.current.value = "";
  };

  const line = useMemo(
    () => ({
      productId: "custom-candle",
      name: `Customised Candle${form.occasion ? ` — ${form.occasion}` : ""}`,
      image: referenceImage || "/images/cat-customized.jpg",
      fragrance: form.fragrance,
      colour: form.colour,
      personalization: form.message,
      notes: [
        form.candleType && `Type: ${form.candleType}`,
        form.occasion && `Occasion: ${form.occasion}`,
        form.requirements && `Requirements: ${form.requirements}`,
        referenceImage ? "Reference image attached in chat" : "",
      ]
        .filter(Boolean)
        .join(" · "),
      quantity: form.quantity,
      isCustom: true,
    }),
    [form, referenceImage]
  );

  const handleAddToCart = () => {
    if (!validate()) {
      showToast("Please complete the highlighted fields.", "error");
      return;
    }
    addItem(line);
    showToast("Your customised candle has been added to the cart.");
    openCart();
  };

  const enquiryMessage = () => buildCustomEnquiryMessage(form, Boolean(referenceImage));

  const handleWhatsApp = () => {
    if (!validate()) {
      showToast("Please complete the highlighted fields first.", "error");
      return;
    }
    if (!whatsappConfigured) {
      showToast(`Our WhatsApp number isn't set up yet — please DM us on Instagram instead.`, "error");
      openInstagramDm();
      return;
    }
    orderOnWhatsApp(enquiryMessage());
  };

  const handleInstagram = async () => {
    if (!validate()) {
      showToast("Please complete the highlighted fields first.", "error");
      return;
    }
    try {
      await copyToClipboard(enquiryMessage());
      showToast("Customisation details copied — paste them into our Instagram DM.");
    } catch {
      showToast("Could not copy automatically — please write your enquiry in the DM.", "error");
    }
    openInstagramDm();
  };

  return (
    <>
      <PageBanner
        eyebrow="Customised Candles"
        title="Design a Candle That Tells Your Story"
        description="Pick the type, fragrance, colour and occasion — add your message and we craft a one-of-one candle by hand. We confirm every detail with you personally before pouring."
        image="/images/cat-customized.jpg"
      >
        <a
          href={whatsappConfigured ? waUrl(whatsappNumber, "Hello! I'd like to customize a candle.") : undefined}
          target={whatsappConfigured ? "_blank" : undefined}
          rel="noopener noreferrer"
          onClick={(e) => !whatsappConfigured && (e.preventDefault(), handleWhatsApp())}
          className="btn-caramel"
        >
          <WhatsAppGlyph className="h-4 w-4" /> Quick WhatsApp Enquiry
        </a>
      </PageBanner>

      <section className="container-x py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
          {/* ——— Form ——— */}
          <Reveal>
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                handleAddToCart();
              }}
              className="space-y-8"
            >
              {/* 1. Candle type */}
              <Step number={1} title="Select candle type" error={errors.candleType}>
                <div className="flex flex-wrap gap-2">
                  {CANDLE_TYPES.map((t) => (
                    <ChoiceChip
                      key={t}
                      active={form.candleType === t}
                      onClick={() => setForm((f) => ({ ...f, candleType: t }))}
                    >
                      {t}
                    </ChoiceChip>
                  ))}
                </div>
              </Step>

              {/* 2. Fragrance */}
              <Step number={2} title="Select fragrance" hint="Optional">
                <div className="flex flex-wrap gap-2">
                  {FRAGRANCES.map((f) => (
                    <ChoiceChip
                      key={f}
                      active={form.fragrance === f}
                      onClick={() => setForm((f2) => ({ ...f2, fragrance: f }))}
                    >
                      {f}
                    </ChoiceChip>
                  ))}
                </div>
              </Step>

              {/* 3. Colour */}
              <Step number={3} title="Select candle colour" hint="Optional">
                <div className="flex flex-wrap gap-2.5">
                  {COLOUR_SWATCHES.map((c) => {
                    const active = form.colour === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() =>
                          setForm((f) => ({ ...f, colour: active ? "" : c.name }))
                        }
                        aria-pressed={active}
                        className={`flex items-center gap-2 border px-3 py-2 text-xs transition ${
                          active
                            ? "border-brown bg-brown text-ivory"
                            : "border-brown/25 bg-white/70 text-brown hover:border-brown"
                        }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-brown/30"
                          style={{ backgroundColor: c.hex }}
                          aria-hidden="true"
                        />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
                <input
                  type="text"
                  value={form.colour}
                  onChange={(e) => setForm((f) => ({ ...f, colour: e.target.value.slice(0, 60) }))}
                  className="input mt-3 !w-64"
                  placeholder="…or type a custom colour"
                  aria-label="Custom colour"
                />
              </Step>

              {/* 4. Occasion */}
              <Step number={4} title="Select occasion" error={errors.occasion}>
                <div className="flex flex-wrap gap-2">
                  {OCCASIONS.map((o) => (
                    <ChoiceChip key={o} active={form.occasion === o} onClick={() => setForm((f) => ({ ...f, occasion: o }))}>
                      {o}
                    </ChoiceChip>
                  ))}
                </div>
              </Step>

              {/* 5. Message */}
              <Step number={5} title="Personalized message" hint="Optional but lovely" error={errors.message}>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value.slice(0, 120) }))}
                  rows={3}
                  className="input resize-none"
                  placeholder="e.g. Happy 30th, Meera! · Forever begins today — Aarav & Diya"
                  aria-label="Personalized message"
                />
                <p className="mt-1.5 text-[11px] text-brown/60">{form.message.length}/120 characters</p>
              </Step>

              {/* 6. Additional requirements */}
              <Step number={6} title="Additional requirements" hint="Optional">
                <textarea
                  value={form.requirements}
                  onChange={(e) => setForm((f) => ({ ...f, requirements: e.target.value.slice(0, 300) }))}
                  rows={3}
                  className="input resize-none"
                  placeholder="Delivery date, gift wrapping, ribbon colour, return-gift quantities…"
                  aria-label="Additional requirements"
                />
              </Step>

              {/* 7. Reference image */}
              <Step
                number={7}
                title="Upload a reference image"
                hint="Optional — attach it in your chat too"
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="hidden"
                  id="reference-upload"
                />
                {referenceImage ? (
                  <div className="flex items-center gap-4 border border-brown/20 bg-white/70 p-4">
                    <img
                      src={referenceImage}
                      alt="Uploaded candle design reference"
                      className="h-24 w-24 border border-brown/15 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm text-espresso">{imageName}</p>
                      <p className="mt-1 text-xs text-brown/70">Preview — looks good!</p>
                      <div className="mt-2 flex gap-3">
                        <button type="button" onClick={() => fileRef.current?.click()} className="text-[11px] uppercase tracking-[0.14em] text-caramel-dark underline underline-offset-4">
                          Replace
                        </button>
                        <button type="button" onClick={clearImage} className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-brown/60 underline underline-offset-4 hover:text-red-800">
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex w-full flex-col items-center justify-center gap-2 border border-dashed border-brown/35 bg-white/50 px-6 py-8 text-brown/70 transition hover:border-caramel hover:text-caramel-dark"
                  >
                    <ImagePlus className="h-6 w-6" />
                    <span className="text-sm">Choose an inspiration photo (JPG, PNG or WebP)</span>
                  </button>
                )}
                {imageNote && (
                  <p className="mt-3 flex gap-2 text-xs leading-relaxed text-brown/80">
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
                    Reminder: your reference image stays on this device. Please attach it manually to
                    your WhatsApp or Instagram conversation — external links can't upload local files.
                  </p>
                )}
              </Step>

              {/* 8. Quantity */}
              <Step number={8} title="Quantity" error={errors.quantity}>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-brown/25 bg-white/70">
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, quantity: Math.max(1, f.quantity - 1) }))}
                      className="p-3 text-brown transition hover:bg-beige/50 disabled:opacity-30"
                      disabled={form.quantity <= 1}
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-10 text-center font-medium text-espresso" aria-live="polite">
                      {form.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, quantity: Math.min(99, f.quantity + 1) }))}
                      className="p-3 text-brown transition hover:bg-beige/50"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-brown/70">Planning return gifts? Mention it in requirements — we'll help.</p>
                </div>
              </Step>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 border-t border-brown/10 pt-6">
                <button type="submit" className="btn-primary">
                  <ShoppingBag className="h-4 w-4" /> Add to Cart
                </button>
                <button type="button" onClick={handleWhatsApp} className="btn-caramel">
                  <WhatsAppGlyph className="h-4 w-4" /> WhatsApp Enquiry
                </button>
                <button type="button" onClick={handleInstagram} className="btn-outline">
                  <Instagram className="h-4 w-4" /> Instagram Enquiry
                </button>
              </div>
            </form>
          </Reveal>

          {/* ——— Live summary ——— */}
          <Reveal delay={0.12}>
            <div className="lg:sticky lg:top-28">
              <div className="border border-brown/15 bg-white/80 shadow-soft">
                <div className="border-b border-brown/10 bg-espresso px-6 py-4">
                  <p className="eyebrow !text-gold">Your Custom Candle</p>
                  <h2 className="mt-1 font-display text-2xl text-ivory">Selection Summary</h2>
                </div>
                <div className="relative">
                  <img
                    src={referenceImage || "/images/cat-customized.jpg"}
                    alt="Your custom candle design reference"
                    className="aspect-[16/9] w-full border-b border-brown/10 object-cover"
                  />
                  <span className="absolute left-4 top-4 bg-espresso/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-gold">
                    One of a kind
                  </span>
                </div>
                <dl className="space-y-3 px-6 py-5 text-sm">
                  <SummaryRow label="Candle type" value={form.candleType} />
                  <SummaryRow label="Fragrance" value={form.fragrance} />
                  <SummaryRow label="Colour" value={form.colour} />
                  <SummaryRow label="Occasion" value={form.occasion} />
                  <SummaryRow label="Message" value={form.message} />
                  <SummaryRow label="Requirements" value={form.requirements} />
                  <SummaryRow label="Reference image" value={referenceImage ? "Attached ✓" : "—"} />
                  <SummaryRow label="Quantity" value={String(form.quantity)} />
                </dl>
                <div className="border-t border-gold/30 bg-gold/10 px-6 py-4">
                  <p className="text-[13px] font-medium leading-relaxed text-brown">
                    Every candle is uniquely crafted for you. Contact us for pricing and
                    customization details.
                  </p>
                </div>
                <div className="border-t border-brown/10 px-6 py-4">
                  <p className="flex gap-2 text-[11px] leading-relaxed text-brown/70">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel-dark" />
                    Add to cart to combine with other candles, then place one enquiry with your whole
                    selection.
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate("/collections")}
                className="mt-5 text-[12px] font-semibold uppercase tracking-[0.16em] text-caramel-dark underline underline-offset-8 transition hover:text-espresso"
              >
                Or explore ready-made collections →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream/70 py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="How It Works"
            title="From Your Idea to a Glowing Gift"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              ["Share your idea", "Fill the form or simply message us with your occasion, colours, fragrance and words."],
              ["We craft it", "We confirm the design details with you, then pour and finish your candle by hand."],
              ["You receive it", "Delivery and payment are arranged personally in your WhatsApp or Instagram chat."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={0.08 * i}>
                <div className="h-full border border-brown/12 bg-ivory px-7 py-8 text-center">
                  <p className="font-display text-3xl text-gold">{i + 1}</p>
                  <h3 className="mt-3 font-display text-lg text-espresso">{t}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-brown/80">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto mt-10 max-w-xl text-center text-[13px] leading-relaxed text-brown/75"
          >
            Note: reference images are handled locally — remember to attach yours manually in the
            WhatsApp or Instagram conversation, since external links can't upload files from your
            device.
          </motion.p>
        </div>
      </section>
    </>
  );
}

function Step({ number, title, hint, error, children }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-espresso font-display text-[13px] text-gold">
          {number}
        </span>
        <h3 className="font-display text-lg text-espresso">{title}</h3>
        {hint && <span className="text-[11px] uppercase tracking-[0.14em] text-brown/50">({hint})</span>}
        {error && <span className="text-xs font-medium text-red-800">{error}</span>}
      </div>
      {children}
    </div>
  );
}

function ChoiceChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`chip ${active ? "border-brown bg-brown text-ivory" : "border-brown/25 bg-white/70 text-brown hover:border-brown"}`}
    >
      {children}
    </button>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-[11px] uppercase tracking-[0.16em] text-brown/60">{label}</dt>
      <dd className="max-w-[60%] text-right font-medium text-espresso">{value || "—"}</dd>
    </div>
  );
}