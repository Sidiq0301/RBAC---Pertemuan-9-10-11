import { Router } from 'express';
import { listRoles, storeRole, removeRole } from '../controllers/roleController';
import { checkPermission, requireLogin } from '../middleware/rbacMiddleware';

const router = Router();

router.get('/', requireLogin, checkPermission('role:view'), listRoles);
router.post('/', requireLogin, storeRole);
router.post('/delete/:id', requireLogin, removeRole);

export default router;