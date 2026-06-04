const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('Connect success!');
    } catch (error) {
        console.log('Connect fail:', error);
    }
}

module.exports = { connect };