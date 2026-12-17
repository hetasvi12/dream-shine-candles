import { useCallback, useMemo, useState } from "react";
import { uid } from "../utils/format";
import { UIContext } from "./useUI";

/**
 * UIContext — cart drawer visibility + lightweight toast notifications.
 */
export function UIProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    const id = uid("toast");
    setToasts((list) => [...list, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      toasts,
      showToast,
      dismissToast,
    }),
    [cartOpen, toasts, showToast, dismissToast]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}
