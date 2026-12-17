import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, Sparkles, Flame } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { usePageMeta } from "../hooks/usePageMeta";
import PageBanner from "../components/PageBanner";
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

  return (
    <>
      <PageBanner
        eyebrow="The Catalogue"
        title={activeCategory ? activeCategory.name : "Candle Collections"}
        description={
          activeCategory
            ? activeCategory.description
            : "Every candle is handcrafted in small batches. Find the design you love, then place your enquiry on WhatsApp or Instagram — we confirm all details personally."
        }
        image={activeCategory ? activeCategory.image : "/images/cat-scented.jpg"}
      />

      {/* Filter bar */}
      <div className="sticky top-[64px] z-30 border-b border-brown/10 bg-ivory/95 backdrop-blur-md sm:top-[68px]">
        <div className="container-x flex flex-col gap-3 py-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category chips */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <FilterChip active={activeCat === "all"} onClick={() => setParam("cat", null)}>
              All
            </FilterChip>
            {categories.map((c) => (
              <FilterChip key={c.id} active={activeCat === c.id} onClick={() => setParam("cat", c.id)}>
                {c.name}
              </FilterChip>
            ))}
          </div>

          {/* Search + filters + sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brown/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search candles…"
                aria-label="Search candles by name"
                className="input !w-48 !py-2.5 pl-9 sm:!w-56"
              />
            </div>
            <FilterChip active={activeFilter === "bestsellers"} onClick={() => setParam("filter", activeFilter === "bestsellers" ? null : "bestsellers")}>
              <Flame className="h-3.5 w-3.5" /> Best Sellers
            </FilterChip>
            <FilterChip active={activeFilter === "new"} onClick={() => setParam("filter", activeFilter === "new" ? null : "new")}>
              <Sparkles className="h-3.5 w-3.5" /> New Arrivals
            </FilterChip>

          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="py-14 lg:py-16">
        <div className="container-x">

          {filtered.length > 0 ? (
            <motion.div layout className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((p) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <ProductCard product={p} />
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
                  <button onClick={() => { setQuery(""); setParam("cat", null); setParam("filter", null); }} className="btn-outline">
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

function FilterChip({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`chip shrink-0 ${active
          ? "border-brown bg-brown text-ivory"
          : "border-brown/25 bg-white/70 text-brown hover:border-brown"
        }`}
    >
      {children}
    </button>
  );
}
