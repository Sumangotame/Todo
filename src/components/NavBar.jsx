import { useState } from "react";
import {
  FaTasks,
  FaBell,
  FaMoon,
  FaSun,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import "./NavBar.css";

function NavBar({ searchTerm, setSearchTerm, notifications }) {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] =
  useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark-mode");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <FaTasks />
        <span>TaskFlow</span>
      </div>

      {/* Hamburger */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Nav Content */}
      <div className={`nav-content ${menuOpen ? "active" : ""}`}>
        {/* Search */}
        <input
          type="text"
          placeholder="Search tasks..."
          className="search-box"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

      <div className="notification-section">
  <div
    className="icon-wrapper"
    onClick={() =>
      setShowNotifications(!showNotifications)
    }
  >
    <FaBell className="icon" />

    <span className="badge">
      {notifications.length}
    </span>
  </div>

  {showNotifications && (
    <div className="notification-dropdown">
      <h4>Notifications</h4>

      {notifications.length === 0 ? (
        <p>No notifications yet</p>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification.id}
            className="notification-item"
          >
            <p>{notification.message}</p>
            <small>{notification.time}</small>
          </div>
        ))
      )}
    </div>
  )}
</div>

        {/* Theme Toggle */}
        <button className="theme-btn" onClick={toggleTheme}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        {/* Profile */}
        <div className="profile-section">
          <FaUserCircle
            className="profile-icon"
            onClick={() => setShowProfile(!showProfile)}
          />

          {showProfile && (
            <div className="dropdown">
              <p>My Profile</p>
              <p>Settings</p>
              <button className="logout-btn">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default NavBar;