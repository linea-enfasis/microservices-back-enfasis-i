const express = require('express');
const proxy = require('express-http-proxy');
const { CUSTOMERS_BASE_URL, PRODUCTS_BASE_URL, SHOPPING_BASE_URL } = require('./config');

module.exports = (app) => {
    app.use('/customer', proxy(CUSTOMERS_BASE_URL));
    
    app.use('/products', proxy(PRODUCTS_BASE_URL, {
        proxyReqPathResolver: (req) => {
            return req.originalUrl;
        }
    }));

    app.use('/shopping', proxy(SHOPPING_BASE_URL));
};