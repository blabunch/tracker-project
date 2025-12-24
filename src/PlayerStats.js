import React, { useState } from "react";
import { useFaceitPlayer } from "./hooks/useFaceitPlayer";
import levelImages from './levelImages';
import steamLogo from "./social/steam.png";
import faceitLogo from "./social/circle_faceit.png";
import "./styles/style.css";

const PlayerStats = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGame, setSelectedGame] = useState("cs2");
  const { playerStats, analyserStats, loading, error, fetchPlayerData } = useFaceitPlayer();

  const handleSearch = () => {
    fetchPlayerData(searchQuery);
  };

  const steamProfileUrl = playerStats ? `https://steamcommunity.com/profiles/${playerStats.steam_id_64}` : "#";
  const faceitProfileUrl = playerStats ? `https://www.faceit.com/en/players/${playerStats.nickname}` : "#";

  return (
    <div className="container">
      <h1>Faceit Tracker</h1>
      <h2>Статистика гравця</h2>

      <div className="search-form">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Введіть Faceit нікнейм або Steam ID"
        />
        <button className="search-button" onClick={handleSearch}>Пошук</button>
      </div>

      {loading && <p className="loading-message">Завантаження...</p>}
      {error && <p className="error-message">{error}</p>}

      {playerStats && (
        <div className="stats-card">
          <h2>{playerStats.nickname}</h2>
          <div className="player-info">
            <img src={playerStats.avatar} alt="Avatar" />
            <div>
              <p><strong>Країна:</strong> {playerStats.country || "Немає даних"}</p>
              <p><strong>Steam ID:</strong> {playerStats.steam_id_64 || "Немає даних"}</p>
            </div>
          </div>

          {playerStats.games?.[selectedGame] && (
            <div>
              <h3>Статистика {selectedGame.toUpperCase()}</h3>
              <p><strong>Рівень:</strong> {playerStats.games[selectedGame].skill_level || "Немає даних"}</p>

              {playerStats.games[selectedGame].skill_level && (
                <img
                  className="level-image"
                  src={levelImages[playerStats.games[selectedGame].skill_level]}
                  alt={`Рівень ${playerStats.games[selectedGame].skill_level}`}
                />
              )}

              <p><strong>Faceit Elo:</strong> {playerStats.games[selectedGame].faceit_elo || "Немає даних"}</p>
              <p><strong>Регіон:</strong> {playerStats.games[selectedGame].region || "Немає даних"}</p>
            </div>
          )}

          {analyserStats && (
            <div className="analyser-stats">
              <h3>Розширена статистика</h3>
              <p><strong>K/D Ratio:</strong> {analyserStats.real_kdr || "Немає даних"}</p>
              <p><strong>Вбивства:</strong> {analyserStats.k || "Немає даних"}</p>
              <p><strong>Смерті:</strong> {analyserStats.d || "Немає даних"}</p>
              <p><strong>HS%:</strong> {analyserStats.hsp || "Немає даних"}%</p>
              <p><strong>Перемоги:</strong> {analyserStats.w || "Немає даних"}</p>
              <p><strong>Матчі:</strong> {analyserStats.m || "Немає даних"}</p>
              <p><strong>Winrate:</strong> {analyserStats.wr || "Немає даних"}%</p>
              <p><strong>HLTV рейтинг:</strong> {analyserStats.hltv?.toFixed(2) || "Немає даних"}</p>
              <p><strong>Поточний Elo:</strong> {analyserStats.current_elo || "Немає даних"}</p>
              <p><strong>Найвищий Elo:</strong> {analyserStats.highest_elo || "Немає даних"}</p>
            </div>
          )}
          {error && (
               <div className="error-message">
               <p>{error}</p>
                </div>
              )}


          <div className="game-buttons">
            <button className="game-button" onClick={() => setSelectedGame("csgo")}>CS:GO</button>
            <button className="game-button" onClick={() => setSelectedGame("cs2")}>CS2</button>
          </div>

          <div className="profile-buttons">
            <a href={steamProfileUrl} target="_blank" rel="noopener noreferrer">
              <img src={steamLogo} alt="Steam Profile" className="profile-logo" />
            </a>
            <a href={faceitProfileUrl} target="_blank" rel="noopener noreferrer">
              <img src={faceitLogo} alt="Faceit Profile" className="profile-logo" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlayerStats;
