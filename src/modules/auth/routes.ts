import { Router } from 'express';
import { register, login } from './controller';
import { validateRequest } from '../../middlewares/validate';
import { registerSchema, loginSchema } from './schema';

const router = Router();

router.post('/register', validateRequest(registerSchema), register);
router.post('/login', validateRequest(loginSchema), login);

export default router;
