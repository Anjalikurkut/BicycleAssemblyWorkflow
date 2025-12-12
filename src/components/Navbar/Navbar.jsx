import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";
import "./navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/board" className="navbar-logo">
          🚴 Bicycle Assembly
        </Link>
        <div className="navbar-menu">
          <Link to="/board" className="navbar-link">Board</Link>
          <Link to="/create" className="navbar-link">Create Bicycle</Link>
          <button onClick={handleLogout} className="navbar-logout">Logout</button>
        </div>
      </div>
    </nav>
  );
}

