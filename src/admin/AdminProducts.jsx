import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  Flame,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  X,
  ImagePlus,
} from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useUI } from "../context/useUI";
import { compressImageToDataUrl } from "../utils/image";
import ConfirmDialog from "../components/ConfirmDialog";

const emptyForm = {
  name: "",
  category: "",
  shortDescription: "",
  description: "",
  images: [],
  fragrances: [],
  colours: [],
  sizes: [],
  personalizable: false,
  bestSeller: false,
  isNew: false,
  visible: true,
};

/** Product Management — add / edit / delete / toggle, image upload preview. No pricing fields. */
export default function AdminProducts() {
  const { products, categories, dispatch } = useConfig();
  const { showToast } = useUI();
  const [editing, setEditing] = useState(null); // null | "new" | product object
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const catName = (id) => categories.find((c) => c.id === id)?.name || "—";

  const openNew = () => {
    setForm({ ...emptyForm, category: categories[0]?.id || "" });
    setEditing("new");
  };
  const openEdit = (p) => {
    setForm({ ...emptyForm, ...p, images: [...(p.images || [])] });
    setEditing(p);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 900, quality: 0.72 });
      if (form.images.length >= 4) {
        showToast("Maximum 4 images per product.", "error");
      } else {
        setForm((f) => ({ ...f, images: [...f.images, dataUrl] }));
      }
    } catch (err) {
      showToast(err.message || "Could not read that image.", "error");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const save = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      showToast("Product name is required.", "error");
      return;
    }
    if (!form.category) {
      showToast("Please choose a category.", "error");
      return;
    }
    const payload = {
      ...form,
      name: form.name.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
    };
    if (editing === "new") {
      dispatch({ type: "ADD_PRODUCT", payload: payload });
      showToast("Product added.");
    } else {
      dispatch({ type: "UPDATE_PRODUCT", payload: { ...payload, id: editing.id } });
      showToast("Product updated.");
    }
    setEditing(null);
  };

  const toggleFlag = (p, flag) => {
    dispatch({ type: "UPDATE_PRODUCT", payload: { id: p.id, [flag]: !p[flag] } });
  };

  const removeProduct = () => {
    dispatch({ type: "DELETE_PRODUCT", payload: deleteTarget.id });
    showToast(`Deleted “${deleteTarget.name}”.`);
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-brown/80">
          {products.length} products · changes appear instantly on the website (this browser).
        </p>
        <button onClick={openNew} className="btn-primary !px-5 !py-2.5">
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-brown/15 bg-white/85 shadow-soft">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-brown/10 bg-cream/70 text-[10px] uppercase tracking-[0.18em] text-brown/70">
              <th className="px-4 py-3 font-semibold">Product</th>
              <th className="px-4 py-3 font-semibold">Category</th>
              <th className="px-4 py-3 font-semibold">Flags</th>
              <th className="px-4 py-3 font-semibold">Visibility</th>
              <th className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brown/10">
            {products.map((p) => (
              <tr key={p.id} className="transition hover:bg-cream/40">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.images?.[0] || "/images/cat-scented.jpg"}
                      alt=""
                      className="h-12 w-12 border border-brown/15 object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-medium text-espresso">{p.name}</p>
                      <p className="text-[11px] text-brown/60">{p.shortDescription?.slice(0, 48)}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-brown/85">{catName(p.category)}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => toggleFlag(p, "bestSeller")}
                      className={`inline-flex items-center gap-1 border px-2 py-1 text-[10px] uppercase tracking-[0.12em] transition ${
                        p.bestSeller ? "border-espresso bg-espresso text-gold" : "border-brown/25 text-brown/60 hover:border-brown"
                      }`}
                      aria-pressed={p.bestSeller}
                    >
                      <Flame className="h-3 w-3" /> Best Seller
                    </button>
                    <button
                      onClick={() => toggleFlag(p, "isNew")}
                      className={`inline-flex items-center gap-1 border px-2 py-1 text-[10px] uppercase tracking-[0.12em] transition ${
                        p.isNew ? "border-caramel bg-caramel text-white" : "border-brown/25 text-brown/60 hover:border-brown"
                      }`}
                      aria-pressed={p.isNew}
                    >
                      <Sparkles className="h-3 w-3" /> New
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => toggleFlag(p, "visible")}
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${
                      p.visible === false ? "text-red-800" : "text-[#3e7a4e]"
                    }`}
                  >
                    {p.visible === false ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    {p.visible === false ? "Hidden" : "Visible"}
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openEdit(p)}
                      className="flex h-8 w-8 items-center justify-center border border-brown/20 text-brown transition hover:bg-brown hover:text-ivory"
                      aria-label={`Edit ${p.name}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(p)}
                      className="flex h-8 w-8 items-center justify-center border border-brown/20 text-brown transition hover:bg-red-900 hover:text-ivory"
                      aria-label={`Delete ${p.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit / Add modal */}
      {editing && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-charcoal/60 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setEditing(null)}
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={save}
            onClick={(e) => e.stopPropagation()}
            className="my-4 w-full max-w-3xl border border-brown/20 bg-ivory shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-brown/10 bg-espresso px-6 py-4">
              <h2 className="font-display text-xl text-ivory">
                {editing === "new" ? "Add New Product" : `Edit — ${editing.name}`}
              </h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close" className="text-ivory/70 hover:text-ivory">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-5 overflow-y-auto px-6 py-5">
              {/* Images */}
              <div>
                <p className="label">Product images (up to 4)</p>
                <div className="flex flex-wrap items-center gap-3">
                  {form.images.map((src, i) => (
                    <div key={i} className="relative">
                      <img src={src} alt={`Product image ${i + 1}`} className="h-20 w-20 border border-brown/15 object-cover" />
                      <button
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, images: f.images.filter((_, x) => x !== i) }))}
                        className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-espresso text-ivory"
                        aria-label={`Remove image ${i + 1}`}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  {form.images.length < 4 && (
                    <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center gap-1 border border-dashed border-brown/35 bg-white/60 text-brown/60 transition hover:border-caramel hover:text-caramel-dark">
                      <ImagePlus className="h-5 w-5" />
                      <span className="text-[10px] uppercase tracking-[0.14em]">{busy ? "…" : "Upload"}</span>
                      <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                    </label>
                  )}
                </div>
                <p className="mt-1.5 text-[11px] text-brown/60">Uploaded images are stored locally in this browser.</p>
              </div>

              {/* Name + category */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="p-name" className="label">Product name *</label>
                  <input id="p-name" className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label htmlFor="p-cat" className="label">Category *</label>
                  <select id="p-cat" className="input" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
                    <option value="">Choose…</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="p-short" className="label">Short description (card)</label>
                <input id="p-short" className="input" value={form.shortDescription} onChange={(e) => setForm((f) => ({ ...f, shortDescription: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="p-desc" className="label">Full description (product page)</label>
                <textarea id="p-desc" rows={4} className="input resize-none" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>

              {/* Option lists */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="p-frag" className="label">Fragrances</label>
                  <input
                    id="p-frag"
                    className="input"
                    value={form.fragrances.join(", ")}
                    placeholder="Vanilla, Rose, Unscented"
                    onChange={(e) => setForm((f) => ({ ...f, fragrances: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) }))}
                  />
                  <p className="mt-1 text-[11px] text-brown/55">Comma separated</p>
                </div>
                <div>
                  <label htmlFor="p-sizes" className="label">Sizes</label>
                  <input
                    id="p-sizes"
                    className="input"
                    value={form.sizes.join(", ")}
                    placeholder="Small, Medium, Large"
                    onChange={(e) => setForm((f) => ({ ...f, sizes: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) }))}
                  />
                  <p className="mt-1 text-[11px] text-brown/55">Comma separated</p>
                </div>
                <div>
                  <label htmlFor="p-colours" className="label">Colours</label>
                  <textarea
                    id="p-colours"
                    rows={2}
                    className="input resize-none"
                    value={form.colours.map((c) => `${c.name}:${c.hex}`).join("\n")}
                    placeholder={"Ivory:#F1E9DA\nBlush:#E8B4B8"}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        colours: e.target.value
                          .split("\n")
                          .map((line) => {
                            const [name, hex] = line.split(":").map((s) => s.trim());
                            return name ? { name, hex: hex || "#E5D5C0" } : null;
                          })
                          .filter(Boolean),
                      }))
                    }
                  />
                  <p className="mt-1 text-[11px] text-brown/55">One per line — Name:#hex</p>
                </div>
              </div>

              {/* Flags */}
              <div className="flex flex-wrap gap-4 border-t border-brown/10 pt-4">
                {[
                  ["personalizable", "Personalization message field"],
                  ["bestSeller", "Best seller"],
                  ["isNew", "New arrival"],
                  ["visible", "Visible on website"],
                ].map(([key, label]) => (
                  <label key={key} className="inline-flex items-center gap-2.5 text-sm text-brown">
                    <input
                      type="checkbox"
                      checked={Boolean(form[key])}
                      onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.checked }))}
                      className="h-4 w-4 accent-caramel-dark"
                    />
                    {label}
                  </label>
                ))}
              </div>

              <p className="border border-gold/40 bg-gold/10 px-4 py-3 text-[12px] leading-relaxed text-brown">
                Note: this store intentionally has no product pricing fields. Pricing is shared
                personally on WhatsApp or Instagram.
              </p>
            </div>

            <div className="flex justify-end gap-3 border-t border-brown/10 bg-cream/60 px-6 py-4">
              <button type="button" onClick={() => setEditing(null)} className="btn-outline !px-5 !py-2.5">Cancel</button>
              <button type="submit" className="btn-primary !px-5 !py-2.5">{editing === "new" ? "Add Product" : "Save Changes"}</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete “${deleteTarget?.name}”?`}
        message="This permanently removes the product from this browser's website data. Consider hiding it instead to keep it for later."
        confirmLabel="Delete Product"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={removeProduct}
      />
    </div>
  );
}
