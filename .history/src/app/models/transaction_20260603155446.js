const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TransactionSchema = new Schema({
    amount: Number,
    type: String,
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category'
    },
    note: String,
    date: Date,
   
}, {
    timestamps: true,
     createdAt: auto
});

module.exports = mongoose.model('Transaction', TransactionSchema);