import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

/** Friendly empty state for filtered grids and empty pages. */
export default function EmptyState({ title = "Nothing here yet", message, action }) {
  return (
    <div className="mx-auto max-w-md border border-brown/15 bg-white/60 px-8 py-14 text-center">
      <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-beige/60 text-caramel-dark">
        <SearchX className="h-6 w-6" />
      </span>
      <h3 className="font-display text-2xl text-espresso">{title}</h3>
      {message && <p className="mt-3 text-sm leading-relaxed text-brown/80">{message}</p>}
      {action && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {action}
        </div>
      )}
    </div>
  );
}

/** Convenience link-button for empty states. */
export function EmptyStateAction({ to, children }) {
  return (
    <Link to={to} className="btn-primary">
      {children}
    </Link>
  );
}
