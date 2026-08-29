const { APIError, STATUS_CODES } = require('./app-errors');

module.exports = (err, req, res, next) => {
    const statusCode = err.statusCode || (STATUS_CODES && STATUS_CODES.INTERNAL_ERROR) || 500;
    const message = err.message || 'Internal server error';

    console.error(`\x1b[31m[ERROR ${statusCode}]:\x1b[0m`, err);

    return res.status(statusCode).json({
        error: true,
        statusCode,
        message
    });
};

