const Transaction = require('../models/transaction');
const { multipleMongooseToObject } = require('../util/mongoose');
class TransactionController {

    store(req, res, next) {
        const formData = req.body;

        formData.amount = Number(
            formData.amount.replace(/\./g, '').replace(' đ', '')
        );

        if (formData.date) {
            formData.date = new Date(formData.date);
        }

        Transaction.create(formData)
            .then(() => res.redirect('/'))
            .catch(next);
    }

    edit(req, res, next) {
        Transaction.findById(req.params.id)
            .then(tx => res.render('transactions/edit', {
                transaction: tx.toObject()
            }))
            .catch(next);
    }

    update(req, res, next) {
        const data = req.body;

        data.amount = Number(
            data.amount.replace(/\./g, '').replace(' đ', '')
        );

        if (data.date) {
            data.date = new Date(data.date);
        }

        Transaction.updateOne({ _id: req.params.id }, data)
            .then(() => res.redirect('/'))
            .catch(next);
    }

    delete(req, res, next) {
        Transaction.deleteOne({ _id: req.params.id })
            .then(() => res.redirect('/'))
            .catch(next);
    }
}

module.exports = new TransactionController();