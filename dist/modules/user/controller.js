"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserById = exports.getUsers = void 0;
const config_1 = require("../../config");
const queryParser_1 = require("../../utils/queryParser");
const getUsers = async (req, res, next) => {
    try {
        const { skip, take, orderBy, where } = (0, queryParser_1.parseQuery)(req);
        const [users, totalCount] = await Promise.all([
            config_1.prisma.user.findMany({
                skip,
                take,
                orderBy,
                where,
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    isActive: true,
                    createdAt: true,
                },
            }),
            config_1.prisma.user.count({ where }),
        ]);
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 10;
        res.status(200).json({
            data: users,
            meta: (0, queryParser_1.createPaginationMeta)(totalCount, page, limit),
        });
    }
    catch (error) {
        next(error);
    }
};
exports.getUsers = getUsers;
const getUserById = async (req, res, next) => {
    try {
        const id = req.params.id;
        const user = await config_1.prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                role: true,
                isActive: true,
                createdAt: true,
            },
        });
        if (!user) {
            res.status(404).json({
                status: 'error',
                code: 'USER_NOT_FOUND',
                message: 'User not found',
            });
            return;
        }
        res.status(200).json({ data: user });
    }
    catch (error) {
        next(error);
    }
};
exports.getUserById = getUserById;
