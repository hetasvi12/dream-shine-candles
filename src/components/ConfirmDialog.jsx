import { AlertTriangle } from "lucide-react";

/**
 * Reusable confirmation dialog (used before destructive admin actions).
 */
export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message = "",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm border border-brown/20 bg-ivory p-6 shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel/15 text-caramel-dark">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <h3 className="font-display text-xl text-espresso">{title}</h3>
        </div>
        <p className="text-sm leading-relaxed text-brown/85">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" className="btn-outline !px-4 !py-2" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="btn-primary !px-4 !py-2" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
