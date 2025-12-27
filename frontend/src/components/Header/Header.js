import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Header.scss';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/assignments" className="header__logo">
          <span className="header__logo-icon">⚡</span>
          <span className="header__logo-text">CipherSQL Studio</span>
        </Link>
        <nav className="header__nav">
          <Link to="/assignments" className="header__nav-link">Dashboard</Link>
          
          <div className="header__user" onClick={() => setShowDropdown(!showDropdown)}>
            <div className="header__avatar">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="header__username">{user?.username || 'User'}</span>
            
            {showDropdown && (
              <div className="header__dropdown">
                <div className="header__dropdown-item header__dropdown-info">
                  <div className="header__dropdown-name">{user?.fullName}</div>
                  <div className="header__dropdown-email">{user?.email}</div>
                </div>
                <div className="header__dropdown-divider"></div>
                <button onClick={handleLogout} className="header__dropdown-item header__dropdown-logout">
                  <span>🚪</span> Sign Out
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
