import { Router } from 'express';
import { getUsers, getUserById } from './controller';
import { requireAuth, requireRole } from '../../middlewares/auth';

const router = Router();

// Only authenticated users can access these routes
router.use(requireAuth);

// Example of role-based access control
router.get('/', requireRole(['ADMIN']), getUsers);
router.get('/:id', getUserById);

export default router;
