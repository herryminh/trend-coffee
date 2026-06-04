const Transaction = require('../models/transaction');
const Category = require('../models/category');
const { multipleMongooseToObject } = require('../util/mongoose');

class SiteController {
    index(req, res, next) {
        Promise.all([
            Transaction.find({}).populate('category'),
            Category.find({})
        ])
        .then(([transactions, categories]) => {
            res.render('home', {
                transactions: multipleMongooseToObject(transactions),
                categories: multipleMongooseToObject(categories)
            });
        })
        .catch(next);
    }


    store(req, res, next) {
        const formData = req.body;

        const transaction = new Transaction({
            type: formData.type,
            date: formData.date,
            amount: formData.amount.replace(/\D/g, ''), // bỏ "đ"
            category: formData.category,
            note: formData.note
        });

        transaction.save()
            .then(() => res.redirect('/'))
            .catch(next);
    }
}

module.exports = new SiteController();