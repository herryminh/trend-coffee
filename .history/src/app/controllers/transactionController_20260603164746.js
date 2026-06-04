const Transaction = require('../models/transaction');
const Category = require('../models/category');
const { multipleMongooseToObject } = require('../util/mongoose');

class TransactionController {

    // EDIT FORM ⭐ FIX
   edit(req, res, next) {
    Promise.all([
        Transaction.findById(req.params.id).populate('category'),
        Category.find({})
    ])
    .then(([transaction, categories]) => {

        console.log("===== RAW TRANSACTION =====");
        console.log(transaction);

        console.log("===== CATEGORY FIELD =====");
        console.log(transaction.category);

        transaction = transaction.toObject();

        transaction.dateInput = transaction.date
            ? transaction.date.toISOString().split('T')[0]
            : '';

        if (transaction.category) {
            console.log("TYPE CATEGORY:", typeof transaction.category);
            console.log("VALUE CATEGORY:", transaction.category);

            transaction.category =
                typeof transaction.category === 'object'
                    ? transaction.category._id.toString()
                    : transaction.category.toString();
        } else {
            transaction.category = '';
        }

        console.log("===== FINAL CATEGORY =====");
        console.log(transaction.category);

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