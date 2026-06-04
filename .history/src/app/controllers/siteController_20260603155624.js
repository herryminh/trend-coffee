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

    // convert tiền
    formData.amount = Number(formData.amount.replace(/\./g, '').replace(' đ', ''));

    // giữ đúng ngày user nhập
    if (formData.date) {
        formData.date = new Date(formData.date);
    }

    Transaction.create(formData)
        .then(() => res.redirect('/'))
        .catch(next);
}
}

module.exports = new SiteController();