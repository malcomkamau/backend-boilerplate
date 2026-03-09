"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const code = err.code || 'INTERNAL_SERVER_ERROR';
    const message = err.message || 'Something went wrong';
    const field = err.field;
    console.error(`[Error] ${code}: ${message}`, err.stack);
    res.status(statusCode).json({
        status: 'error',
        code,
        message,
        field,
    });
};
exports.errorHandler = errorHandler;
