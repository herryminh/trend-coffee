
const siteRouters = require('./site');
const statisticsRouter = require('./statistics');
const categoryRouter = require('./category');
const transactionRouter = require('./transaction');
const userRouter = require('./user');
const { requireAuth } = require('../app/middlewares/auth');
function route(app) {
    app.use('/users', userRouter);

    app.use('/statistics',requireAuth , statisticsRouter);
    app.use('/categories',requireAuth , categoryRouter);
    app.use('/transactions',requireAuth , transactionRouter);
    app.use('/' ,requireAuth , siteRouters);

}
module.exports = route;