import { Router } from 'express';
import authRoutes from '../../modules/auth/routes';
import userRoutes from '../../modules/user/routes';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Mount module routes
router.use('/auth', authRoutes);
router.use('/users', userRoutes);

export default router;
