import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Minus, Plus, Trash2, X, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "../context/useCart";
import { useUI } from "../context/useUI";
import { itemCountLabel } from "../utils/format";
import ConfirmDialog from "./ConfirmDialog";

/** Slide-over cart drawer, reachable from anywhere on the site. */
export default function CartDrawer() {
  const { cart, increment, decrement, removeItem, clearCart } = useCart();
  const { cartOpen, closeCart } = useUI();
  const [confirmClear, setConfirmClear] = useState(false);
  const itemCount = cart.reduce((s, it) => s + it.quantity, 0);

  return (
    <>
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            className="fixed inset-0 z-[70] bg-charcoal/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-ivory shadow-lift"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-brown/10 px-6 py-5">
                <h2 className="font-display text-2xl text-espresso">Your Selection</h2>
                <button
                  onClick={closeCart}
                  aria-label="Close cart"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brown/20 text-brown transition hover:bg-brown hover:text-ivory"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Items */}
              {cart.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-beige/60 text-caramel-dark">
                    <ShoppingBag className="h-7 w-7" />
                  </span>
                  <p className="font-display text-xl text-espresso">Your cart is empty</p>
                  <p className="text-sm text-brown/75">
                    Explore our collections or design a customised candle — then place your enquiry in
                    minutes.
                  </p>
                  <Link to="/collections" onClick={closeCart} className="btn-primary mt-2">
                    Continue Exploring
                  </Link>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto px-6 py-4">
                    <ul className="divide-y divide-brown/10">
                      {cart.map((item) => (
                        <li key={item.lineId} className="flex gap-4 py-4">
                          <Link to={`/product/${item.productId}`} onClick={closeCart} className="shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-20 w-20 border border-brown/10 object-cover"
                              loading="lazy"
                            />
                          </Link>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate font-display text-[15px] text-espresso">{item.name}</p>
                                <p className="mt-0.5 text-[11px] text-brown/70">
                                  {[item.fragrance, item.colour, item.size].filter(Boolean).join(" · ")}
                                </p>
                                {item.personalization && (
                                  <p className="mt-1 line-clamp-2 text-[11px] italic text-caramel-dark">
                                    “{item.personalization}”
                                  </p>
                                )}
                              </div>
                              <button
                                onClick={() => removeItem(item.lineId)}
                                aria-label={`Remove ${item.name} from cart`}
                                className="p-1 text-brown/50 transition hover:text-red-800"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <div className="mt-2 flex items-center gap-3">
                              <div className="flex items-center border border-brown/25">
                                <button
                                  onClick={() => decrement(item.lineId)}
                                  className="p-1.5 text-brown transition hover:bg-beige/50 disabled:opacity-30"
                                  disabled={item.quantity <= 1}
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-8 text-center text-sm font-medium text-espresso">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => increment(item.lineId)}
                                  className="p-1.5 text-brown transition hover:bg-beige/50"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              {item.isCustom && (
                                <span className="text-[10px] uppercase tracking-[0.18em] text-caramel-dark">
                                  Custom design
                                </span>
                              )}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => setConfirmClear(true)}
                      className="mt-4 text-[11px] uppercase tracking-[0.18em] text-brown/60 underline underline-offset-4 transition hover:text-red-800"
                    >
                      Clear cart
                    </button>
                  </div>

                  {/* Footer */}
                  <div className="border-t border-brown/10 bg-cream/60 px-6 py-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-brown/70">
                      {itemCountLabel(itemCount)} selected
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-brown/70">
                      Final pricing and delivery are confirmed personally on WhatsApp or Instagram.
                    </p>
                    <Link to="/cart" onClick={closeCart} className="btn-outline mt-4 w-full">
                      View Full Cart <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDialog
        open={confirmClear}
        title="Clear your cart?"
        message="This removes every selected candle and customisation from your cart. You can always add them again."
        confirmLabel="Clear Cart"
        onCancel={() => setConfirmClear(false)}
        onConfirm={() => {
          clearCart();
          setConfirmClear(false);
        }}
      />
    </>
  );
}
