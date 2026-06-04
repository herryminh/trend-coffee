
const siteRouters = require('./site');
const statisticsRouter = require('./statistics');

// const { ensureAuthenticated } = require('../middleware/authMiddleware');
function route(app) {
    app.use('/statistics', statisticsRouter);
    app.use('/' , siteRouters);

}
module.exports = route;