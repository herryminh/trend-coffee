const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const Transaction = new Schema({
    amount: Number,
    type: String,
    category: String,
    note: String,
    date: Date
}, {
    timestamps: true
});

module.exports = mongoose.model('Transaction', Transaction);