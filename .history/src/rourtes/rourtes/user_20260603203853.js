const express = require('express');
const router = express.Router();

const userController = require('../app/controllers/userController');

// LOGIN
router.get('/login', userController.login);
router.post('/login', userController.handleLogin);

// REGISTER
router.get('/register', userController.register);
router.post('/register', userController.handleRegister);

// LOGOUT
router.get('/logout', userController.logout);

module.exports = router;