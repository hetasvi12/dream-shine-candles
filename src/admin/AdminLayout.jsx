import { useState } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  FolderOpen,
  Home,
  Settings,
  ExternalLink,
  Database,
  X,
  Menu,
  Info,
} from "lucide-react";
import Logo from "../components/Logo";

/**
 * AdminLayout — frontend demo dashboard.
 * NOTE: this is NOT secure authentication. It's a local content manager;
 * changes are saved to this browser's localStorage only.
 */
export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const links = [
    { to: "/admin", label: "Dashboard Overview", icon: LayoutDashboard, end: true },
    { to: "/admin/products", label: "Product Management", icon: Package },
    { to: "/admin/categories", label: "Category Management", icon: FolderOpen },
    { to: "/admin/homepage", label: "Homepage Management", icon: Home },
    { to: "/admin/settings", label: "Business & Data", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-cream/60 lg:flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 transform bg-espresso text-ivory transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 py-5">
            <Logo tone="light" />
            <button className="text-ivory/70 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close sidebar">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mx-6 mb-4 flex items-start gap-2.5 border border-gold/30 bg-gold/10 px-4 py-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <p className="text-[11px] leading-relaxed text-beige/85">
              Frontend demo dashboard — changes save to <strong>this browser only</strong>. Use
              Export to move your content.
            </p>
          </div>
          <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Admin">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 text-[13px] font-medium tracking-wide transition ${
                    isActive
                      ? "bg-ivory/10 text-gold"
                      : "text-beige/75 hover:bg-ivory/5 hover:text-ivory"
                  }`
                }
              >
                <l.icon className="h-4 w-4" />
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-ivory/10 px-4 py-5">
            <Link
              to="/"
              className="flex items-center gap-2 px-3 py-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-beige/70 transition hover:text-ivory"
            >
              <ExternalLink className="h-4 w-4" /> View Live Website
            </Link>
            <p className="mt-3 px-3 text-[10px] leading-relaxed text-beige/40">
              Dream Shine Candles · Admin v1.0
            </p>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-charcoal/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-brown/10 bg-ivory/95 px-4 py-3.5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className="flex h-9 w-9 items-center justify-center rounded-full border border-brown/20 text-brown lg:hidden"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-caramel">Admin Dashboard</p>
              <p className="font-display text-lg leading-tight text-espresso">
                {links.find((l) => (l.end ? location.pathname === l.to : location.pathname.startsWith(l.to)))?.label || "Admin"}
              </p>
            </div>
          </div>
          <span className="hidden items-center gap-2 border border-gold/40 bg-gold/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-caramel-dark sm:flex">
            <Database className="h-3.5 w-3.5" /> Local demo — not synced
          </span>
        </header>

        <main className="flex-1 px-4 py-8 sm:px-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
