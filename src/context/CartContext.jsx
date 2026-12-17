import { useEffect, useMemo, useReducer } from "react";
import { uid } from "../utils/format";
import { CartContext } from "./useCart";

/**
 * CartContext — frontend-only shopping cart persisted to localStorage.
 * Items store the selected options (fragrance / colour / size /
 * personalization) so the enquiry messages can include them.
 * No prices anywhere — by business rule.
 */

const CART_KEY = "dsc_cart_v1";

function loadCart() {
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** A line's identity: same product + same selected options merge together. */
function lineSignature(item) {
  return [
    item.productId,
    item.fragrance || "",
    item.colour || "",
    item.size || "",
    item.personalization || "",
    item.notes || "",
  ].join("||");
}

function cartReducer(cart, action) {
  switch (action.type) {
    case "HYDRATE":
      return action.payload;
    case "ADD": {
      const incoming = action.payload;
      const sig = lineSignature(incoming);
      const existing = cart.find((it) => lineSignature(it) === sig);
      if (existing) {
        return cart.map((it) =>
          lineSignature(it) === sig
            ? { ...it, quantity: Math.min(99, it.quantity + incoming.quantity) }
            : it
        );
      }
      return [...cart, { ...incoming, lineId: incoming.lineId || uid("line") }];
    }
    case "SET_QTY":
      return cart.map((it) =>
        it.lineId === action.payload.lineId
          ? { ...it, quantity: Math.min(99, Math.max(1, action.payload.quantity)) }
          : it
      );
    case "INCREMENT":
      return cart.map((it) =>
        it.lineId === action.payload ? { ...it, quantity: Math.min(99, it.quantity + 1) } : it
      );
    case "DECREMENT":
      return cart.map((it) =>
        it.lineId === action.payload ? { ...it, quantity: Math.max(1, it.quantity - 1) } : it
      );
    case "REMOVE":
      return cart.filter((it) => it.lineId !== action.payload);
    case "CLEAR":
      return [];
    default:
      return cart;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.warn("Could not save cart to localStorage:", e);
    }
  }, [cart]);

  const value = useMemo(() => {
    const itemCount = cart.reduce((sum, it) => sum + (Number(it.quantity) || 0), 0);
    return {
      cart,
      itemCount,
      addItem: (item) => dispatch({ type: "ADD", payload: item }),
      setQuantity: (lineId, quantity) => dispatch({ type: "SET_QTY", payload: { lineId, quantity } }),
      increment: (lineId) => dispatch({ type: "INCREMENT", payload: lineId }),
      decrement: (lineId) => dispatch({ type: "DECREMENT", payload: lineId }),
      removeItem: (lineId) => dispatch({ type: "REMOVE", payload: lineId }),
      clearCart: () => dispatch({ type: "CLEAR" }),
    };
  }, [cart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
