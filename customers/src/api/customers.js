const express = require('express');
const CustomersService = require('../services/customers-service');

const router = express.Router()
const service = new CustomersService();


router.get('/', async (req, res, next) => {
    try {
        const { data } = await service.GetCustomers();
        return res.json(data);
    } catch (err) {
        next(err);
    }
});

router.get('/:id', async (req, res, next) => {
    try {
        const { data } = await service.GetCustomerById(req.params.id);
        return res.json(data);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
