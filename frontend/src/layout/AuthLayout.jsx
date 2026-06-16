import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import { applyDarkMode, toggleDarkMode } from "../utils/darkMode";

export default function AuthLayout() {
  const location = useLocation();

  useEffect(() => {
    applyDarkMode();
  }, [location]);

  return (
    <div className="auth-layout">
      <header className="header auth-header">
        <img src="images/header.png" className="banner" alt="Flavors of Lahore banner" />

        <div className="logo-section">
          <img src="images/logo.png" alt="Restaurant Logo" className="logo" />
        </div>

        <div className="auth-brand">
          <h1>Flavors of Lahore</h1>
          <p>Authentic Lahori cuisine, made with love</p>
        </div>

        <button
          type="button"
          className="button auth-dark-toggle"
          onClick={toggleDarkMode}
        >
          🌙 Dark Mode
        </button>
      </header>

      <main className="auth-main">
        <div className="auth-card">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}
