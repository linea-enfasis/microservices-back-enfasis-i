const express = require('express');
const cors = require('cors');
const proxy = require('express-http-proxy');
const { PRODUCTS_BASE_URL, CUSTOMERS_BASE_URL, SHOPPING_BASE_URL } = require('./config');

module.exports = async (app) => {
    app.use(express.json());
    app.use(cors());

    app.get('/', (req, res) => {
        res.json({ message: 'API Gateway is running!' });
    });

    app.use(['/customer', '/customers'], proxy(CUSTOMERS_BASE_URL));
    
    app.use('/products', proxy(PRODUCTS_BASE_URL, {
        proxyReqPathResolver: (req) => {
            return req.originalUrl;
        }
    }));

    app.use('/api/products', proxy(PRODUCTS_BASE_URL, {
        proxyReqPathResolver: (req) => {
            return req.originalUrl.replace(/^\/api/, '');
        }
    }));

    app.use('/shopping', proxy(SHOPPING_BASE_URL));
};