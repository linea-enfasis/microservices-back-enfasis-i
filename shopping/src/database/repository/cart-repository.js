const CartModel = require('../models/Cart');

class CartRepository {

    async FindCartByCustomerId(customerId) {
        return await CartModel.findOne({ customerId });
    }

    async AddItemToCart(customerId, item) {
        let cart = await CartModel.findOne({ customerId });

        if (!cart) {
            cart = await CartModel.create({ customerId, items: [item] });
            return cart;
        }

        const existingItem = cart.items.find(i => i.productId === item.productId);

        if (existingItem) {
            existingItem.unit += item.unit;
        } else {
            cart.items.push(item);
        }

        return await cart.save();
    }

    async RemoveItemFromCart(customerId, productId) {
        const cart = await CartModel.findOne({ customerId });
        if (!cart) return null;

        cart.items = cart.items.filter(i => i.productId !== productId);
        return await cart.save();
    }
}

module.exports = CartRepository;
