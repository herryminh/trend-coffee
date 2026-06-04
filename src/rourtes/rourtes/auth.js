const express = require('express');
const router = express.Router();
const User = require('../app/models/User_account'); // Kiểm tra lại đường dẫn model của bạn nhé
const { isGuest } = require('../app/middlewares/auth');

// [GET] /login - Hiển thị trang đăng nhập
router.get('/login', isGuest, (req, res) => {
    res.render('login', { layout: false }); // layout: false để ẩn thanh Header khi chưa đăng nhập
});

// [POST] /login - Xử lý đăng nhập
router.post('/login', isGuest, async (req, res) => {
    const { userName, password } = req.body;

    try {
        const user = await User.findOne({ userName: userName });

        if (!user || user.password !== password) { 
            // 💡 Lưu ý: Ở đây đang so sánh chuỗi thô, nếu bạn có mã hóa bcrypt thì sửa lại đoạn này nhé
            return res.render('login', { layout: false, error: 'Tài khoản hoặc mật khẩu không chính xác!' });
        }

        // Lưu thông tin vào session khi đăng nhập thành công
        req.session.userId = user._id;
        req.session.userName = user.name;

        return res.redirect('/');
    } catch (err) {
        return res.render('login', { layout: false, error: 'Có lỗi xảy ra, vui lòng thử lại!' });
    }
});

// [GET] /logout - Đăng xuất
router.get('/logout', (req, res) => {
    req.session.destroy(() => {
        res.redirect('/login');
    });
});

module.exports = router;