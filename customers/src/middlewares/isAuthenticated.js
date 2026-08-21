const { verifyToken } = require('../auth/auth');
const { UnauthorizedError } = require('../utils/app-errors');

module.exports = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedError('Missing or invalid authorization header');
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);

        req.customer = decoded;
        next();
    } catch (err) {
        next(new UnauthorizedError('Invalid or expired token'));
    }
};
