# Dream Shine Candles — Premium Handmade Candle Website

A complete, visually rich, fully responsive React website for **Dream Shine Candles** — handmade, customised candles and gift collections.

> **Tagline:** *Handcrafted with Love, Designed to Glow.*
> **Instagram:** [@dream_shine____](https://www.instagram.com/dream_shine____/)

The design is inspired by luxury candle-brand landing pages (warm editorial palette, Playfair Display serif headings, generous whitespace, dark espresso sections) and adapted fully for Dream Shine Candles. Built as a **frontend-only** application — no backend, no database, no payments. All order enquiries flow through **WhatsApp** and **Instagram**.

---

## ✨ Features

| Area | What's included |
|---|---|
| **Home** | Cinematic hero, brand intro, 9 category cards, best-sellers grid, new arrivals, custom-candle promo, "Why choose us", testimonial carousel, Instagram gallery |
| **Collections** | All products with category filter chips, live search, best-seller / new-arrival filters, name sort, animated grid, empty state |
| **Product details** | Multi-image gallery with thumbnails + zoom lightbox, fragrance chips, colour swatches, size chips, quantity selector, personalization message, Add to Cart, Order Now (WhatsApp/Instagram), WhatsApp & Instagram enquiry, related products |
| **Custom Candle** | 9-step interactive builder (type, fragrance, colour, size, occasion, message, requirements, reference image upload + preview, quantity), live selection summary, validation, WhatsApp/Instagram enquiry |
| **Cart** | Slide-over drawer + full page, quantity controls, clear-cart confirm, options shown per line, localStorage persistence |
| **Place Order modal** | Optional name / phone / city / instructions, full order summary, **structured WhatsApp message** via `wa.me`, **Instagram flow** with *Copy Order Details* + `ig.me` deep link |
| **My Enquiries** | Local enquiry history with reference number, date, items, contact method, status labels (*Enquiry Prepared*, *Awaiting Business Confirmation*) |
| **About / Contact** | Brand story, values, FAQ accordion, enquiry form that generates a WhatsApp message |
| **Admin (`/admin`)** | Dashboard stats, product CRUD (with image upload & preview), category CRUD, homepage editor (hero, brand intro, featured collections, testimonials, gallery), business settings, JSON export/import, reset-to-defaults |
| **Everywhere** | Floating WhatsApp button, floating cart badge, back-to-top, SEO titles/meta per page, lazy-loaded images with descriptive alt text, fully responsive + keyboard-accessible modals |

### Business rules baked into the code

- ❌ No prices, discounts, totals, taxes or payment UI anywhere
- ❌ No checkout, no payment gateway, no fake order confirmation
- ✅ Browse → add to cart / customize → **Place Order via WhatsApp or Instagram**
- ✅ Pricing, availability, delivery and payment are confirmed personally in the chat
- ✅ Unconfigured WhatsApp number → helpful notice instead of a broken link

---

## 🚀 Getting Started

```bash
cd dream-shine-candles
npm install
npm run dev        # → http://localhost:5173
```

Production build & preview:

```bash
npm run build      # outputs to dist/
npm run preview    # serves the production build locally
```

Requires Node 18+. Stack: **React 18 + Vite 5 + Tailwind CSS 3 + React Router 6 + Framer Motion + Lucide icons**. Plain JavaScript/JSX throughout.

---

## 📁 Project Structure

```
src/
├── admin/                  # Frontend admin dashboard (demo)
│   ├── AdminLayout.jsx     # Sidebar + local-demo notice
│   ├── DashboardHome.jsx   # Overview stats + recent enquiries
│   ├── AdminProducts.jsx   # Product CRUD, flags, image upload
│   ├── AdminCategories.jsx # Category CRUD
│   ├── AdminHomepage.jsx   # Hero / intro / featured / testimonials / gallery
│   └── AdminSettings.jsx   # Business settings + export / import / reset
├── assets/                 # (empty — images live in /public/images)
├── components/             # Navbar, Footer, ProductCard, CategoryCard, CartDrawer,
│                           # PlaceOrderModal, Toasts, Lightbox, ConfirmDialog, etc.
├── config/
│   └── business.js         # ★ Business configuration (WhatsApp number, Instagram, brand)
├── context/
│   ├── DataContext.jsx     # Editable site store → localStorage
│   ├── CartContext.jsx     # Cart → localStorage
│   └── UIContext.jsx       # Cart drawer + toasts
├── data/                   # ★ Sample data (products, categories, testimonials, gallery, faqs, homepage)
├── hooks/                  # usePageMeta (SEO), useClickOutside
├── layouts/
│   └── SiteLayout.jsx      # Navbar + page outlet + footer + floating actions
├── pages/                  # Home, Collections, ProductDetails, CustomCandle, Cart,
│                           # MyEnquiries, About, Contact, NotFound
├── styles/index.css        # Tailwind layers + reusable component classes
└── utils/                  # messaging.js (WhatsApp/Instagram builders), format.js, image.js
```

Files marked ★ are the ones you'll edit most.

---

## 🔧 Customization Guide

### 1. Set your WhatsApp number (important!)

**Option A — code default:** edit `src/config/business.js` or create `.env` from `.env.example`:

```
VITE_WHATSAPP_NUMBER=919876543210     # digits only, with country code
```

**Option B — live:** open `/admin` → *Business & Data* → **Business Settings** → enter the number (digits only). It applies instantly in the current browser; export the data JSON to carry it into a redeploy.

Until a number is configured, every WhatsApp button shows a helpful notice instead of opening a broken link.

### 2. Replace sample photography

All images live in **`/public/images`** with descriptive names (`hero.jpg`, `cat-*.jpg`, product shots). Replace any file with your own photo using the same name — no code changes needed. You can also upload images directly in the admin dashboard (stored locally in the browser).

### 3. Edit products / categories / content

- Quick edits: `/admin` dashboard (saves to localStorage in your browser)
- Permanent defaults: edit the files in `src/data/` (`products.js`, `categories.js`, `testimonials.js`, `gallery.js`, `faqs.js`, `homepage.js`)
- Business identity: `src/config/business.js` or Admin → Business Settings

### 4. Colours & fonts

Palette lives in `tailwind.config.js`:

| Token | Hex |
|---|---|
| ivory | `#FAF6EF` |
| beige | `#E5D5C0` |
| caramel | `#BC8B5E` |
| brown | `#654735` |
| charcoal | `#292725` |
| gold (accent) | `#C0A25D` |
| espresso | `#302117` |

Fonts: **Playfair Display** (headings) + **Poppins** (body), loaded in `index.html`.

---

## 🖼 Admin Dashboard (`/admin`)

This is a **frontend-only demo content manager** — changes are stored in the current browser's localStorage and are **not** synced to other devices or visitors. There is no password screen presented as real authentication.

**Workflow for publishing your edits to the live website:**

1. Make your changes in `/admin`
2. *Business & Data* → **Export Website Data** (downloads a JSON with all content, including uploaded images)
3. Share the JSON with your developer (or keep it safe) to bake into the static defaults for redeployment — or import it into another device's admin to continue editing

**Reset to Defaults** restores the shipped sample data (confirmation dialog included).

---

## 🌍 Static Deployment (Vercel / Netlify)

1. Push the project to GitHub (or deploy the `dist/` folder directly)
2. **Vercel:** import the repo → framework "Vite" → build `npm run build`, output `dist`. `vercel.json` already rewrites all routes to `index.html` so React Router works on refresh/direct links.
3. **Netlify:** build `npm run build`, publish `dist`. `public/_redirects` (`/* /index.html 200`) is included.
4. Optionally set `VITE_WHATSAPP_NUMBER` as an environment variable in the host dashboard.

SEO: per-page titles & meta descriptions (via `usePageMeta`), semantic HTML, descriptive alt text, favicon (`/favicon.svg`), lazy-loaded images, optimized OG tags in `index.html`.

---

## 📱 Responsive & Accessibility

- Mobile-first grids (1 → 2 → 4 columns), hamburger navigation, touch-friendly controls, slide-over cart drawer
- No horizontal scrolling on any page (verified at 390px, 768px, 1366px)
- Keyboard-accessible forms and modals (Esc closes, `aria-*` labels on interactive elements, visible focus rings)
- Accessible contrast for text on ivory and espresso surfaces

## 🧪 Verified

A full browser automation pass (Playwright/Chromium) confirms: navigation links, category filters, search + empty states, cart add/increment/persistence across refresh, custom-candle validation + add-to-cart, place-order modal → correct structured WhatsApp `wa.me` URL and saved local enquiry, Instagram copy flow, admin CRUD, image uploads, export/import, mobile hamburger + no horizontal scroll. 32/32 checks passed, zero console errors.

---

Made with 🤎 for **Dream Shine Candles** — *Handcrafted with Love, Designed to Glow.*
