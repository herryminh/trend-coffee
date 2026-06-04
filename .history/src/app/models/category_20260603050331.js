const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CategorySchema = new Schema(
    {
        name: { type: String, required: true },   // tên danh mục
        type: { type: String, enum: ['income', 'expense'], required: true }, 
        slug: { type: String, slug: 'name', unique: true }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Category', CategorySchema);