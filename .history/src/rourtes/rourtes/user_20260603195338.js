const express = require('express');
const router = express.Router();

// Gọi UserController vào để xử lý dữ liệu
const userController = require('../../app/controllers/userControler');

// Tuyến đường xử lý Đăng nhập (Giao diện và Logic gửi dữ liệu)
router.get('/login', userController.login);
router.post('/login', userController.handleLogin);

// Tuyến đường xử lý Đăng xuất
router.get('/logout', userController.logout);

module.exports = router;