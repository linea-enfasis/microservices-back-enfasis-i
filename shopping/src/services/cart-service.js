const CartRepository = require('../database/repository/cart-repository');
const { FormateData } = require('../utils');
const { APIError, NotFoundError } = require('../utils/app-errors');

class CartService {

    constructor() {
        this.repository = new CartRepository();
    }

    async GetCart(customerId) {
        try {
            const cart = await this.repository.FindCartByCustomerId(customerId);
            if (!cart) {
                return FormateData({ customerId, items: [] });
            }
            return FormateData(cart);
        } catch (error) {
            throw new APIError('Data Not found', error);
        }
    }

    async AddItem(customerId, item) {
        if (!item.productId || !item.name || !item.price) {
            throw new NotFoundError('Faltan datos del producto');
        }
        const cart = await this.repository.AddItemToCart(customerId, {
            productId: item.productId,
            name: item.name,
            price: item.price,
            unit: item.unit || 1
        });
        return FormateData(cart);
    }

    async RemoveItem(customerId, productId) {
        const cart = await this.repository.RemoveItemFromCart(customerId, productId);
        if (!cart) {
            throw new NotFoundError('Carrito no encontrado');
        }
        return FormateData(cart);
    }
}

module.exports = CartService;
