import { Router } from 'express';
import { listUsers, storeUser, removeUser } from '../controllers/userController';
import { checkPermission, requireLogin } from '../middleware/rbacMiddleware';

const router = Router();

router.get('/', requireLogin, checkPermission('user:view'), listUsers);
router.post('/', requireLogin, checkPermission('user:create'), storeUser);
router.post('/delete/:id', requireLogin, checkPermission('user:delete'), removeUser);

export default router;