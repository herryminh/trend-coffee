const express = require('express');
const router = express.Router();

const categoryController = require('../app/controllers/categoryController');

router.get('/', categoryController.index);
router.get('/create', categoryController.create);
router.post('/store', categoryController.store);

module.exports = router;