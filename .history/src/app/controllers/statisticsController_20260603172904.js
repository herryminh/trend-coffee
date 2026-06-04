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
     // 📊 DASHBOARD DOANH THU
    dashboard(req, res, next) {
        const filter = req.query.filter; 
        const now = new Date();

        let startDate = null;

        // 🔥 FILTER LOGIC
        switch (filter) {

            case 'week':
                startDate = new Date(now);
                startDate.setDate(now.getDate() - 7);
                break;

            case 'month':
                startDate = new Date(now.getFullYear(), now.getMonth(), 1);
                break;

            case 'year':
                startDate = new Date(now.getFullYear(), 0, 1);
                break;

            case 'last_year':
                startDate = new Date(now.getFullYear() - 1, 0, 1);
                break;

            default:
                startDate = null;
        }

        let query = {};
        if (startDate) {
            query.date = { $gte: startDate };
        }

        Transaction.find(query)
            .populate('category')
            .then(transactions => {

                const data = multipleMongooseToObject(transactions);

                // 💰 TÍNH TOÁN
                let income = 0;
                let expense = 0;

                data.forEach(t => {
                    if (t.type === 'income') {
                        income += t.amount;
                    } else {
                        expense += t.amount;
                    }
                });

                const profit = income - expense;

                res.render('dashboard', {
                    transactions: data,
                    income,
                    expense,
                    profit,
                    filter
                });

            })
            .catch(next);
    }
}

module.exports = new StatisticsController();