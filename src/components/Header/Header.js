import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <Link to="/" className="header-title-link">
            <h1 className="header-title">UFC Rankings</h1>
          </Link>
          <nav className="header-nav">
            <Link to="/" className="nav-link">Rankings</Link>
            <Link to="/events" className="nav-link">Eventos</Link>
          </nav>
        </div>
        <p className="header-subtitle">Rankings Oficiais - Ultimate Fighting Championship</p>
      </div>
    </header>
  );
};

export default Header;