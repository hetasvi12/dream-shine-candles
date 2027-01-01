import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Flame, Search, Sparkles, X } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { usePageMeta } from "../hooks/usePageMeta";
import ProductCard from "../components/ProductCard";
import EmptyState, { EmptyStateAction } from "../components/EmptyState";

/**
 * Collections — full catalogue with category filter, search,
 * best-seller / new-arrival filters and animated grid. No prices.
 */
export default function CollectionsPage() {
  usePageMeta(
    "Candle Collections",
    "Browse all Dream Shine Candles collections — floral candles, celebration candles, festive collection, home fragrance (including wax sachets), luxury jar candles and gifts & hampers."
  );
  const { categories, products } = useConfig();
  const [params, setParams] = useSearchParams();

  const activeCat = params.get("cat") || "all";
  const activeFilter = params.get("filter") || "all";
  const [query, setQuery] = useState("");

  const visible = useMemo(() => products.filter((p) => p.visible !== false), [products]);

  const filtered = useMemo(() => {
    let list = visible;
    if (activeCat !== "all") list = list.filter((p) => p.category === activeCat);
    if (activeFilter === "bestsellers") list = list.filter((p) => p.bestSeller);
    if (activeFilter === "new") list = list.filter((p) => p.isNew);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.shortDescription || "").toLowerCase().includes(q) ||
          (p.description || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [visible, activeCat, activeFilter, query]);

  const setParam = (key, value) => {
    // Read the live URL so consecutive updates in one handler don't use stale params
    const next = new URLSearchParams(window.location.search);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const activeCategory = categories.find((c) => c.id === activeCat);

  const pageTitle = activeCategory ? activeCategory.name : "Candle Collections";
  const pageText = activeCategory
    ? activeCategory.description
    : "Every candle is handcrafted in small batches. Find the design you love, then place your enquiry on WhatsApp or Instagram — we confirm all details personally.";
  const hasFilters = activeCat !== "all" || activeFilter !== "all" || query.trim() !== "";

  const clearAll = () => {
    setQuery("");
    setParams(new URLSearchParams(), { replace: true });
  };

  return (
    <>
      {/* ——— Light page header (sits below the fixed white navbar) ——— */}
      <header className="mt-[72px] border-b border-brown/10 bg-cream/60">
        <div className="container-x py-10 lg:py-12">
          {/* breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-brown/60">
            <Link to="/" className="transition hover:text-caramel-dark">Home</Link>
            <ChevronRight className="h-3 w-3" />
            {activeCategory ? (
              <>
                <button type="button" onClick={() => setParam("cat", null)} className="uppercase tracking-[0.16em] transition hover:text-caramel-dark">
                  Collections
                </button>
                <ChevronRight className="h-3 w-3" />
                <span className="text-espresso">{activeCategory.name}</span>
              </>
            ) : (
              <span className="text-espresso">Collections</span>
            )}
          </nav>

          <h1 className="mt-4 font-display text-3xl leading-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-brown/75 sm:text-[15px]">{pageText}</p>
        </div>
      </header>

      {/* ——— Filter bar (sticks under the navbar while scrolling) ——— */}
      <div className="sticky top-[72px] z-30 border-b border-brown/10 bg-white/95 backdrop-blur-md">
        <div className="container-x py-3.5">
          {/* Row 1: categories — one line, swipe sideways on small screens */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 [&::-webkit-scrollbar]:hidden">
            <FilterChip active={activeCat === "all"} onClick={() => setParam("cat", null)}>
              All
            </FilterChip>
            {categories.map((c) => (
              <FilterChip key={c.id} active={activeCat === c.id} onClick={() => setParam("cat", c.id)}>
                {c.name}
              </FilterChip>
            ))}
          </div>

          {/* Row 2: count · quick filters · search */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-[12px] text-brown/70" aria-live="polite">
              <span className="font-semibold text-espresso">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "candle" : "candles"}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearAll}
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-caramel-dark underline-offset-4 hover:underline"
              >
                <X className="h-3 w-3" /> Clear
              </button>
            )}

            <div className="ml-auto flex w-full flex-wrap items-center gap-2 sm:w-auto">
              <ToggleChip
                active={activeFilter === "bestsellers"}
                onClick={() => setParam("filter", activeFilter === "bestsellers" ? null : "bestsellers")}
              >
                <Flame className="h-3.5 w-3.5" /> Best Sellers
              </ToggleChip>
              <ToggleChip
                active={activeFilter === "new"}
                onClick={() => setParam("filter", activeFilter === "new" ? null : "new")}
              >
                <Sparkles className="h-3.5 w-3.5" /> New Arrivals
              </ToggleChip>
              <div className="relative flex-1 sm:flex-none">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brown/45" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search candles…"
                  aria-label="Search candles by name"
                  className="h-10 w-full rounded-full border border-brown/20 bg-ivory/70 pl-10 pr-4 text-[13px] text-espresso placeholder:text-brown/45 focus:border-caramel focus:outline-none sm:w-56"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ——— Grid ——— */}
      <section className="py-10 lg:py-12">
        <div className="container-x">
          {filtered.length > 0 ? (
            <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={p} index={i % 4} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <EmptyState
              title="No candles match your search"
              message="Try a different keyword, clear the filters, or explore another collection."
              action={
                <>
                  <EmptyStateAction to="/collections">View All Candles</EmptyStateAction>
                  <button onClick={clearAll} className="btn-outline">
                    Clear Filters
                  </button>
                </>
              }
            />
          )}
        </div>
      </section>
    </>
  );
}

/* Category pill — one line, rounded */
function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition ${active
          ? "border-espresso bg-espresso text-ivory"
          : "border-brown/20 bg-white text-brown hover:border-brown/60 hover:text-espresso"
        }`}
    >
      {children}
    </button>
  );
}

/* Best Sellers / New Arrivals on–off toggle */
function ToggleChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[11px] font-medium uppercase tracking-[0.14em] transition ${active
          ? "border-caramel bg-caramel text-white"
          : "border-brown/20 bg-white text-brown hover:border-caramel hover:text-caramel-dark"
        }`}
    >
      {children}
    </button>
  );
}