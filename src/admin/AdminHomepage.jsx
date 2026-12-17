import { useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Save, Trash2, X } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useUI } from "../context/useUI";
import { compressImageToDataUrl } from "../utils/image";
import ConfirmDialog from "../components/ConfirmDialog";

/** Homepage Management — hero, brand intro, featured collections, testimonials, gallery. */
export default function AdminHomepage() {
  const { homepage, categories, testimonials, gallery, dispatch } = useConfig();
  const { showToast } = useUI();

  const [hero, setHero] = useState({ ...homepage.hero });
  const [intro, setIntro] = useState({ ...homepage.brandIntro });
  const [featured, setFeatured] = useState([...homepage.featuredCategoryIds]);
  const [busy, setBusy] = useState(false);

  // ——— saved-on-change helpers ———
  const saveHero = () => {
    dispatch({ type: "UPDATE_HOMEPAGE", payload: { hero } });
    showToast("Hero section saved.");
  };
  const saveIntro = () => {
    dispatch({ type: "UPDATE_HOMEPAGE", payload: { brandIntro: intro } });
    showToast("Brand introduction saved.");
  };
  const saveFeatured = (next) => {
    setFeatured(next);
    dispatch({ type: "UPDATE_HOMEPAGE", payload: { featuredCategoryIds: next } });
    showToast("Featured collections updated.");
  };

  const uploadHero = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 1200, quality: 0.74 });
      setHero((h) => ({ ...h, image: dataUrl }));
    } catch (err) {
      showToast(err.message || "Could not read that image.", "error");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };
  const uploadIntro = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 1000, quality: 0.72 });
      setIntro((p) => ({ ...p, image: dataUrl }));
    } catch (err) {
      showToast(err.message || "Could not read that image.", "error");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  // ——— testimonials ———
  const updateTestimonial = (id, patch) => dispatch({ type: "UPDATE_TESTIMONIAL", payload: { id, ...patch } });
  const addTestimonial = () =>
    dispatch({
      type: "ADD_TESTIMONIAL",
      payload: { name: "New Customer", city: "City", rating: 5, text: "Write their feedback here…", isSample: true },
    });

  // ——— gallery ———
  const addGalleryItem = () =>
    dispatch({
      type: "ADD_GALLERY_ITEM",
      payload: { image: "/images/cat-scented.jpg", alt: "Describe the image", link: "", caption: "New post" },
    });
  const updateGalleryImage = async (id, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 800, quality: 0.72 });
      dispatch({ type: "UPDATE_GALLERY_ITEM", payload: { id, image: dataUrl } });
      showToast("Gallery image updated.");
    } catch (err) {
      showToast(err.message || "Could not read that image.", "error");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const [confirmDelete, setConfirmDelete] = useState(null); // {type, id, label}

  const doDelete = () => {
    if (confirmDelete.type === "testimonial") dispatch({ type: "DELETE_TESTIMONIAL", payload: confirmDelete.id });
    if (confirmDelete.type === "gallery") dispatch({ type: "DELETE_GALLERY_ITEM", payload: confirmDelete.id });
    showToast("Deleted.");
    setConfirmDelete(null);
  };

  return (
    <div className="space-y-10">
      {/* HERO */}
      <Panel title="Hero Banner" subtitle="The first thing visitors see on the homepage.">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div>
            <img src={hero.image} alt="Hero banner preview" className="aspect-[16/10] w-full border border-brown/15 object-cover" />
            <label className="btn-outline mt-3 cursor-pointer !px-4 !py-2.5 text-[11px]">
              <ImagePlus className="h-3.5 w-3.5" /> {busy ? "Processing…" : "Upload Hero Image"}
              <input type="file" accept="image/*" className="hidden" onChange={uploadHero} />
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label htmlFor="h-eyebrow" className="label">Eyebrow text</label>
              <input id="h-eyebrow" className="input" value={hero.eyebrow} onChange={(e) => setHero((h) => ({ ...h, eyebrow: e.target.value }))} />
            </div>
            <div>
              <label htmlFor="h-heading" className="label">Heading</label>
              <input id="h-heading" className="input" value={hero.heading} onChange={(e) => setHero((h) => ({ ...h, heading: e.target.value }))} />
            </div>
            <div>
              <label htmlFor="h-desc" className="label">Description</label>
              <textarea id="h-desc" rows={3} className="input resize-none" value={hero.description} onChange={(e) => setHero((h) => ({ ...h, description: e.target.value }))} />
            </div>
            <button onClick={saveHero} className="btn-primary !px-5 !py-2.5">
              <Save className="h-4 w-4" /> Save Hero
            </button>
          </div>
        </div>
      </Panel>

      {/* BRAND INTRO */}
      <Panel title="Brand Introduction" subtitle="The “Made with Love” two-column section.">
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div>
            <img src={intro.image} alt="Brand intro image preview" className="aspect-[4/3] w-full border border-brown/15 object-cover" />
            <label className="btn-outline mt-3 cursor-pointer !px-4 !py-2.5 text-[11px]">
              <ImagePlus className="h-3.5 w-3.5" /> {busy ? "Processing…" : "Upload Image"}
              <input type="file" accept="image/*" className="hidden" onChange={uploadIntro} />
            </label>
          </div>
          <div className="space-y-4">
            <div>
              <label htmlFor="b-title" className="label">Title</label>
              <input id="b-title" className="input" value={intro.title} onChange={(e) => setIntro((p) => ({ ...p, title: e.target.value }))} />
            </div>
            <div>
              <label htmlFor="b-para" className="label">Paragraphs (blank line between paragraphs)</label>
              <textarea id="b-para" rows={6} className="input resize-none" value={intro.paragraphs.join("\n\n")} onChange={(e) => setIntro((p) => ({ ...p, paragraphs: e.target.value.split(/\n\s*\n/) }))} />
            </div>
            <button onClick={saveIntro} className="btn-primary !px-5 !py-2.5">
              <Save className="h-4 w-4" /> Save Introduction
            </button>
          </div>
        </div>
      </Panel>

      {/* FEATURED COLLECTIONS */}
      <Panel title="Featured Collections" subtitle="Choose and order the category cards shown on the homepage.">
        <div className="space-y-2">
          {categories.map((c) => {
            const idx = featured.indexOf(c.id);
            return (
              <div key={c.id} className="flex items-center gap-3 border border-brown/12 bg-white/70 px-4 py-2.5">
                <input
                  type="checkbox"
                  checked={idx !== -1}
                  onChange={(e) => {
                    if (e.target.checked) saveFeatured([...featured, c.id]);
                    else saveFeatured(featured.filter((id) => id !== c.id));
                  }}
                  className="h-4 w-4 accent-caramel-dark"
                  aria-label={`Include ${c.name}`}
                />
                <img src={c.image} alt="" className="h-9 w-9 border border-brown/10 object-cover" loading="lazy" />
                <span className="flex-1 text-sm text-espresso">{c.name}</span>
                {idx !== -1 && (
                  <div className="flex items-center gap-1">
                    <span className="mr-1 text-[11px] text-brown/50">#{idx + 1}</span>
                    <button
                      onClick={() => {
                        if (idx === 0) return;
                        const next = [...featured];
                        [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                        saveFeatured(next);
                      }}
                      disabled={idx === 0}
                      className="p-1 text-brown disabled:opacity-25"
                      aria-label={`Move ${c.name} up`}
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (idx === featured.length - 1) return;
                        const next = [...featured];
                        [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]];
                        saveFeatured(next);
                      }}
                      disabled={idx === featured.length - 1}
                      className="p-1 text-brown disabled:opacity-25"
                      aria-label={`Move ${c.name} down`}
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Panel>

      {/* TESTIMONIALS */}
      <Panel title="Customer Testimonials" subtitle="Shown on the homepage carousel — mark them as samples until they're real.">
        <button onClick={addTestimonial} className="btn-primary mb-4 !px-5 !py-2.5">
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
        <div className="space-y-4">
          {testimonials.map((t) => (
            <div key={t.id} className="border border-brown/12 bg-white/70 p-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <input className="input" value={t.name} onChange={(e) => updateTestimonial(t.id, { name: e.target.value })} aria-label="Customer name" placeholder="Name" />
                <input className="input" value={t.city} onChange={(e) => updateTestimonial(t.id, { city: e.target.value })} aria-label="City" placeholder="City" />
                <div className="flex items-center gap-3">
                  <select className="input !w-auto" value={t.rating} onChange={(e) => updateTestimonial(t.id, { rating: Number(e.target.value) })} aria-label="Rating">
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>{r} ★</option>
                    ))}
                  </select>
                  <label className="inline-flex items-center gap-2 text-xs text-brown">
                    <input type="checkbox" checked={Boolean(t.isSample)} onChange={(e) => updateTestimonial(t.id, { isSample: e.target.checked })} className="h-4 w-4 accent-caramel-dark" />
                    Sample
                  </label>
                </div>
              </div>
              <div className="mt-3 flex gap-3">
                <textarea
                  rows={2}
                  className="input flex-1 resize-none"
                  value={t.text}
                  onChange={(e) => updateTestimonial(t.id, { text: e.target.value })}
                  aria-label="Testimonial text"
                  placeholder="Their words…"
                />
                <button
                  onClick={() => setConfirmDelete({ type: "testimonial", id: t.id, label: t.name })}
                  className="h-fit border border-brown/20 p-2.5 text-brown transition hover:bg-red-900 hover:text-ivory"
                  aria-label={`Delete testimonial by ${t.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* GALLERY */}
      <Panel title="Instagram Gallery" subtitle="Eight editable photos that link to your Instagram profile or posts.">
        <button onClick={addGalleryItem} className="btn-primary mb-4 !px-5 !py-2.5">
          <Plus className="h-4 w-4" /> Add Gallery Image
        </button>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {gallery.map((g) => (
            <div key={g.id} className="border border-brown/12 bg-white/70 p-3">
              <div className="relative">
                <img src={g.image} alt={g.alt} className="aspect-square w-full border border-brown/10 object-cover" loading="lazy" />
                <button
                  onClick={() => setConfirmDelete({ type: "gallery", id: g.id, label: g.caption })}
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-espresso/85 text-ivory transition hover:bg-red-900"
                  aria-label="Delete gallery image"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
              <label className="mt-2 block cursor-pointer text-[11px] font-semibold uppercase tracking-[0.14em] text-caramel-dark underline underline-offset-4">
                Replace image
                <input type="file" accept="image/*" className="hidden" onChange={(e) => updateGalleryImage(g.id, e)} />
              </label>
              <input className="input mt-2 !py-2 text-xs" value={g.caption} onChange={(e) => dispatch({ type: "UPDATE_GALLERY_ITEM", payload: { id: g.id, caption: e.target.value } })} aria-label="Caption" placeholder="Caption" />
              <input className="input mt-1.5 !py-2 text-xs" value={g.alt} onChange={(e) => dispatch({ type: "UPDATE_GALLERY_ITEM", payload: { id: g.id, alt: e.target.value } })} aria-label="Alt text" placeholder="Alt text (accessibility)" />
              <input className="input mt-1.5 !py-2 text-xs" value={g.link} onChange={(e) => dispatch({ type: "UPDATE_GALLERY_ITEM", payload: { id: g.id, link: e.target.value } })} aria-label="Instagram post link" placeholder="Instagram post URL (optional)" />
            </div>
          ))}
        </div>
      </Panel>

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title={`Delete “${confirmDelete?.label}”?`}
        message="This removes the entry from the homepage in this browser."
        confirmLabel="Delete"
        onCancel={() => setConfirmDelete(null)}
        onConfirm={doDelete}
      />
    </div>
  );
}

function Panel({ title, subtitle, children }) {
  return (
    <section className="border border-brown/15 bg-white/85 shadow-soft">
      <header className="border-b border-brown/10 px-6 py-4">
        <h2 className="font-display text-xl text-espresso">{title}</h2>
        {subtitle && <p className="mt-0.5 text-[12px] text-brown/65">{subtitle}</p>}
      </header>
      <div className="px-6 py-5">{children}</div>
    </section>
  );
}
