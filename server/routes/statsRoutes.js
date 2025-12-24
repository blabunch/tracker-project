const express = require('express');
const router = express.Router();
const statsController = require('../controllers/statsController');

router.get('/cs2/:nickname', statsController.getCs2Stats);

router.get('/dota/:steamId', statsController.getDotaStats);

router.get('/valorant/:name/:tag', statsController.getValorantStats);

module.exports = router;