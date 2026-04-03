import {Router} from 'express';
import { register, login } from '../controllers/auth.controller.js';

import { validate } from '../middleware/validate.middleware.js';
import { registerValidation, loginValidation } from '../validations/auth.validations.js';

const router = Router();

router.post('/register', validate(registerValidation), register);
router.post('/login', validate(loginValidation), login);

export default router;

