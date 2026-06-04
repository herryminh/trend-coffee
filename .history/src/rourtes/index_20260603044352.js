
const siteRouters = require('./site');
const statisticsRouter = require('./statistics');

// const { ensureAuthenticated } = require('../middleware/authMiddleware');
function route(app) {
    app.use('/' , siteRouters);
    app.use('/statistics', statisticsRouter);

}
module.exports = route;