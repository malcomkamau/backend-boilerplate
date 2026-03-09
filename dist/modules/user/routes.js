"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controller_1 = require("./controller");
const auth_1 = require("../../middlewares/auth");
const router = (0, express_1.Router)();
// Only authenticated users can access these routes
router.use(auth_1.requireAuth);
// Example of role-based access control
router.get('/', (0, auth_1.requireRole)(['ADMIN']), controller_1.getUsers);
router.get('/:id', controller_1.getUserById);
exports.default = router;
