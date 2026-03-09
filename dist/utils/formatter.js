"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.responseFormatter = void 0;
const humps_1 = __importDefault(require("humps"));
/**
 * Middleware to convert response body keys to snake_case.
 */
const responseFormatter = (req, res, next) => {
    const originalJson = res.json;
    res.json = function (body) {
        if (body && typeof body === 'object') {
            body = humps_1.default.decamelizeKeys(body);
        }
        return originalJson.call(this, body);
    };
    next();
};
exports.responseFormatter = responseFormatter;
