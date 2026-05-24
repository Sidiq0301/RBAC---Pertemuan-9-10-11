import { Router } from 'express';
import { listPermissions, assignPermission } from '../controllers/permissionController';
import { checkPermission, requireLogin } from '../middleware/rbacMiddleware';

const router = Router();

router.get('/', requireLogin, checkPermission('permission:view'), listPermissions);
router.post('/assign', requireLogin, assignPermission);

export default router;