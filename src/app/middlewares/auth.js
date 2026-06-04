module.exports = {

    // ✅ BẮT BUỘC ĐĂNG NHẬP
    requireAuth: function (req, res, next) {
        if (req.session?.userId) {
            return next();
        }

        return res.redirect('/users/login');
    },

    // 🚫 KHÔNG CHO VÀO LOGIN / REGISTER NẾU ĐÃ LOGIN
    isGuest: function (req, res, next) {
        if (!req.session?.userId) {
            return next();
        }

        return res.redirect('/users/login');
    }
};