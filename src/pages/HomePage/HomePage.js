import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.scss';

const games = [
  { id: 'cs2', name: 'Counter-Strike 2', color: 'var(--color-cs2)', link: '/cs2' },
  { id: 'dota', name: 'Dota 2', color: 'var(--color-dota)', link: '/dota' },
  { id: 'valorant', name: 'Valorant', color: 'var(--color-valorant)', link: '/valorant' },
];

const Home = () => {
  return (
    <div className="home-page">
      <div className="home-content">
        <h1 className="hero-title">Choose Your <span className="highlight">Battlefield</span></h1>
        <p className="hero-subtitle">Track your stats across multiple dimensions.</p>
        
        <div className="games-grid">
          {games.map((game) => (
            <Link to={game.link} key={game.id} className={`game-card-link theme-${game.id}`}>
              <div className="card-inner">
                <div className="glow" style={{background: game.color}}></div>
                <h2>{game.name}</h2>
                <span className="arrow">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;