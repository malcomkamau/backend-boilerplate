"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const express_rate_limit_1 = require("express-rate-limit");
const formatter_1 = require("./utils/formatter");
const errorHandler_1 = require("./middlewares/errorHandler");
const v1_1 = __importDefault(require("./api/v1"));
const app = (0, express_1.default)();
// Security Middlewares
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Rate Limiting
const limiter = (0, express_rate_limit_1.rateLimit)({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window`
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(limiter);
// Response Formatter
app.use(formatter_1.responseFormatter);
// API Versioning
app.use('/api/v1', v1_1.default);
// Error Handling
app.use(errorHandler_1.errorHandler);
exports.default = app;
