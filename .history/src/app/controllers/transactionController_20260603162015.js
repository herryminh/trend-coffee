const Transaction = require('../models/transaction');
const Category = require('../models/category');
const { multipleMongooseToObject } = require('../util/mongoose');

class TransactionController {

    // EDIT FORM ⭐ FIX
    edit(req, res, next) {
        Promise.all([
            Transaction.findById(req.params.id),
            Category.find({})
        ])
        .then(([transaction, categories]) => {

            // FIX DATE cho input type="date"
            transaction = transaction.toObject();
            transaction.date = transaction.date
                ? transaction.date.toISOString().split('T')[0]
                : '';

            res.render('transactions/edit', {
                transaction,
                categories: multipleMongooseToObject(categories)
            });
        })
        .catch(next);
    }

    // UPDATE
    update(req, res, next) {
        const data = req.body;

        data.amount = Number(
            data.amount.replace(/\./g, '').replace(' đ', '')
        );

        if (data.date) {
            data.date = new Date(data.date);
        }

        Transaction.updateOne({ _id: req.params.id }, data)
            .then(() => res.redirect('/statistics'))
            .catch(next);
    }

    // DELETE
    delete(req, res, next) {
        Transaction.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/statistics'))
            .catch(next);
    }

    // STORE (giữ lại nếu bạn đang dùng)
    store(req, res, next) {
        const data = req.body;

        data.amount = Number(
            data.amount.replace(/\./g, '').replace(' đ', '')
        );

        if (data.date) {
            data.date = new Date(data.date);
        }

        Transaction.create(data)
            .then(() => res.redirect('/'))
            .catch(next);
    }
}

module.exports = new TransactionController();