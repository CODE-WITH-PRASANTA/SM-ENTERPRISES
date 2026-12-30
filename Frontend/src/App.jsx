import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Loader from "./component/Loader/Loader";
import Navbar from "./component/navbar/navbar";
import Footer from "./component/footer/footer";
import "./App.css";

import Topbar from "./component/Topbar/Topbar";
import UpperTopbar from "./component/UpperTopbar/UpperTopbar";

import Home from "./Pages/Home/Home";
import Service from "./Pages/Service/Service";
import Product from "./Pages/Product/Product";
import Contacts from "./Pages/Contacts/Contacts";
import FandQ from "./Pages/FandQ/FandQ";
import ServiceArea from "./Pages/ServiceArea/ServiceArea";
import Waterreport from "./Pages/Waterreport/Waterreport";
import About from "./Pages/About/About";

// Floating WhatsApp Button
import FloatingIconform from "./component/FloatingIconform/FloatingIconform";
import { ShopProvider } from "./context/ShopContext";
import { AuthProvider } from "./context/AuthContext";
import Wishlist from "./Pages/Wishlist/Wishlist";
import Cart from "./Pages/Cart/Cart";
import Auth from "./Pages/Auth/Auth";
import Account from "./Pages/Account/Account";
import OrderDetails from "./Pages/OrderDetails/OrderDetails";

/* ========== AUTOMATIC SCROLL TO TOP ========== */

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
};

/* ========== MAIN APP ========== */

const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <AuthProvider>
    <ShopProvider>
    <BrowserRouter>

      {/* Automatically scroll to top on page change */}
      <ScrollToTop />

      {/* Loader - Only on initial load or refresh */}
      {loading && (
        <Loader onComplete={() => setLoading(false)} />
      )}

      <div className="app">

        <UpperTopbar />
        <Navbar />
        <Topbar />

        <main>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/contact" element={<Contacts />} />

            <Route path="/about" element={<About />} />

            <Route path="/services" element={<Service />} />

            <Route path="/water-report" element={<Waterreport />} />

            <Route path="/products" element={<Product />} />
            <Route path="/product/:slug" element={<Product />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/account" element={<Account />} />
            <Route path="/order/:id" element={<OrderDetails />} />

            <Route path="/faq" element={<FandQ />} />

            <Route path="/service-areas" element={<ServiceArea />} />

          </Routes>
        </main>

        <Footer />

        {/* Floating WhatsApp - Available on All Pages */}
        <FloatingIconform />

      </div>

    </BrowserRouter>
    </ShopProvider>
    </AuthProvider>
  );
};

export default App;