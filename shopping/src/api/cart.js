const express = require('express');
const CartService = require('../services/cart-service');
const isAuthenticated = require('../middlewares/isAuthenticated');

module.exports = (app) => {
    const service = new CartService();
    const router = express.Router();

    router.use(isAuthenticated);

    router.get('/', async (req, res, next) => {
        try {
            const { data } = await service.GetCart(req.user.id);
            return res.status(200).json(data);
        } catch (error) {
            next(error);
        }
    });

    router.post('/', async (req, res, next) => {
        try {
            const { data } = await service.AddItem(req.user.id, req.body);
            return res.status(201).json(data);
        } catch (error) {
            next(error);
        }
    });

    router.delete('/:productId', async (req, res, next) => {
        try {
            const { data } = await service.RemoveItem(req.user.id, req.params.productId);
            return res.status(200).json(data);
        } catch (error) {
            next(error);
        }
    });

    app.use('/shopping/cart', router);
};
