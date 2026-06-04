const express = require('express');
const router = express.Router();

const transactionController = require('../app/controllers/transactionController');

router.post('/store', transactionController.store);
router.get('/:id/edit', transactionController.edit);
router.put('/:id', transactionController.update);
router.delete('/:id', transactionController.delete);

module.exports = router;