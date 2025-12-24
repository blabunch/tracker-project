import React from "react";
import "../UniStyle.scss";

const DotaCard = ({ data }) => {
  if (!data) return null;

  const { profile, stats, gameLevel } = data;

  return (
    <div className="game-card theme-dota">
      <div className="game-card__header">
        <img src={profile.avatar} alt="Avatar" className="avatar" />

        <div className="info">
          <h2>{profile.nickname}</h2>
          <p>Dota 2 • OpenDota Statistics</p>
        </div>

        <div className="rank">
          {gameLevel.rankImg && (
            <img
              src={gameLevel.rankImg}
              alt="Rank"
              style={{ width: "60px", marginBottom: "5px" }}
            />
          )}
          <span className="rank-val accent">{gameLevel.rankName}</span>
          <span className="rank-label">Rank</span>
        </div>
      </div>

      <div className="section-title">Lifetime</div>
      <div className="game-card__grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
        <div className="stat-box">
          <h3>Total Matches</h3>
          <span className="value">{stats.totalMatches}</span>
        </div>
        <div className="stat-box">
          <h3>Winrate</h3>
          <span className="value accent">{stats.totalWinRate}%</span>
        </div>
      </div>

      <div className="section-title">Recent Form</div>

      <div className="game-card__grid">
        <div className="stat-box">
          <h3>KDA</h3>
          <span className="value accent">{stats.kda}</span>
        </div>
        <div className="stat-box">
          <h3>Winrate</h3>
          <span className="value">{stats.recentWinRate}%</span>
        </div>
        <div className="stat-box">
          <h3>Hero DMG</h3>
          <span className="value">{stats.hd}</span>
        </div>
        <div className="stat-box">
          <h3>GPM / XPM</h3>
          <span className="value">
            {stats.gpm} / {stats.xpm}
          </span>
        </div>
        <div className="stat-box">
          <h3>Tower DMG</h3>
          <span className="value">{stats.td}</span>
        </div>
      </div>

      {stats.topHeroes?.length > 0 && (
        <>
          <span className="section-title">Top Heroes</span>
          <div className="agent-list">
            {stats.topHeroes.map((hero, i) => (
              <div key={i} className="agent-row">
                {hero.img && <img src={hero.img} alt={hero.name} />}
                <span>{hero.name}</span>
                <span>{hero.games} games</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default DotaCard;