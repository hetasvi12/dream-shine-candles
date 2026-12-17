import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CartDrawer from "../components/CartDrawer";
import Toasts from "../components/Toasts";
import { FloatingWhatsApp, BackToTop } from "../components/FloatingWhatsApp";

/** Public site layout: navbar, animated page outlet, footer, floating actions. */
export default function SiteLayout() {
  const location = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="flex-1"
      >
        <Outlet />
      </motion.main>
      <Footer />
      <CartDrawer />
      <Toasts />
      <FloatingWhatsApp />
      <BackToTop />
    </div>
  );
}
