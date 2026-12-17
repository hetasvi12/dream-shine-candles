import { useRef, useState } from "react";
import { Download, ImagePlus, RotateCcw, Upload, Save, Trash2, Database } from "lucide-react";
import { useConfig } from "../context/useConfig";
import { useUI } from "../context/useUI";
import { compressImageToDataUrl } from "../utils/image";
import ConfirmDialog from "../components/ConfirmDialog";

/** Business Settings + Local Data Management (export / import / reset). */
export default function AdminSettings() {
  const { business, store, dispatch } = useConfig();
  const { showToast } = useUI();
  const fileRef = useRef(null);
  const [form, setForm] = useState({ ...business });
  const [confirmReset, setConfirmReset] = useState(false);
  const [pendingImport, setPendingImport] = useState(null);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = (e) => {
    e.preventDefault();
    dispatch({
      type: "UPDATE_BUSINESS",
      payload: { ...form, whatsappNumber: form.whatsappNumber.replace(/\D/g, "") },
    });
    showToast("Business settings saved.");
  };

  const uploadLogo = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, { maxSize: 220, quality: 0.8 });
      setForm((f) => ({ ...f, logoImage: dataUrl }));
    } catch (err) {
      showToast(err.message || "Could not read that image.", "error");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  // ——— Data management ———
  const exportData = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dream-shine-candles-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Website data exported as JSON.");
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.products)) {
          showToast("That file doesn't look like Dream Shine data.", "error");
          return;
        }
        setPendingImport(parsed);
      } catch {
        showToast("Could not read the JSON file.", "error");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const doImport = () => {
    dispatch({ type: "IMPORT", payload: pendingImport });
    setForm((f) => ({ ...f, ...(pendingImport.business || {}) }));
    setPendingImport(null);
    showToast("Website data imported.");
  };

  const doReset = () => {
    dispatch({ type: "RESET" });
    showToast("Website data reset to defaults.");
    setConfirmReset(false);
  };

  const storageKb = (() => {
    try {
      return Math.round((new Blob([JSON.stringify(store)]).size / 1024) * 10) / 10;
    } catch {
      return "—";
    }
  })();

  return (
    <div className="space-y-10">
      {/* BUSINESS SETTINGS */}
      <section className="border border-brown/15 bg-white/85 shadow-soft">
        <header className="border-b border-brown/10 px-6 py-4">
          <h2 className="font-display text-xl text-espresso">Business Settings</h2>
          <p className="mt-0.5 text-[12px] text-brown/65">
            Brand identity and contact details used across the whole website.
          </p>
        </header>
        <form onSubmit={save} className="space-y-5 px-6 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="s-brand" className="label">Brand name</label>
              <input id="s-brand" className="input" value={form.brandName} onChange={set("brandName")} />
            </div>
            <div>
              <label htmlFor="s-tag" className="label">Tagline</label>
              <input id="s-tag" className="input" value={form.tagline} onChange={set("tagline")} />
            </div>
            <div>
              <label htmlFor="s-wa" className="label">WhatsApp number (digits only, with country code)</label>
              <input
                id="s-wa"
                className="input"
                value={form.whatsappNumber}
                onChange={set("whatsappNumber")}
                placeholder="e.g. 919876543210"
              />
              <p className="mt-1 text-[11px] text-brown/60">
                Leave empty to hide live WhatsApp links — visitors will see a helpful notice instead.
              </p>
            </div>
            <div>
              <label htmlFor="s-ig" className="label">Instagram username</label>
              <input id="s-ig" className="input" value={form.instagramUsername} onChange={set("instagramUsername")} />
            </div>
            <div>
              <label htmlFor="s-igurl" className="label">Instagram profile URL</label>
              <input id="s-igurl" className="input" value={form.instagramUrl} onChange={set("instagramUrl")} />
            </div>
            <div>
              <label htmlFor="s-igdm" className="label">Instagram DM URL</label>
              <input id="s-igdm" className="input" value={form.instagramDmUrl} onChange={set("instagramDmUrl")} />
            </div>
          </div>
          <div>
            <label htmlFor="s-note" className="label">Contact note (contact page)</label>
            <textarea id="s-note" rows={2} className="input resize-none" value={form.contactNote} onChange={set("contactNote")} />
          </div>
          <div>
            <label htmlFor="s-footer" className="label">Footer text</label>
            <textarea id="s-footer" rows={2} className="input resize-none" value={form.footerText} onChange={set("footerText")} />
          </div>
          <div>
            <p className="label">Brand logo (optional — replaces the candle glyph)</p>
            <div className="flex items-center gap-4">
              {form.logoImage ? (
                <img src={form.logoImage} alt="Brand logo preview" className="h-14 w-14 rounded-full border border-brown/15 object-cover" />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-brown/30 text-[10px] text-brown/50">None</div>
              )}
              <label className="btn-outline cursor-pointer !px-4 !py-2.5 text-[11px]">
                <ImagePlus className="h-3.5 w-3.5" /> {busy ? "Processing…" : "Upload Logo"}
                <input type="file" accept="image/*" className="hidden" onChange={uploadLogo} />
              </label>
              {form.logoImage && (
                <button type="button" onClick={() => setForm((f) => ({ ...f, logoImage: "" }))} className="text-[11px] uppercase tracking-[0.14em] text-brown/60 underline underline-offset-4 hover:text-red-800">
                  Remove
                </button>
              )}
            </div>
          </div>
          <button type="submit" className="btn-primary !px-5 !py-2.5">
            <Save className="h-4 w-4" /> Save Settings
          </button>
        </form>
      </section>

      {/* DATA MANAGEMENT */}
      <section className="border border-brown/15 bg-white/85 shadow-soft">
        <header className="border-b border-brown/10 px-6 py-4">
          <h2 className="font-display text-xl text-espresso">Local Data Management</h2>
          <p className="mt-0.5 text-[12px] text-brown/65">
            All website edits live in this browser's localStorage ({storageKb} KB used). Export before
            clearing your browser or moving devices.
          </p>
        </header>
        <div className="grid gap-4 px-6 py-5 sm:grid-cols-3">
          <button onClick={exportData} className="btn-primary !px-5 !py-3">
            <Download className="h-4 w-4" /> Export Website Data
          </button>
          <button onClick={() => fileRef.current?.click()} className="btn-caramel !px-5 !py-3">
            <Upload className="h-4 w-4" /> Import from JSON
          </button>
          <button onClick={() => setConfirmReset(true)} className="btn-outline !px-5 !py-3">
            <RotateCcw className="h-4 w-4" /> Reset to Defaults
          </button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={handleImportFile} />
        </div>
        <div className="mx-6 mb-6 flex gap-3 border border-gold/40 bg-gold/10 px-4 py-3">
          <Database className="mt-0.5 h-4 w-4 shrink-0 text-caramel-dark" />
          <p className="text-[12px] leading-relaxed text-brown">
            Importing replaces everything currently saved in this browser (products, categories,
            homepage content, settings, enquiries) with the JSON file's data. Export first if unsure.
            Uploaded images are embedded inside the file, so keep the export safe.
          </p>
        </div>
      </section>

      <ConfirmDialog
        open={confirmReset}
        title="Reset all website data?"
        message="Every local change — products, categories, homepage edits, settings and enquiries — returns to the shipped defaults. This cannot be undone. Export a backup first if you want to keep your content."
        confirmLabel="Reset Everything"
        onCancel={() => setConfirmReset(false)}
        onConfirm={doReset}
      />

      <ConfirmDialog
        open={Boolean(pendingImport)}
        title="Import this data file?"
        message="All current local website data will be replaced by the contents of the imported JSON file. Export a backup first if unsure."
        confirmLabel="Import Data"
        onCancel={() => setPendingImport(null)}
        onConfirm={doImport}
      />
    </div>
  );
}
