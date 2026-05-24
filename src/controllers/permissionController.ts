import { Response } from 'express';
import { getAllPermissions, getRolePermissions, assignPermissionToRole } from '../models/permissionModel';
import { getAllRoles } from '../models/roleModel';
import { AuthRequest } from '../middleware/rbacMiddleware';

export const listPermissions = async (req: AuthRequest, res: Response) => {
  const permissions = await getAllPermissions();
  const roles = await getAllRoles();
  res.render('permissions/list', {
    title: 'Permission Management',
    permissions,
    roles,
    user: req.user
  });
};

export const assignPermission = async (req: AuthRequest, res: Response) => {
  const { role_id, permission_id } = req.body;
  await assignPermissionToRole(parseInt(role_id), parseInt(permission_id));
  res.redirect('/permissions');
};