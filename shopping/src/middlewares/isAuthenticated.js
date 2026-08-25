const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config');
const { AuthorizeError } = require('../utils/app-errors');

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AuthorizeError('Token no proporcionado'));
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.user = { id: payload.id, email: payload.email };
        next();
    } catch (error) {
        return next(new AuthorizeError('Token inválido o expirado'));
    }
};
