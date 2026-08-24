const express = require('express');
const cors = require('cors');
const proxy = require('./index');

module.exports = async (app) => {
    app.use(express.json());
    app.use(cors());

    // Rutas proxy hacia los microservicios
    proxy(app);
}