const axios = require("axios");

let HERO_MAP = null;

const loadHeroes = async () => {
  if (HERO_MAP) return HERO_MAP;
  try {
    const res = await axios.get("https://api.opendota.com/api/constants/heroes");
    HERO_MAP = res.data;
    return HERO_MAP;
  } catch (error) {
    console.error("Failed to load heroes:", error.message);
    return {};
  }
};

const getHeroImage = (heroId, heroes) => {
  if (!heroes) return null;
  const hero = Object.values(heroes).find(h => h.id === heroId);
  if (!hero) return null;

  return {
    name: hero.localized_name,
    img: `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${hero.name.replace("npc_dota_hero_", "")}.png`
  };
};

const getDotaStats = async (accountId) => {
  try {
    const heroes = await loadHeroes();

    const [profileRes, wlRes, recentRes, heroesRes] = await Promise.all([
      axios.get(`https://api.opendota.com/api/players/${accountId}`),
      axios.get(`https://api.opendota.com/api/players/${accountId}/wl`),
      axios.get(`https://api.opendota.com/api/players/${accountId}/recentMatches`),
      axios.get(`https://api.opendota.com/api/players/${accountId}/heroes`)
    ]);

    const profile = profileRes.data.profile;
    if (!profile) throw new Error("Profile not found");

    const totalMatches = wlRes.data.win + wlRes.data.lose;
    const totalWinRate = totalMatches > 0
        ? ((wlRes.data.win / totalMatches) * 100).toFixed(1)
        : "0.0";

    const recent = recentRes.data.slice(0, 10);
    const recentWins = recent.filter(m => m.radiant_win === (m.player_slot < 128)).length;

    const avg = (key) => {
      if (recent.length === 0) return "0";
      return (recent.reduce((s, m) => s + (m[key] || 0), 0) / recent.length).toFixed(1);
    };

    return {
      profile: {
        nickname: profile.personaname || "Unknown",
        avatar: profile.avatarfull || "",
        rank_tier: profileRes.data.rank_tier,
        country: profile.loccountrycode || ""
      },
      stats: {
        totalMatches,
        totalWinRate,
        analyzedMatches: recent.length,
        recentWinRate: recent.length > 0 ? ((recentWins / recent.length) * 100).toFixed(1) : "0.0",
        
        kda: `${avg("kills")}/${avg("deaths")}/${avg("assists")}`,
        gpm: avg("gold_per_min"),
        xpm: avg("xp_per_min"),
        hd: avg("hero_damage"),
        td: avg("tower_damage"),

        recentHistory: recent.map(m => m.radiant_win === (m.player_slot < 128) ? "1" : "0"),

        topHeroes: heroesRes.data
          .filter(h => h.games >= 10)
          .sort((a, b) => b.games - a.games)
          .slice(0, 5)
          .map(h => {
            const heroData = getHeroImage(h.hero_id, heroes);
            return {
              name: heroData?.name || "Unknown",
              img: heroData?.img || null,
              games: h.games,
              winrate: ((h.win / h.games) * 100).toFixed(1)
            };
          })
      }
    };
  } catch (err) {
    console.error("Dota Service Error:", err.message);
    throw err; 
  }
};

module.exports = { getDotaStats };