import { Router } from 'express';
import { showLogin, doLogin, doLogout } from '../controllers/authController';

const router = Router();

router.get('/login', showLogin);
router.post('/login', doLogin);
router.get('/logout', doLogout);

export default router;