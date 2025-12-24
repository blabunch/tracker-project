const faceitService = require('../services/csService');
const dotaService = require('../services/dotaService');
const valorantService = require('../services/valorantService');

const getCs2Stats = async (req, res) => {
    const game = req.query.game || 'cs2';
    const nickname = req.params.nickname;
    try {
        const data = await faceitService.getFaceitStats(nickname, game);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getDotaStats = async (req, res) => {
    try {
      const { steamId } = req.params;
      const mode = req.query.mode || 'ranked';
      const data = await dotaService.getDotaStats(steamId, mode);
    res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error fetching Dota stats", error: error.message });
    }
};

const getValorantStats = async (req, res) => {
    try {
        const { name, tag } = req.params;
        const data = await valorantService.getValorantStats(name, tag);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Error fetching Valorant stats", error: error.message });
    }
};

module.exports = { getCs2Stats, getDotaStats, getValorantStats };