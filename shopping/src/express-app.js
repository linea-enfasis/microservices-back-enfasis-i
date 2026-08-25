const express = require('express');
const cartApi = require('./api/cart');
const errorHandler = require('./utils/error-handler');

module.exports = async (app) => {
    app.use(express.json());

    cartApi(app);

    app.use(errorHandler);
};
