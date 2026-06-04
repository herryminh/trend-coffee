const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/trend_coffee', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('connect success');
    } catch (error) {
        console.log('connect fail !!!:', error);
    }
}

module.exports = { connect };