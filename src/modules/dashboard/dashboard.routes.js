const express = require('express');
const router = express.Router();
const DashboardController = require('./dashboard.controller');

router.get('/overview', DashboardController.getOverview);

module.exports = router;