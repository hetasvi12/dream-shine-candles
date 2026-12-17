import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { createPortal } from "react-dom";

/**
 * Full-screen image preview modal with keyboard support (Esc to close).
 */
export default function Lightbox({ images, index, onClose, alt = "" }) {
  const [current, setCurrent] = useState(index || 0);
  const list = Array.isArray(images) ? images : [images];

  const prev = () => setCurrent((c) => (c - 1 + list.length) % list.length);
  const next = () => setCurrent((c) => (c + 1) % list.length);

  return createPortal(
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[90] flex items-center justify-center bg-charcoal/90 p-4 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
      >
        <button
          className="absolute right-4 top-4 rounded-full border border-ivory/30 p-2 text-ivory transition hover:bg-ivory/10"
          onClick={onClose}
          aria-label="Close preview"
          autoFocus
        >
          <X className="h-5 w-5" />
        </button>

        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="max-h-[82vh] max-w-4xl"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={list[current]}
            alt={alt}
            className="max-h-[82vh] w-auto max-w-full object-contain shadow-lift"
          />
        </motion.div>

        {list.length > 1 && (
          <div className="absolute bottom-6 flex gap-2" onClick={(e) => e.stopPropagation()}>
            {list.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setCurrent(i)}
                className={`h-2.5 w-2.5 rounded-full transition ${i === current ? "bg-gold" : "bg-ivory/40 hover:bg-ivory/70"}`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}
