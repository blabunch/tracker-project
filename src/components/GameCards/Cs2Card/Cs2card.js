import React from 'react';
import '../UniStyle.scss';

const Cs2Card = ({ data, onGameChange, currentGame }) => {
  if (!data) return null;
  const { profile, stats, gameLevel } = data;

  return (
    <div className="game-card theme-cs2">
      <div className="game-card__header">
        <img src={profile.avatar} alt="Avatar" className="avatar" />
        <div className="info">
          <h2>{profile.nickname}</h2>
          <p>{profile.country} • FACEIT {currentGame.toUpperCase()}</p>
        </div>
        
        <div className="mode-switcher">
            <button className={currentGame === 'cs2' ? 'active' : ''} onClick={() => onGameChange('cs2')}>CS2</button>
            <button className={currentGame === 'csgo' ? 'active' : ''} onClick={() => onGameChange('csgo')}>CS:GO</button>
        </div>

        <div className="rank">
            {}
            {gameLevel.levelImg && (
                <img src={gameLevel.levelImg} alt={`Lvl ${gameLevel.level}`} className="rank-img" style={{width: '45px', marginBottom: '5px'}}/>
            )}
            <span className="rank-val accent">{gameLevel.elo}</span>
            <span className="rank-label">ELO</span>
        </div>
      </div>

      <div className="game-card__grid">
        <div className="stat-box">
            <h3>K/D Ratio</h3>
            <span className="value accent">{stats.kdr}</span>
        </div>
        <div className="stat-box">
            <h3>Avg Kills</h3>
            <span className="value">{stats.avgKills}</span>
        </div>
        <div className="stat-box">
            <h3>Headshots</h3>
            <span className="value">{stats.hs}%</span>
        </div>
        <div className="stat-box">
            <h3>ADR</h3>
            <span className="value">{stats.adr}</span>
        </div>
      </div>

      <div className="extended-stats">
        <div>
            <span className="section-title">Lifetime Stats</span>
            <div className="game-card__grid" style={{gridTemplateColumns:'1fr 1fr'}}>
                <div className="stat-box">
                    <h3>Matches</h3>
                    <span className="value">{stats.matches}</span>
                </div>
                <div className="stat-box">
                    <h3>Winrate</h3>
                    <span className="value">{stats.winRate}%</span>
                </div>
            </div>
             <div style={{marginTop:'15px'}}>
                <span className="section-title">Best Map</span>
                {stats.bestMap ? (
                    <div className="map-card" style={{backgroundImage: `url(${stats.bestMap.image})`}}>
                        <span>{stats.bestMap.name}</span>
                        <span className="winrate">{stats.bestMap.winRate}% WR</span>
                    </div>
                ) : <div>No data</div>}
            </div>
        </div>

        <div>
             <span className="section-title">Recent Form</span>
             <div className="history-row">
                {stats.recent && stats.recent.map((res, i) => (
                    <div key={i} className={`match-result ${res === '1' ? 'win' : 'loss'}`}>
                        {res === '1' ? 'W' : 'L'}
                    </div>
                ))}
             </div>
             
             <div style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
                 <div className="stat-box" style={{flex: 1}}>
                    <h3>Streak</h3>
                    <span className="value">{stats.currentStreak}</span>
                 </div>
                 <div className="stat-box" style={{flex: 1}}>
                    <h3>Record</h3>
                    <span className="value">{stats.longStreak}</span>
                 </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Cs2Card;