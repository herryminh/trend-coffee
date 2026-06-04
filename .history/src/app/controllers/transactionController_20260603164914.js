const Transaction = require('../models/transaction');
const Category = require('../models/category');
const { multipleMongooseToObject } = require('../util/mongoose');

class TransactionController {

    // EDIT FORM ⭐ FIX
   edit(req, res, next) {
    console.log("🔥 EDIT CONTROLLER IS RUNNING");

    res.send("OK EDIT ROUTE HIT");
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