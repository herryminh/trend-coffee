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
}

module.exports = new StatisticsController();