const User = require('../models/user'); // Đường dẫn đến file Schema User của bạn

class UserController {
    
   // [GET] /users/login - Hiển thị giao diện đăng nhập
    login(req, res, next) {
        res.render('login', { layout: false });
    }

    // [POST] /users/login - Xử lý logic đăng nhập ⭐ CÓ KIỂM TRA BẮT BỆNH
    async handleLogin(req, res, next) {
        const { userName, password } = req.body;

        try {
            // 🔍 IN RA TERMINAL ĐỂ KIỂM TRA DỮ LIỆU ĐẦU VÀO
            console.log('====== KIỂM TRA ĐĂNG NHẬP ======');
            console.log('Form gửi lên -> userName:', `"${userName}"`, '| password:', `"${password}"`);

            // Tìm tài khoản dựa trên userName trong Database
            const user = await User.findOne({ userName: userName });

            console.log('Database tìm thấy ->', user);

            // Nếu không tìm thấy user hoặc password không khớp
            if (!user || user.password !== password) {
                console.log('❌ KẾT QUẢ: Đăng nhập thất bại (Sai user hoặc pass)!');
                return res.render('login', { 
                    layout: false, 
                    error: 'Tài khoản hoặc mật khẩu không chính xác!',
                    userName 
                });
            }

            // ĐĂNG NHẬP THÀNH CÔNG: Lưu session
            console.log('✅ KẾT QUẢ: Đăng nhập thành công!');
            req.session.userId = user._id;
            req.session.userName = user.name;

            return res.redirect('/');

        } catch (err) {
            next(err);
        }
    }
    // [GET] /logout - Xử lý đăng xuất
    logout(req, res, next) {
        // Hủy bỏ toàn bộ session hiện tại của người dùng
        req.session.destroy((err) => {
            if (err) {
                return next(err);
            }
            // Xóa cookie phía client và đá về trang login
            res.clearCookie('connect.sid'); 
            return res.redirect('/login');
        });
    }
}

module.exports = new UserController();