const express = require('express');
const router = express.Router();

const statisticsController = require('../app/controllers/statisticsController');

router.get('/', statisticsController.index);
router.get('/revenue', statisticsController.revenue);
router.get('/expenses', statisticsController.expenses);
router.get('/dashboard', statisticsController.dashboard);

module.exports = router;