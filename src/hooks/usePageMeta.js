import { useEffect } from "react";

const BRAND = "Dream Shine Candles";

/** Sets an SEO-friendly document title and meta description per page. */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${BRAND}` : `${BRAND} — Handcrafted Luxury Candles`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "description");
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", description);
    }
  }, [title, description]);
}
