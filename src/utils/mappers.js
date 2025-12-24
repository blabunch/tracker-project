import lvl1 from '../assets/levels/lvl1.svg';
import lvl2 from '../assets/levels/lvl2.svg';
import lvl3 from '../assets/levels/lvl3.svg';
import lvl4 from '../assets/levels/lvl4.svg';
import lvl5 from '../assets/levels/lvl5.svg';
import lvl6 from '../assets/levels/lvl6.svg';
import lvl7 from '../assets/levels/lvl7.svg';
import lvl8 from '../assets/levels/lvl8.svg';
import lvl9 from '../assets/levels/lvl9.svg';
import lvl10 from '../assets/levels/lvl10.svg';

const levelImages = { 1: lvl1, 2: lvl2, 3: lvl3, 4: lvl4, 5: lvl5, 6: lvl6, 7: lvl7, 8: lvl8, 9: lvl9, 10: lvl10 }; 

// === CS2 MAPPER ===
export const mapCs2Data = (apiData) => {
  if (!apiData) return null;
  const { profile, stats } = apiData;
  
  return {
    profile: {
        nickname: profile.nickname,
        avatar: profile.avatar,
        country: profile.country,
        steamUrl: `https://steamcommunity.com/profiles/${profile.steam_id_64}`,
        faceitUrl: profile.faceitUrl,
    },
    
    gameLevel: {
        level: profile.level,
        elo: profile.elo, 
        levelImg: levelImages[profile.level] || null 
    },

    stats: {
        kdr: stats.kdr,
        winRate: stats.winRate,
        hs: stats.hs,
        matches: stats.matches,
        currentStreak: stats.currentStreak,
        longStreak: stats.longStreak,
        avgKills: stats.avgKills,
        adr: stats.adr,
        recent: stats.recentResults, 
        bestMap: stats.bestMap,
    }
  };
};

const getDotaRankName = (tier) => {
  if (!tier) return "Uncalibrated";
  const medal = Math.floor(tier / 10);
  const star = tier % 10;
  const medals = [
    "Unknown",
    "Herald",
    "Guardian",
    "Crusader",
    "Archon",
    "Legend",
    "Ancient",
    "Divine",
    "Immortal"
  ];
  return `${medals[medal]} ${star || ""}`;
};

const getRankImage = (tier) => {
  if (!tier) return null;
  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/rank_icons/rank_${tier}.png`;
};

export const mapDotaData = (apiData) => {
  if (!apiData) return null;

  return {
    profile: apiData.profile,
    gameLevel: {
      rankName: getDotaRankName(apiData.profile.rank_tier),
      rankImg: getRankImage(apiData.profile.rank_tier)
    },
    stats: apiData.stats
  };
};
// === VALORANT MAPPER ===
export const mapValorantData = (apiData) => {
  if (!apiData) return null;
  const { profile, stats } = apiData;

  return {
    profile: {
        nickname: profile.nickname,
        tag: profile.tag,
        avatar: profile.avatar,
        country: profile.region ? profile.region.toUpperCase() : 'UNK',
        faceitUrl: `https://tracker.gg/valorant/profile/riot/${encodeURIComponent(profile.nickname)}%23${encodeURIComponent(profile.tag)}/overview`, 
    },

    gameLevel: {
      rankName: stats.rank,
      rankImg: stats.rank_img,
      elo: stats.elo,
      level: profile.level
    },

    stats: {
      kdr: stats.kdr,
      hs: stats.hs,
      recentWinRate: stats.recentWinRate,
      adr: stats.adr,

      totalGames: stats.totalGames,
      totalWins: stats.totalWins,
      totalLosses: stats.totalLosses,
      totalWinRate: stats.totalWinRate,

      recent: stats.recent,
      topAgents: stats.topAgents,
      bestMap: stats.bestMap
    }
  };
};