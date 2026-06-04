const Transaction = new Schema({
    amount: Number,
    type: String,
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category'
    },
    note: String,
    date: Date
}, {
    timestamps: true
});