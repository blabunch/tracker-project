import React from 'react';
import '../UniStyle.scss';

const ValorantCard = ({ data }) => {
  if (!data) return null;
  const { profile, stats, gameLevel } = data;

  return (
    <div className="game-card theme-valorant">
      <div className="game-card__header">
        <img src={profile.avatar} alt="Avatar" className="avatar" />
        <div className="info">
          <h2>{profile.nickname} <span style={{fontSize:'0.5em', opacity:0.7}}>#{profile.tag}</span></h2>
          <p>{profile.country} • Valorant</p>
        </div>
        <div className="rank">
            {gameLevel.rankImg && <img src={gameLevel.rankImg} alt="Rank" style={{height:'40px', marginBottom: '5px'}} />}
            <span className="rank-val accent">{gameLevel.rankName}</span>
            <span className="rank-label">{gameLevel.elo} RR</span>
        </div>
      </div>
      <div className="section-title">Lifetime Career (All Acts)</div>
      <div className="game-card__grid">
        <div className="stat-box">
            <h3>Total Matches</h3>
            <span className="value">{stats.totalGames}</span>
        </div>
        <div className="stat-box">
            <h3>Total Winrate</h3>
            <span className="value accent">{stats.totalWinRate}%</span>
        </div>
        <div className="stat-box">
            <h3>Total Wins</h3>
            <span className="value" style={{color:'#4CAF50'}}>{stats.totalWins}</span>
        </div>
        <div className="stat-box">
            <h3>Total Losses</h3>
            <span className="value" style={{color:'#ff4655'}}>{stats.totalLosses}</span>
        </div>
      </div>
      <div className="section-title">Current Form (Last 20)</div>
      <div className="game-card__grid">
        <div className="stat-box">
            <h3>K/D Ratio</h3>
            <span className="value accent">{stats.kdr}</span>
        </div>
        <div className="stat-box">
            <h3>Avg ADR</h3>
            <span className="value">{stats.adr}</span>
        </div>
        <div className="stat-box">
            <h3>Headshot %</h3>
            <span className="value">{stats.hs}%</span>
        </div>
        <div className="stat-box">
            <h3>Recent Winrate</h3>
            <span className="value">{stats.recentWinRate}%</span>
        </div>
      </div>
      <div className="extended-stats">
        <div>
             <span className="section-title" style={{marginTop:'10px'}}>Top Agents</span>
             <div className="agent-list">
                {stats.topAgents && stats.topAgents.map((agent, i) => (
                    <div key={i} className="agent-row">
                        <img src={agent.img} alt={agent.name} />
                        <span className="name">{agent.name}</span>
                        <span className="stats">{agent.count} games</span>
                    </div>
                ))}
             </div>
        </div>
        
        <div>
            {stats.bestMap && (
                <>
                    <span className="section-title" style={{marginTop:'10px'}}>Best Map (Recent)</span>
                    <div className="map-card" style={{backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5))`, backgroundSize:'cover'}}>
                        <span>{stats.bestMap.name}</span>
                        <span className="winrate">{stats.bestMap.winRate}% WR</span>
                    </div>
                </>
            )}
            
            <span className="section-title" style={{marginTop:'20px'}}>History</span>
            <div className="history-row">
                {stats.recent && stats.recent.map((res, i) => (
                    <div key={i} className={`match-result ${res === '1' ? 'win' : res === 'D' ? 'draw' : 'loss'}`}>
                        {res === '1' ? 'W' : res === 'D' ? 'D' : 'L'}
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
export default ValorantCard;