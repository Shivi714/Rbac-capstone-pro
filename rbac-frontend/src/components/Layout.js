import React from "react";
import { useNavigate } from "react-router-dom";
import "./Layout.css";

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="logo">RBAC Pro</h2>
        <nav>
          <ul>
            <li onClick={() => navigate("/dashboard")}>🏠 Dashboard</li>
            <li onClick={() => navigate("/posts")}>📰 Posts</li>
            {role === "admin" && (
              <li onClick={() => navigate("/users")}>👥 Manage Users</li>
            )}
            <li onClick={() => navigate("/settings")}>⚙️ Settings</li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <header className="topbar">
          <div className="user-info">
            <span>👤 {username}</span>
            <small>({role})</small>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </header>
        <main className="content-area">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
