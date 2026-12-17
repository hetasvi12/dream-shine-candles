import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Info, X } from "lucide-react";
import { useUI } from "../context/useUI";
import { createPortal } from "react-dom";

/** Lightweight toast notifications (rendered via portal). */
export default function Toasts() {
  const { toasts, dismissToast } = useUI();
  return createPortal(
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[85] flex w-full max-w-md -translate-x-1/2 flex-col gap-2 px-4">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            className={`pointer-events-auto flex items-center gap-3 border px-4 py-3 shadow-lift ${
              t.type === "error"
                ? "border-caramel/50 bg-espresso text-ivory"
                : "border-gold/40 bg-espresso text-ivory"
            }`}
            role="status"
          >
            {t.type === "error" ? (
              <Info className="h-4 w-4 shrink-0 text-gold" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
            )}
            <p className="flex-1 text-xs leading-relaxed">{t.message}</p>
            <button
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="text-ivory/60 transition hover:text-ivory"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}
