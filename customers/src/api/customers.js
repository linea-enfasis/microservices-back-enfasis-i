const express = require('express');
const CustomersService = require('../services/customers-service');
const isAuthenticated = require('../middlewares/isAuthenticated');

const router = express.Router()
const service = new CustomersService();


router.get('/', isAuthenticated, async (req, res, next) => {
    try {
        const { data } = await service.GetCustomers();
        return res.json(data);
    } catch (err) {
        next(err);
    }
});

router.get('/:id', isAuthenticated, async (req, res, next) => {
    try {
        const { data } = await service.GetCustomerById(req.params.id);
        return res.json(data);
    } catch (err) {
        next(err);
    }
});

router.post('/signup', async (req, res, next) => {
    try {
        const { data } = await service.Signup(req.body);
        return res.status(201).json(data);
    } catch (err) {
        next(err);
    }
});

router.post('/login', async (req, res, next) => {
    try {
        const { data } = await service.Login(req.body);
        return res.json(data);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
