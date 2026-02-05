import React, { useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Header.css";

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      {/* Logo */}
      <Link to="/" className="nav-logo">
        🚌 SAK Bus Booking
      </Link>

      {/* Nav links */}
      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/buses">Buses</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>

        {user ? (
          <>
            {user.role === 'admin' ? (
              <NavLink to="/admin-dashboard">Admin</NavLink>
            ) : (
              <NavLink to="/user-dashboard">Dashboard</NavLink>
            )}
            <button
              onClick={handleLogout}
              className="nav-btn-logout"
            >
              Logout
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-login">
            Login
          </Link>
        )}
      </nav>
    </header>
  );
};

export default Header;
