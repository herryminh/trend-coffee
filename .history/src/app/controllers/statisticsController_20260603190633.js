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

    const { fromDate, toDate } = req.query;

    let query = {};

    // FILTER DATE
    if (fromDate && toDate) {
        query.createdAt = {
            $gte: new Date(fromDate),
            $lte: new Date(toDate)
        };
    }

    Transaction.find(query)
        .populate('category')
        .then(transactions => {

            const data = transactions.map(t => ({
                ...t.toObject(),
                date: t.createdAt.toLocaleDateString('vi-VN')
            }));

            let income = 0;
            let expense = 0;

            data.forEach(t => {
                const amount = Number(t.amount) || 0;

                if (t.type === 'income') income += amount;
                else expense += amount;
            });

            const profit = income - expense;

            res.render('dashboard', {
                transactions: data,
                income,
                expense,
                profit,
                isProfitPositive: profit >= 0,
                fromDate,
                toDate
            });
        })
        .catch(next);
}
}

module.exports = new StatisticsController();