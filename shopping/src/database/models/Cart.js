const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const CartSchema = new Schema({
    customerId: { type: String, required: true },
    items: [
        {
            productId: { type: String, required: true },
            name: { type: String, required: true },
            price: { type: Number, required: true },
            unit: { type: Number, required: true, default: 1 }
        }
    ]
}, {
    timestamps: true
});

module.exports = mongoose.model('cart', CartSchema);
