import { NavLink, useNavigate } from "react-router-dom";
import { toggleDarkMode } from "../utils/darkMode";
import { useAuth } from "../context/AuthContext";

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <header className="header">
      <img src="images/header.png" className="banner" alt="Flavors of Lahore banner" />

      <div className="logo-section">
        <img src="images/logo.png" alt="Restaurant Logo" className="logo" />
      </div>

      <nav className="navbar">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/about" className="nav-link">About Us</NavLink>
        <NavLink to="/menu" className="nav-link">Menu</NavLink>
        <NavLink to="/reservation" className="nav-link">Reservation</NavLink>
        <NavLink to="/contact" className="nav-link">Contact Us</NavLink>

        <div className="auth-links">
          <span className="auth-user">Hi, {user.name}</span>
          <button type="button" className="button auth-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        <button
          type="button"
          className="button"
          id="toggleDarkMode"
          style={{ right: "10px", position: "absolute" }}
          onClick={toggleDarkMode}
        >
          🌙 Dark Mode
        </button>
      </nav>
    </header>
  );
};

export default Header;
