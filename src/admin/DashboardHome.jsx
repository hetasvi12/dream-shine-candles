import { Link } from "react-router-dom";
import { Package, FolderOpen, Flame, Sparkles, ClipboardList, ArrowUpRight } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { formatDateTime, itemCountLabel } from "../utils/format";

/** Dashboard overview — content stats + recent local enquiries. */
export default function DashboardHome() {
  const { products, categories, enquiries, dispatch } = useConfig();

  const bestSellers = products.filter((p) => p.bestSeller).length;
  const newArrivals = products.filter((p) => p.isNew).length;
  const hidden = products.filter((p) => p.visible === false).length;

  const stats = [
    { label: "Total Products", value: products.length, icon: Package, sub: `${hidden} hidden` },
    { label: "Categories", value: categories.length, icon: FolderOpen, sub: "collections" },
    { label: "Best Sellers", value: bestSellers, icon: Flame, sub: "featured on home" },
    { label: "New Arrivals", value: newArrivals, icon: Sparkles, sub: "marked new" },
    { label: "Local Enquiries", value: enquiries.length, icon: ClipboardList, sub: "saved in this browser" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section className="border border-brown/15 bg-espresso px-6 py-8 text-ivory shadow-soft sm:px-10 sm:py-10">
        <p className="eyebrow !text-gold">Dream Shine Candles</p>
        <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
          Welcome back to your studio dashboard
        </h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-beige/80">
          Manage products, categories, homepage content and business settings — all saved locally in
          this browser. Changes appear instantly on the live website preview.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/admin/products" className="btn-caramel !px-5 !py-2.5">Manage Products</Link>
          <Link to="/admin/settings" className="btn-outline-light !px-5 !py-2.5">Export / Import Data</Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="border border-brown/15 bg-white/85 px-5 py-5 shadow-soft">
            <s.icon className="h-5 w-5 text-caramel-dark" />
            <p className="mt-3 font-display text-3xl text-espresso">{s.value}</p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-brown/70">{s.label}</p>
            <p className="mt-0.5 text-[11px] text-brown/50">{s.sub}</p>
          </div>
        ))}
      </section>

      {/* Recent enquiries */}
      <section className="border border-brown/15 bg-white/85 shadow-soft">
        <header className="flex items-center justify-between border-b border-brown/10 px-6 py-4">
          <h2 className="font-display text-xl text-espresso">Recent Enquiries</h2>
          {enquiries.length > 0 && (
            <button
              onClick={() => dispatch({ type: "CLEAR_ENQUIRIES" })}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-brown/60 underline underline-offset-4 transition hover:text-red-800"
            >
              <Trash2 className="h-3 w-3" /> Clear all
            </button>
          )}
        </header>
        {enquiries.length === 0 ? (
          <p className="px-6 py-8 text-center text-sm text-brown/65">
            No enquiries yet. When a visitor places an order enquiry on this device, it appears here
            with its reference number.
          </p>
        ) : (
          <ul className="divide-y divide-brown/10">
            {enquiries.slice(0, 6).map((e) => (
              <li key={e.ref} className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
                <div>
                  <p className="font-medium text-espresso">{e.ref}</p>
                  <p className="text-[11px] text-brown/60">
                    {formatDateTime(e.date)} · {itemCountLabel(e.itemCount)} · via{" "}
                    {e.method === "whatsapp" ? "WhatsApp" : "Instagram"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="bg-gold/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-caramel-dark">
                    {e.status || "Enquiry Prepared"}
                  </span>
                  <Link to="/my-enquiries" className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-caramel-dark hover:text-espresso">
                    View <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Demo disclaimer */}
      <p className="border border-brown/15 bg-white/70 px-5 py-4 text-[12px] leading-relaxed text-brown/75">
        This is a frontend-only demo dashboard: content is stored in this browser (localStorage) and
        is not automatically synchronised with other devices or website visitors. To publish your
        edits for everyone, use Export Website Data and share the JSON with your developer for
        static redeployment — see the README for the full workflow.
      </p>
    </div>
  );
}
