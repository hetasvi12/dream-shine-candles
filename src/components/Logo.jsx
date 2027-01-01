import { Link } from "react-router-dom";
import { useConfig } from "../context/useConfig";

/** Brand logotype — flame logo + wordmark. */
export default function Logo({ tone = "dark", compact = false }) {
  const { business } = useConfig();
  const isLight = tone === "light";

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Link
      to="/"
      onClick={handleClick}
      className="flex items-center gap-2.5"
      aria-label={`${business.brandName} — Home`}
    >
      <img src="/images/flame.svg" alt="" aria-hidden="true" className="h-10 w-auto shrink-0" />
      {!compact && (
        <span className="leading-none">
          <span
            className={`block font-display text-[1.35rem] font-semibold tracking-wide ${isLight ? "text-ivory" : "text-espresso"
              }`}
          >
            Dream Shine
          </span>
          <span
            className={`mt-0.5 block text-[10px] font-medium uppercase tracking-[0.42em] ${isLight ? "text-gold" : "text-caramel"
              }`}
          >
            Candles
          </span>
        </span>
      )}
    </Link>
  );
}