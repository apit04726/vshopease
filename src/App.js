import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import About from "./About";
import Home from "./Home";
import Products from "./Products";
import Contact from "./Contact";
import LoginForm from "./login";
import Register from "./Register";
import SingleProduct from "./SingleProduct";
import Cart from "./Cart";
import Checkout from "./Checkout";
import ErrorPage from "./ErrorPage";
import { GlobalStyle } from "./GlobalStyle";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MobileBottomNav from "./components/MobileBottomNav";

const theme = {
  colors: {
    navy: "#0B1F3A",
    navySoft: "#122C4E",
    heading: "#0F172A",
    text: "#334155",
    muted: "#64748B",
    white: "#FFFFFF",
    black: "#0F172A",
    primary: "#0284C7",
    primaryDark: "#0369A1",
    emerald: "#10B981",
    emeraldDark: "#059669",
    helper: "#0EA5E9",
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceAlt: "#F1F5F9",
    footer_bg: "#0B1F3A",
    btn: "#0284C7",
    danger: "#EF4444",
    dangerSoft: "#FEF2F2",
    border: "#E2E8F0",
    borderStrong: "#CBD5E1",
    hr: "rgba(255, 255, 255, 0.14)",
    gradient: "linear-gradient(135deg, #0EA5E9 0%, #10B981 100%)",
    gradientNavy: "linear-gradient(135deg, #0B1F3A 0%, #133A63 100%)",
    shadowXs: "0 1px 2px rgba(15, 23, 42, 0.04)",
    shadow: "0 4px 16px rgba(15, 23, 42, 0.06)",
    shadowLg: "0 16px 40px rgba(11, 31, 58, 0.10)",
    shadowSupport: "0 8px 24px rgba(14, 165, 233, 0.18)",
  },
  fonts: {
    heading: "'Plus Jakarta Sans', 'Inter', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  radius: {
    sm: "0.8rem",
    md: "1.2rem",
    lg: "1.8rem",
    xl: "2.4rem",
    full: "9999px",
  },
  media: {
    mobile: "699px",
    tab: "1023px",
    desktop: "1200px",
  },
};

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <Router future={{ v7_startTransition: true }}>
        <GlobalStyle />
        <div className="app-shell">
          <Header />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/register" element={<Register />} />
              <Route path="/kvshops/:id" element={<SingleProduct />} />
              <Route path="/vshopease/:id" element={<SingleProduct />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/*" element={<ErrorPage />} />
            </Routes>
          </main>
          <Footer />
          <MobileBottomNav />
        </div>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </Router>
    </ThemeProvider>
  );
};

export default App;
