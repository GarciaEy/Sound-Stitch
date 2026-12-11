import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Window from "./components/Window";
import HomePage from "./pages/HomePage";
import MemberPage from "./pages/MemberPage";
import ShopPage from "./pages/ShopPage";
import ProductPage from "./pages/ProductPage";
import OrderConfirmedPage from "./pages/OrderConfirmedPage";
import BagPage from "./pages/BagPage";
import LockerPage from "./pages/LockerPage";

function ComingSoon({ title }) {
  return (
    <Window title={title}>
      <div className="panel">
        <p>This page is coming in a later step.</p>
      </div>
    </Window>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="page">
      <ScrollToTop />
      <Header />
      <main className="page-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:id" element={<ProductPage />} />
          <Route
            path="/club"
            element={<Navigate to="/club/neveah" replace />}
          />
          <Route path="/club/:slug" element={<MemberPage />} />
          <Route path="/our-story" element={<ComingSoon title="our story" />} />
          <Route path="/bag" element={<BagPage />} />
          <Route path="/order-confirmed" element={<OrderConfirmedPage />} />
          <Route path="/locker" element={<LockerPage />} />
          <Route path="/help" element={<ComingSoon title="help" />} />
          <Route
            path="*"
            element={<ComingSoon title="404: file not found" />}
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
