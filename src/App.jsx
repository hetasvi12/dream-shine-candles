import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DataProvider } from "./context/DataContext";
import { CartProvider } from "./context/CartContext";
import { UIProvider } from "./context/UIContext";
import ScrollToTop from "./components/ScrollToTop";
import SplashPage from "./pages/Splashpage";
import SiteLayout from "./layouts/SiteLayout";
import HomePage from "./pages/HomePage";
import CollectionsPage from "./pages/CollectionsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
// import CustomCandlePage from "./pages/CustomCandlePage";
import CartPage from "./pages/CartPage";
import MyEnquiriesPage from "./pages/MyEnquiriesPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import AdminLayout from "./admin/AdminLayout";
import DashboardHome from "./admin/DashboardHome";
import AdminProducts from "./admin/AdminProducts";
import AdminCategories from "./admin/AdminCategories";
import AdminHomepage from "./admin/AdminHomepage";
import AdminSettings from "./admin/AdminSettings";

export default function App() {
  return (
    <DataProvider>
      <CartProvider>
        <UIProvider>
          <SplashPage />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              {/* Public website */}
              <Route element={<SiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="collections" element={<CollectionsPage />} />
                <Route path="product/:id" element={<ProductDetailsPage />} />
                {/* <Route path="custom-candle" element={<CustomCandlePage />} /> */}
                <Route path="cart" element={<CartPage />} />
                <Route path="my-enquiries" element={<MyEnquiriesPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Frontend admin dashboard (demo — not real authentication) */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardHome />} />
                <Route path="products" element={<AdminProducts />} />
                <Route path="categories" element={<AdminCategories />} />
                <Route path="homepage" element={<AdminHomepage />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </UIProvider>
      </CartProvider>
    </DataProvider>
  );
}
