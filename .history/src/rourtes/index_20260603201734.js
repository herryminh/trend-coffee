
const siteRouters = require('./site');
const statisticsRouter = require('./statistics');
const categoryRouter = require('./category');
const transactionRouter = require('./transaction');
const userRouter = require('./rourtes/user');
function route(app) {
    app.use('/statistics', statisticsRouter);
    app.use('/categories', categoryRouter);
    app.use('/transactions', transactionRouter);
    app.use('/users', userRouter);
    app.use('/' , siteRouters);

}
module.exports = route;