import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { usePlayerStats } from '../../hooks/usePlayerStats';
import { mapCs2Data, mapDotaData, mapValorantData } from '../../utils/mappers';
import './GamePage.scss';

import SearchForm from '../../components/SearchForm/SearchForm';
import Cs2Card from '../../components/GameCards/Cs2Card/Cs2card'; // Перевір назву файлу (Cs2card vs Cs2Card)
import DotaCard from '../../components/GameCards/DotaCard/DotaCard';
import ValorantCard from '../../components/GameCards/ValorantCard/ValorantCard';

const GamePage = () => {
  const { gameName } = useParams();
  const { data, loading, error, fetchStats, resetData } = usePlayerStats();
  const [lastQuery, setLastQuery] = useState('');
  const [csGame, setCsGame] = useState('cs2');
  useEffect(() => {
    resetData();
    setLastQuery('');
    setCsGame('cs2');
    document.body.className = '';
    document.body.classList.add(`theme-${gameName}`);
    return () => { document.body.className = ''; };
  }, [gameName, resetData]);

  const handleSearch = (query) => {
    if (!query.trim()) return;
    setLastQuery(query);
    const param = gameName === 'cs2' ? csGame : null;
    fetchStats(query, gameName, param);
  };

  const handleCsGameChange = (newGame) => {
    if (newGame === csGame) return;
    setCsGame(newGame);
    if (lastQuery) fetchStats(lastQuery, 'cs2', newGame);
  };

  const renderCard = () => {
    if (!data) return null;

    let cardContent;
    switch (gameName) {
      case 'cs2': 
        cardContent = <Cs2Card data={mapCs2Data(data)} onGameChange={handleCsGameChange} currentGame={csGame} />;
        break;
      case 'dota': 
        cardContent = <DotaCard data={mapDotaData(data)} />;
        break;
      case 'valorant': 
        cardContent = <ValorantCard data={mapValorantData(data)} />;
        break;
      default: 
        return <div className="error-container">Game not supported</div>;
    }

    return <div className="fade-in">{cardContent}</div>;
  };

  return (
    <div className="game-page">
      <h1 className="game-page__title">{gameName.toUpperCase()} STATS</h1>
      
      <SearchForm key={gameName} onSearch={handleSearch} loading={loading} />

      {loading && (
        <div className="loader-container">
          <div className="spinner"></div>
          <div className="loading-text">SCANNING MATCH HISTORY...</div>
        </div>
      )}

      {error && (
        <div className="error-container">
          <span>⚠️ {error}</span>
        </div>
      )}

      {!loading && !error && data && renderCard()}
    </div>
  );
};

export default GamePage;