module.exports = {
    // Middleware chặn các trang bắt buộc đăng nhập
    requireAuth: function (req, res, next) {
        if (req.session && req.session.userId) {
            return next(); // Đã đăng nhập, cho đi tiếp
        }
        // Chưa đăng nhập, chuyển hướng về trang login
        return res.redirect('/login');
    },

    // Middleware chặn không cho vào lại trang Login nếu đã đăng nhập rồi
    isGuest: function (req, res, next) {
        if (req.session && req.session.userId) {
            return res.redirect('/'); // Đã đăng nhập rồi thì về trang chủ
        }
        return next();
    }
};