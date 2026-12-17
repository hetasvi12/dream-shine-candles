import { useEffect, useRef } from "react";

/** Calls the handler when a click lands outside the referenced element. */
export function useClickOutside(handler, active = true) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return undefined;
    const listener = (e) => {
      if (ref.current && !ref.current.contains(e.target)) handler(e);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [handler, active]);
  return ref;
}
