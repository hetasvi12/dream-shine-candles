import { useEffect, useMemo, useReducer } from "react";
import { defaultProducts } from "../data/products";
import { defaultCategories } from "../data/categories";
import { defaultTestimonials } from "../data/testimonials";
import { defaultGallery } from "../data/gallery";
import { defaultFaqs } from "../data/faqs";
import { defaultHomepage } from "../data/homepage";
import { defaultBusiness } from "../config/business";
import { uid } from "../utils/format";
import { StoreContext } from "./useConfig";

/**
 * DataContext — the editable "store" for the whole website.
 *
 * Only admin-modified sections ("overrides") and customer enquiries are
 * persisted to localStorage. Unmodified sections read directly from the
 * source files (src/data/*, src/config/business.js, .env) so code edits
 * reflect immediately on refresh and via Vite HMR.
 */

const STORAGE_KEY = "dsc_store_v1";

function seedStore() {
  return {
    version: 2,
    products: defaultProducts.map((p) => ({ ...p })),
    categories: defaultCategories.map((c) => ({ ...c })),
    homepage: {
      ...defaultHomepage,
      hero: { ...defaultHomepage.hero },
      brandIntro: { ...defaultHomepage.brandIntro },
      featuredCategoryIds: [...defaultHomepage.featuredCategoryIds],
    },
    testimonials: defaultTestimonials.map((t) => ({ ...t })),
    gallery: defaultGallery.map((g) => ({ ...g })),
    faqs: defaultFaqs.map((f) => ({ ...f })),
    business: { ...defaultBusiness },
    enquiries: [],
  };
}

function mergeStore(base, persisted) {
  const o = persisted.overrides || {};
  return {
    version: 2,
    products: o.products ?? base.products,
    categories: o.categories ?? base.categories,
    homepage: o.homepage ? { ...base.homepage, ...o.homepage } : base.homepage,
    testimonials: o.testimonials ?? base.testimonials,
    gallery: o.gallery ?? base.gallery,
    faqs: o.faqs ?? base.faqs,
    business: o.business ? { ...base.business, ...o.business } : base.business,
    enquiries: persisted.enquiries || [],
  };
}

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { overrides: {}, enquiries: [] };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return { overrides: {}, enquiries: [] };
    if (parsed.version === 2) {
      return {
        overrides: parsed.overrides && typeof parsed.overrides === "object" ? parsed.overrides : {},
        enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      };
    }
    // Migrate v1: drop stale auto-seeded defaults so code/env edits take effect, keep enquiries.
    return {
      overrides: {},
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return { overrides: {}, enquiries: [] };
  }
}

function reducer(state, action) {
  const overrides = state.overrides;
  const current = mergeStore(seedStore(), state);

  switch (action.type) {
    case "RESET":
      return { overrides: {}, enquiries: [] };

    case "IMPORT": {
      const payload = action.payload || {};
      const nextOverrides = {};
      for (const key of [
        "products",
        "categories",
        "homepage",
        "testimonials",
        "gallery",
        "faqs",
        "business",
      ]) {
        if (payload[key] !== undefined) nextOverrides[key] = payload[key];
      }
      return {
        overrides: nextOverrides,
        enquiries: Array.isArray(payload.enquiries) ? payload.enquiries : [],
      };
    }

    case "UPDATE_BUSINESS":
      return {
        ...state,
        overrides: {
          ...overrides,
          business: { ...(overrides.business || {}), ...action.payload },
        },
      };

    case "UPDATE_HOMEPAGE":
      return {
        ...state,
        overrides: {
          ...overrides,
          homepage: { ...(overrides.homepage || {}), ...action.payload },
        },
      };

    // — Products —
    case "ADD_PRODUCT":
      return {
        ...state,
        overrides: {
          ...overrides,
          products: [{ ...action.payload, id: uid("p") }, ...current.products],
        },
      };
    case "UPDATE_PRODUCT":
      return {
        ...state,
        overrides: {
          ...overrides,
          products: current.products.map((p) =>
            p.id === action.payload.id ? { ...p, ...action.payload } : p
          ),
        },
      };
    case "DELETE_PRODUCT":
      return {
        ...state,
        overrides: {
          ...overrides,
          products: current.products.filter((p) => p.id !== action.payload),
        },
      };

    // — Categories —
    case "ADD_CATEGORY":
      return {
        ...state,
        overrides: {
          ...overrides,
          categories: [...current.categories, { ...action.payload, id: uid("cat") }],
        },
      };
    case "UPDATE_CATEGORY":
      return {
        ...state,
        overrides: {
          ...overrides,
          categories: current.categories.map((c) =>
            c.id === action.payload.id ? { ...c, ...action.payload } : c
          ),
        },
      };
    case "DELETE_CATEGORY": {
      const nextFeatured = current.homepage.featuredCategoryIds.filter(
        (id) => id !== action.payload
      );
      const nextHomepage =
        nextFeatured.length !== current.homepage.featuredCategoryIds.length
          ? { ...(overrides.homepage || {}), featuredCategoryIds: nextFeatured }
          : overrides.homepage;
      return {
        ...state,
        overrides: {
          ...overrides,
          categories: current.categories.filter((c) => c.id !== action.payload),
          ...(nextHomepage ? { homepage: nextHomepage } : {}),
        },
      };
    }

    // — Testimonials —
    case "ADD_TESTIMONIAL":
      return {
        ...state,
        overrides: {
          ...overrides,
          testimonials: [...current.testimonials, { ...action.payload, id: uid("t") }],
        },
      };
    case "UPDATE_TESTIMONIAL":
      return {
        ...state,
        overrides: {
          ...overrides,
          testimonials: current.testimonials.map((t) =>
            t.id === action.payload.id ? { ...t, ...action.payload } : t
          ),
        },
      };
    case "DELETE_TESTIMONIAL":
      return {
        ...state,
        overrides: {
          ...overrides,
          testimonials: current.testimonials.filter((t) => t.id !== action.payload),
        },
      };

    // — Gallery —
    case "ADD_GALLERY_ITEM":
      return {
        ...state,
        overrides: {
          ...overrides,
          gallery: [...current.gallery, { ...action.payload, id: uid("g") }],
        },
      };
    case "UPDATE_GALLERY_ITEM":
      return {
        ...state,
        overrides: {
          ...overrides,
          gallery: current.gallery.map((g) =>
            g.id === action.payload.id ? { ...g, ...action.payload } : g
          ),
        },
      };
    case "DELETE_GALLERY_ITEM":
      return {
        ...state,
        overrides: {
          ...overrides,
          gallery: current.gallery.filter((g) => g.id !== action.payload),
        },
      };

    // — FAQs —
    case "UPDATE_FAQS":
      return {
        ...state,
        overrides: {
          ...overrides,
          faqs: action.payload,
        },
      };

    // — Enquiries —
    case "ADD_ENQUIRY":
      return { ...state, enquiries: [action.payload, ...state.enquiries] };
    case "UPDATE_ENQUIRY_STATUS":
      return {
        ...state,
        enquiries: state.enquiries.map((e) =>
          e.ref === action.payload.ref ? { ...e, status: action.payload.status } : e
        ),
      };
    case "DELETE_ENQUIRY":
      return { ...state, enquiries: state.enquiries.filter((e) => e.ref !== action.payload) };
    case "CLEAR_ENQUIRIES":
      return { ...state, enquiries: [] };

    default:
      return state;
  }
}

export function DataProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadPersistedState);

  // Persist overrides and enquiries to localStorage on every change
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ version: 2, overrides: state.overrides, enquiries: state.enquiries })
      );
    } catch (e) {
      // Storage full (usually large uploaded images) — surface a clear error
      console.warn("Could not save website data to localStorage:", e);
    }
  }, [state]);

  const store = useMemo(
    () => mergeStore(seedStore(), state),
    [
      state,
      defaultProducts,
      defaultCategories,
      defaultHomepage,
      defaultTestimonials,
      defaultGallery,
      defaultFaqs,
      defaultBusiness,
    ]
  );

  const value = useMemo(
    () => ({
      store,
      business: store.business,
      products: store.products,
      categories: store.categories,
      homepage: store.homepage,
      testimonials: store.testimonials,
      gallery: store.gallery,
      faqs: store.faqs,
      enquiries: store.enquiries,
      dispatch,
      // ——— convenience helpers ———
      getProduct: (id) => store.products.find((p) => p.id === id),
      getCategory: (id) => store.categories.find((c) => c.id === id),
      visibleProducts: store.products.filter((p) => p.visible !== false),
      categoryById: (id) =>
        store.categories.find((c) => c.id === id) || {
          id,
          name: "Collection",
          image: "",
          description: "",
        },
    }),
    [store]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
