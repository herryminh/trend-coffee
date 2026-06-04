const Transaction = require('../models/transaction');
const Category = require('../models/category');

class SiteController {

    index(req, res, next) {
        Transaction.find({})
            .then(transactions => {
                res.render('home', {
                    transactions: multipleMongooseToObject(transactions)
                });
            })
            .catch(next);
    }

    search(req, res, next) {
        res.render('search');
    }
}

module.exports = new SiteController();