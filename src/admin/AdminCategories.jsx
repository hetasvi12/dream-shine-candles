import { useState } from "react";
import { ImagePlus, Pencil, Plus, Trash2, X } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useUI } from "../context/useUI";
import { compressImageToDataUrl } from "../utils/image";
import ConfirmDialog from "../components/ConfirmDialog";

const emptyForm = { name: "", description: "", image: "" };

/** Category Management — add / edit / delete categories with image upload. */
export default function AdminCategories() {
  const { categories, products, dispatch } = useConfig();
  const { showToast } = useUI();
  const [editing, setEditing] = useState(null); // null | "new" | category
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const openNew = () => {
    setForm(emptyForm);
    setEditing("new");
  };
  const openEdit = (c) => {
    setForm({ ...emptyForm, ...c });
    setEditing(c);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 900, quality: 0.72 });
      setForm((f) => ({ ...f, image: dataUrl }));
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
      showToast("Category name is required.", "error");
      return;
    }
    if (editing === "new") {
      dispatch({ type: "ADD_CATEGORY", payload: { ...form, name: form.name.trim() } });
      showToast("Category added.");
    } else {
      dispatch({ type: "UPDATE_CATEGORY", payload: { ...form, name: form.name.trim(), id: editing.id } });
      showToast("Category updated.");
    }
    setEditing(null);
  };

  const productCount = (id) => products.filter((p) => p.category === id).length;

  const remove = () => {
    dispatch({ type: "DELETE_CATEGORY", payload: deleteTarget.id });
    showToast(`Deleted “${deleteTarget.name}”. Its products are now uncategorised.`);
    setDeleteTarget(null);
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-brown/80">
          {categories.length} categories · category cards appear on the homepage and collections page.
        </p>
        <button onClick={openNew} className="btn-primary !px-5 !py-2.5">
          <Plus className="h-4 w-4" /> Add Category
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((c) => (
          <article key={c.id} className="group border border-brown/15 bg-white/85 shadow-soft">
            <div className="relative overflow-hidden">
              <img
                src={c.image}
                alt={c.name}
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-espresso/85 to-transparent px-4 pb-3 pt-10">
                <span className="font-display text-lg text-ivory">{c.name}</span>
                <span className="text-[10px] uppercase tracking-[0.16em] text-beige/80">
                  {productCount(c.id)} products
                </span>
              </div>
            </div>
            <div className="px-5 py-4">
              <p className="text-[13px] leading-relaxed text-brown/80">{c.description}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => openEdit(c)} className="btn-outline flex-1 !px-3 !py-2 text-[11px]">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  onClick={() => setDeleteTarget(c)}
                  className="flex items-center justify-center border border-brown/20 px-3 text-brown transition hover:bg-red-900 hover:text-ivory"
                  aria-label={`Delete ${c.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal */}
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
            className="my-4 w-full max-w-lg border border-brown/20 bg-ivory shadow-lift"
          >
            <div className="flex items-center justify-between border-b border-brown/10 bg-espresso px-6 py-4">
              <h2 className="font-display text-xl text-ivory">{editing === "new" ? "Add Category" : `Edit — ${editing.name}`}</h2>
              <button type="button" onClick={() => setEditing(null)} aria-label="Close" className="text-ivory/70 hover:text-ivory">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-4 px-6 py-5">
              <div>
                <p className="label">Category image</p>
                <div className="flex items-center gap-4">
                  {form.image ? (
                    <img src={form.image} alt="Category" className="h-20 w-32 border border-brown/15 object-cover" />
                  ) : (
                    <div className="flex h-20 w-32 items-center justify-center border border-dashed border-brown/30 text-brown/50">
                      No image
                    </div>
                  )}
                  <label className="btn-outline cursor-pointer !px-4 !py-2.5 text-[11px]">
                    <ImagePlus className="h-3.5 w-3.5" /> {busy ? "Processing…" : "Upload"}
                    <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                  </label>
                </div>
              </div>
              <div>
                <label htmlFor="c-name" className="label">Category name *</label>
                <input id="c-name" className="input" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="c-desc" className="label">Description</label>
                <textarea id="c-desc" rows={3} className="input resize-none" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t border-brown/10 bg-cream/60 px-6 py-4">
              <button type="button" onClick={() => setEditing(null)} className="btn-outline !px-5 !py-2.5">Cancel</button>
              <button type="submit" className="btn-primary !px-5 !py-2.5">{editing === "new" ? "Add Category" : "Save Changes"}</button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title={`Delete “${deleteTarget?.name}”?`}
        message={`Products in this category (${productCount(deleteTarget?.id || "")}) won't be deleted, but they'll lose their category. Homepage featured lists will update automatically.`}
        confirmLabel="Delete Category"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={remove}
      />
    </div>
  );
}
