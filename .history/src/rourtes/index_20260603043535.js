
const siteRouters = require('./site');

// const { ensureAuthenticated } = require('../middleware/authMiddleware');
function route(app) {
    app.use('/' , siteRouters);

}
module.exports = route;