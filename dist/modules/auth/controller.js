"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../../config");
const crypto_1 = require("../../utils/crypto");
const config_2 = require("../../config");
const register = async (req, res, next) => {
    try {
        const { email, password, firstName, lastName } = req.body;
        const existingUser = await config_1.prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            res.status(409).json({
                status: 'error',
                code: 'USER_ALREADY_EXISTS',
                message: 'A user with this email already exists',
            });
            return;
        }
        const hashedPassword = await (0, crypto_1.hashPassword)(password);
        const user = await config_1.prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                firstName,
                lastName,
            },
        });
        const token = jsonwebtoken_1.default.sign({ userId: user.id, role: user.role }, config_2.config.jwtSecret, {
            expiresIn: '1d',
        });
        res.status(201).json({
            message: 'User registered successfully',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                },
                token,
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.register = register;
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await config_1.prisma.user.findUnique({ where: { email } });
        if (!user || user.isActive === false) {
            res.status(401).json({
                status: 'error',
                code: 'INVALID_CREDENTIALS',
                message: 'Invalid email or password',
            });
            return;
        }
        const isValidPassword = await (0, crypto_1.comparePassword)(password, user.password);
        if (!isValidPassword) {
            res.status(401).json({
                status: 'error',
                code: 'INVALID_CREDENTIALS',
                message: 'Invalid email or password',
            });
            return;
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, role: user.role }, config_2.config.jwtSecret, {
            expiresIn: '1d',
        });
        res.status(200).json({
            message: 'Login successful',
            data: {
                user: {
                    id: user.id,
                    email: user.email,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    role: user.role,
                },
                token,
            },
        });
    }
    catch (error) {
        next(error);
    }
};
exports.login = login;
