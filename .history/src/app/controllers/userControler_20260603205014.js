const User = require('../models/user');

class UserController {

    // =========================
    // GET /login
    // =========================
    login(req, res) {
        res.render('login', { layout: false });
    }

    // =========================
    // POST /login
    // =========================
    async handleLogin(req, res, next) {
        const { userName, password } = req.body;

        try {
            const user = await User.findOne({ userName });

            if (!user || user.password !== password) {
                return res.render('login', {
                    layout: false,
                    error: 'Sai tài khoản hoặc mật khẩu',
                    userName
                });
            }

            req.session.userId = user._id;
            req.session.userName = user.userName;

            return res.redirect('/');

        } catch (err) {
            next(err);
        }
    }

    // =========================
    // GET /register
    // =========================
     // GET /register
    register(req, res) {
        res.render('register', { layout: false });
    }

    // POST /register
    async handleRegister(req, res, next) {
        const { name, userName, password, phoneNumber, email } = req.body;

        try {
            // check trùng username hoặc email
            const exists = await User.findOne({
                $or: [{ userName }, { email }]
            });

            if (exists) {
                return res.render('register', {
                    layout: false,
                    error: 'Username hoặc Email đã tồn tại',
                    name,
                    userName,
                    phoneNumber,
                    email
                });
            }

            // tạo user mới
            await User.create({
                name,
                userName,
                password,
                phoneNumber,
                email
            });

            return res.redirect('/users/login');

        } catch (err) {
            next(err);
        }
    }
    // =========================
    // GET /logout
    // =========================
    logout(req, res, next) {
        req.session.destroy(err => {
            if (err) return next(err);

            res.clearCookie('connect.sid');
            return res.redirect('/users/login');
        });
    }
}

module.exports = new UserController();