const User = require('../models/user'); // Đường dẫn đến file Schema User của bạn

class UserController {
    
    // [GET] /login - Hiển thị form đăng nhập
    login(req, res, next) {
        // Sử dụng layout: false để ẩn thanh Header/Footer chung khi người dùng chưa đăng nhập
        res.render('login', { layout: false });
    }

    // [POST] /login - Xử lý logic khi bấm nút Đăng nhập
    async handleLogin(req, res, next) {
        const { userName, password } = req.body;

        try {
            // Tìm tài khoản dựa trên userName
            const user = await User.findOne({ userName: userName });

            // Nếu không tìm thấy user hoặc password không khớp (so sánh chuỗi thô)
            if (!user || user.password !== password) {
                return res.render('login', { 
                    layout: false, 
                    error: 'Tài khoản hoặc mật khẩu không chính xác!',
                    userName // Giữ lại username người dùng vừa nhập cho đỡ công gõ lại
                });
            }

            // ĐĂNG NHẬP THÀNH CÔNG: Lưu thông tin định danh vào Session
            req.session.userId = user._id;
            req.session.userName = user.name;

            // Điều hướng thẳng về trang chủ sau khi vượt qua trạm gác
            return res.redirect('/');

        } catch (err) {
            // Chuyển sang middleware xử lý lỗi tập trung của Express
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