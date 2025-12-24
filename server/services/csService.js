const axios = require('axios');

const getFaceitStats = async (nickname, game = 'cs2') => {
    try {
        const headers = { 
            'Authorization': `Bearer ${process.env.FACEIT_API_KEY}`,
            'Accept': 'application/json' 
        };

        const playerRes = await axios.get(
            `https://open.faceit.com/data/v4/players?nickname=${nickname}`, 
            { headers }
        );
        const player = playerRes.data;

        const statsRes = await axios.get(
            `https://open.faceit.com/data/v4/players/${player.player_id}/stats/${game}`,
            { headers }
        );
        const lifetime = statsRes.data.lifetime || {};

        const historyRes = await axios.get(
            `https://open.faceit.com/data/v4/players/${player.player_id}/history?game=${game}&limit=20`,
            { headers }
        );
        const matches = historyRes.data.items || [];

        const safeKdr = lifetime["Average K/D Ratio"] || lifetime["K/D Ratio"];

        let avgKills = "N/A";
        const extKills = parseFloat(lifetime["Total Kills with extended stats"]);
        const extMatches = parseFloat(lifetime["Total Matches"]); 
        if (extKills && extMatches > 0) {
            avgKills = (extKills / extMatches).toFixed(0);
        }

        const recentResults = matches.map(match => {
            let myFaction = 'faction1'; 
            if (match.teams && match.teams.faction1 && match.teams.faction1.players) {
                const p1 = match.teams.faction1.players.find(p => p.player_id === player.player_id);
                if (!p1) myFaction = 'faction2';
            }
            return match.results.winner === myFaction ? '1' : '0';
        }).slice(0, 5);

        let bestMap = null;
        if (statsRes.data.segments) {
             const maps = statsRes.data.segments.filter(m => parseInt(m.stats.Matches) > 5);
             if (maps.length > 0) {
                 const best = maps.reduce((a, b) => parseInt(a.stats["Win Rate %"]) > parseInt(b.stats["Win Rate %"]) ? a : b);
                 bestMap = { name: best.label, winRate: best.stats["Win Rate %"], image: best.img_regular };
             }
        }

        return {
            profile: {
                nickname: player.nickname,
                avatar: player.avatar || "https://assets.faceit-cdn.net/avatars/placeholder.png",
                country: player.country,
                level: player.games[game]?.skill_level || 0,
                elo: player.games[game]?.faceit_elo || "N/A",
                faceitUrl: player.faceit_url.replace('{lang}', 'en')
            },
            stats: {
                matches: lifetime["Matches"],
                winRate: lifetime["Win Rate %"],
                kdr: safeKdr, 
                hs: lifetime["Average Headshots %"],
                adr: lifetime["ADR"] || "N/A", 
                avgKills: avgKills, 
                currentStreak: lifetime["Current Win Streak"],
                longStreak: lifetime["Longest Win Streak"],
                recentResults: recentResults,
                bestMap: bestMap,
                gameMode: game
            }
        };

    } catch (error) {
        console.error("Faceit Error:", error.message);
        if (error.response && error.response.status === 404) {
            throw new Error("Player not found");
        }
        throw error;
    }
};

module.exports = { getFaceitStats };