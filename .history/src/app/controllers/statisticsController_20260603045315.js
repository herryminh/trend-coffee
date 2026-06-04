const Transaction = require('../models/transaction');
const { multipleMongooseToObject } = require('../util/mongoose');

class StatisticsController {
    index(req, res, next) {
        Transaction.find({})
            .then(transactions => {
                res.render('/statistics', {
                    transactions: multipleMongooseToObject(transactions)
                });
            })
            .catch(next);
    }
}

module.exports = new StatisticsController();