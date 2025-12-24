import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './TopBar.scss';

const TopBar = () => {
  const location = useLocation();
  const getCurrentTheme = () => {
    if (location.pathname.includes('cs2')) return 'theme-cs2';
    if (location.pathname.includes('dota')) return 'theme-dota';
    if (location.pathname.includes('valorant')) return 'theme-valorant';
    return '';
  };

  return (
    <header className={`top-bar ${getCurrentTheme()}`}>
      <div className="top-bar__container">
        <div className="top-bar__logo">
          <NavLink to="/">GAME<span className="highlight">HUB</span></NavLink>
        </div>

        <nav className="top-bar__nav">
          <NavLink to="/cs2" className={({ isActive }) => isActive ? "nav-link active-cs2" : "nav-link"}>
            CS2
          </NavLink>
          <NavLink to="/dota" className={({ isActive }) => isActive ? "nav-link active-dota" : "nav-link"}>
            DOTA 2
          </NavLink>
          <NavLink to="/valorant" className={({ isActive }) => isActive ? "nav-link active-val" : "nav-link"}>
            VALORANT
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default TopBar;