const axios = require('axios');

const getValorantStats = async (name, tag) => {
    try {
        const apiKey = process.env.VALORANT_API_KEY; // HENRIKDEV API KEY
        if (!apiKey) throw new Error("API Key missing");

        const headers = { 'Authorization': apiKey, 'User-Agent': 'Mozilla/5.0' };
        const encodedName = encodeURI(name);
        const encodedTag = encodeURI(tag);

        const [accountRes, mmrRes, matchesRes] = await Promise.all([
            axios.get(`https://api.henrikdev.xyz/valorant/v1/account/${encodedName}/${encodedTag}`, { headers }),
            axios.get(`https://api.henrikdev.xyz/valorant/v2/mmr/eu/${encodedName}/${encodedTag}`, { headers }),
            axios.get(`https://api.henrikdev.xyz/valorant/v3/matches/eu/${encodedName}/${encodedTag}?size=20&mode=competitive`, { headers })
        ]);

        const account = accountRes.data.data;
        const mmr = mmrRes.data.data;
        const matches = matchesRes.data.data || [];
        const puuid = account.puuid;

        // Lifetime stats logic
        let lifeGames = 0;
        let lifeWins = 0;
        if (mmr.by_season) {
            Object.values(mmr.by_season).forEach(season => {
                if (typeof season.wins === 'number' && typeof season.number_of_games === 'number') {
                    lifeWins += season.wins;
                    lifeGames += season.number_of_games;
                }
            });
        }
        const lifeWr = lifeGames > 0 ? ((lifeWins / lifeGames) * 100).toFixed(1) : "0";

        // Recent stats logic
        let totalDmg = 0, totalScore = 0, totalRounds = 0;
        let kills = 0, deaths = 0, heads = 0, shots = 0;
        let recentWins = 0;
        
        const agentStats = {};
        const mapStats = {}; 
        const recentResults = [];

        matches.forEach(match => {
            const player = match.players.all_players.find(p => p.puuid === puuid);
            if (!player) return;

            const roundsPlayed = match.metadata?.rounds_played || (match.teams.red.rounds_won + match.teams.blue.rounds_won);
            if (player.damage_made && roundsPlayed) {
                totalDmg += player.damage_made;
                totalRounds += roundsPlayed;
            }
            if (player.stats.score) totalScore += player.stats.score;

            kills += player.stats.kills;
            deaths += player.stats.deaths;
            heads += player.stats.headshots;
            shots += (player.stats.headshots + player.stats.bodyshots + player.stats.legshots);

            const myTeam = player.team.toLowerCase();
            const hasWon = match.teams[myTeam].has_won;
            if (hasWon) recentWins++;

            if (recentResults.length < 5) {
                if (match.teams.red.rounds_won === match.teams.blue.rounds_won) recentResults.push('D');
                else recentResults.push(hasWon ? '1' : '0');
            }

            const char = player.character || "Unknown";
            if (agentStats[char]) agentStats[char].count++;
            else agentStats[char] = { count: 1, img: player.assets.agent.small };

            const mapName = match.metadata.map;
            if (!mapStats[mapName]) mapStats[mapName] = { played: 0, wins: 0 };
            mapStats[mapName].played++;
            if (hasWon) mapStats[mapName].wins++;
        });

        const adr = totalRounds > 0 ? (totalDmg / totalRounds).toFixed(0) : "0";
        const acs = totalRounds > 0 ? (totalScore / totalRounds).toFixed(0) : "0";
        const kdr = deaths > 0 ? (kills / deaths).toFixed(2) : kills;
        const hs = shots > 0 ? ((heads / shots) * 100).toFixed(1) : 0;
        const recentWr = matches.length > 0 ? ((recentWins / matches.length) * 100).toFixed(0) : 0;

        const topAgents = Object.entries(agentStats)
            .map(([name, data]) => ({ name, count: data.count, img: data.img }))
            .sort((a, b) => b.count - a.count)
            .slice(0, 3);

        let bestMap = null;
        const sortedMaps = Object.entries(mapStats)
            .map(([name, data]) => ({ 
                name, 
                winRate: ((data.wins / data.played) * 100).toFixed(0),
                played: data.played 
            }))
            .sort((a, b) => parseFloat(b.winRate) - parseFloat(a.winRate) || b.played - a.played);
        
        if (sortedMaps.length > 0) bestMap = sortedMaps[0];

        return {
            profile: {
                nickname: account.name,
                tag: account.tag,
                avatar: account.card.small,
                level: account.account_level,
                region: account.region
            },
            stats: {
                rank: mmr.current_data.currenttierpatched,
                rank_img: mmr.current_data.images.small,
                elo: mmr.current_data.elo,
                kdr, hs, adr, acs,
                recentWinRate: recentWr,
                totalGames: lifeGames,
                totalWins: lifeWins,
                totalLosses: lifeGames - lifeWins,
                totalWinRate: lifeWr,
                recent: recentResults,
                topAgents,
                bestMap
            }
        };

    } catch (error) {
        console.error("Valorant Service Error:", error.message);
        throw error;
    }
};

module.exports = { getValorantStats };