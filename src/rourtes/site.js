const express = require('express');
const router = express.Router();

const siteController = require('../app/controllers/siteController');

// NewsController.index;
router.get('/', siteController.index);
router.post('/transaction/store', siteController.store);

module.exports = router;
