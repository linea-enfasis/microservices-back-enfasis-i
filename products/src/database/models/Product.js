const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ProductSchema = new Schema({
    name: { type: String, required: true },
    desc: { type: String },
    description: { type: String },
    type: { type: String },
    category: { type: String },
    banner: { type: String },
    unit: { type: Number },
    price: { type: Number, required: true },
    available: { type: Boolean, default: true },
    suplier: { type: String },
    size: { type: String },
}, {
    timestamps: true
});

module.exports = mongoose.model('product', ProductSchema);
