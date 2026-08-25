class APIError extends Error {
    constructor(name, statusCode, description, isOperational) {
        super(description);
        this.name = name || 'InternalServerError';
        this.statusCode = statusCode || 500;
        this.isOperational = isOperational !== undefined ? isOperational : true;
        Error.captureStackTrace(this, this.constructor);
    }
}

class NotFoundError extends APIError {
    constructor(description = 'Not Found') {
        super('NotFoundError', 404, description, true);
    }
}

class ValidationError extends APIError {
    constructor(description = 'Validation Error') {
        super('ValidationError', 400, description, true);
    }
}

class AuthorizeError extends APIError {
    constructor(description = 'Not Authorized') {
        super('AuthorizeError', 401, description, true);
    }
}

module.exports = { APIError, NotFoundError, ValidationError, AuthorizeError };
