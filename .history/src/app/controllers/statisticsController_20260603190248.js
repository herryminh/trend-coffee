const Transaction = require('../models/transaction');
const { multipleMongooseToObject } = require('../util/mongoose');

class StatisticsController {
    index(req, res, next) {
        Transaction.find({})
            .populate('category') // ⭐ quan trọng
            .then(transactions => {
                const data = multipleMongooseToObject(transactions).map(t => ({
                    ...t,
                    date: new Date(t.date).toLocaleDateString('vi-VN')
                }));

                res.render('statistics', {
                    transactions: data
                });
            })
            .catch(next);
    }
    // 💰 THU NHẬP
    revenue(req, res, next) {
        Transaction.find({ type: 'income' })
            .populate('category')
            .then(transactions => {
                const data = multipleMongooseToObject(transactions).map(t => ({
                    ...t,
                    date: new Date(t.date).toLocaleDateString('vi-VN')
                }));

                res.render('revenue', {
                    transactions: data
                });
            })
            .catch(next);
    }

    // 💸 CHI TIÊU
    expenses(req, res, next) {
        Transaction.find({ type: 'expense' })
            .populate('category')
            .then(transactions => {
                const data = multipleMongooseToObject(transactions).map(t => ({
                    ...t,
                    date: new Date(t.date).toLocaleDateString('vi-VN')
                }));

                res.render('expenses', {
                    transactions: data
                });
            })
            .catch(next);
    }
    dashboard(req, res, next) {

    const { month, year, filter } = req.query;

    const now = new Date();
    let query = {};

    // =========================
    // 📅 TUẦN
    // =========================
    if (filter === 'week') {
        const start = new Date(now);
        start.setDate(now.getDate() - 7);

        query.createdAt = { $gte: start };
    }

    // =========================
    // 📅 THÁNG + NĂM
    // =========================
    else if (month && year) {
        const start = new Date(year, month - 1, 1);
        const end = new Date(year, month, 1);

        query.createdAt = {
            $gte: start,
            $lt: end
        };
    }

    // =========================
    // 📅 NĂM
    // =========================
    else if (filter === 'year') {
        const start = new Date(now.getFullYear(), 0, 1);

        query.createdAt = { $gte: start };
    }

    else if (filter === 'last_year') {
        const start = new Date(now.getFullYear() - 1, 0, 1);
        const end = new Date(now.getFullYear(), 0, 1);

        query.createdAt = {
            $gte: start,
            $lt: end
        };
    }

    Transaction.find(query)
        .populate('category')
        .then(transactions => {

            const data = multipleMongooseToObject(transactions);

            let income = 0;
            let expense = 0;

            data.forEach(t => {
                const amount = Number(t.amount) || 0;

                if (t.type === 'income') income += amount;
                else expense += amount;
            });

            res.render('dashboard', {
                transactions: data,
                income,
                expense,
                profit: income - expense,
                month,
                year,
                filter
            });
        })
        .catch(next);
}
}

module.exports = new StatisticsController();