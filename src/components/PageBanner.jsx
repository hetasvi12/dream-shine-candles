import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useConfig } from "../context/useConfig";
import WhatsAppGlyph from "./WhatsAppGlyph";

/** Interior page banner used on Collections / About / Contact etc. */
export default function PageBanner({ eyebrow, title, description, image, children }) {
  const { business } = useConfig();
  return (
    <header className="relative overflow-hidden bg-espresso">
      {image && (
        <>
          <img
            src={image}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/55 to-espresso/85" />
        </>
      )}
      <div className="container-x relative py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          {eyebrow && <p className="eyebrow mb-3 !text-gold">{eyebrow}</p>}
          <h1 className="font-display text-4xl leading-tight text-ivory sm:text-5xl">{title}</h1>
          {description && (
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-beige/85">{description}</p>
          )}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </motion.div>
      </div>
      <div className="pointer-events-none absolute -right-10 -top-10 hidden opacity-[0.08] lg:block">
        <WhatsAppGlyph className="h-72 w-72 text-ivory" />
      </div>
      <nav aria-label="Breadcrumb" className="absolute bottom-0 left-0 right-0 border-t border-ivory/10">
        <div className="container-x flex items-center justify-between py-2 text-[11px] uppercase tracking-[0.2em] text-ivory/50">
          <span>
            <Link to="/" className="transition hover:text-ivory">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-ivory/80">{typeof title === "string" ? title : "Page"}</span>
          </span>
          <span className="hidden sm:block">{business.tagline}</span>
        </div>
      </nav>
    </header>
  );
}
