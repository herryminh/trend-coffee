const Transaction = require('../models/transaction');
const { multipleMongooseToObject } = require('../util/mongoose');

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
}

module.exports = new SiteController();