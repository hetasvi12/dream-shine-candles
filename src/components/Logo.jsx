import { Link } from "react-router-dom";
import { useConfig } from "../context/useConfig";

/** Brand logotype — candle glyph (or uploaded logo) + wordmark. */
export default function Logo({ tone = "dark", compact = false }) {
  const { business } = useConfig();
  const isLight = tone === "light";
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${business.brandName} — Home`}>
      {business.logoImage ? (
        <img
          src={business.logoImage}
          alt=""
          className="h-10 w-10 rounded-full border border-caramel/40 object-cover"
        />
      ) : (
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
            isLight ? "border-gold/50 bg-espresso/60" : "border-caramel/40 bg-beige/40"
          }`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path
              d="M12 2.6c2.6 3.4 4.2 5.2 4.2 8.2a4.2 4.2 0 1 1-8.4 0c0-3 1.6-4.8 4.2-8.2z"
              fill={isLight ? "#C0A25D" : "#BC8B5E"}
            />
            <rect x="9.4" y="16.4" width="5.2" height="4.6" rx="1" fill={isLight ? "#E5D5C0" : "#654735"} />
          </svg>
        </span>
      )}
      {!compact && (
        <span className="leading-none">
          <span
            className={`block font-display text-[1.35rem] font-semibold tracking-wide ${
              isLight ? "text-ivory" : "text-espresso"
            }`}
          >
            Dream Shine
          </span>
          <span
            className={`mt-0.5 block text-[10px] font-medium uppercase tracking-[0.42em] ${
              isLight ? "text-gold" : "text-caramel"
            }`}
          >
            Candles
          </span>
        </span>
      )}
    </Link>
  );
}
