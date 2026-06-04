const Transaction = require('../models/transaction');
const Category = require('../models/category');
const { multipleMongooseToObject } = require('../util/mongoose');

class SiteController {
    index(req, res, next) {
        Promise.all([
            Transaction.find({}),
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
}

module.exports = new SiteController();