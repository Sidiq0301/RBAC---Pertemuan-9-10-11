import { Response } from 'express';
import { getAllRoles, createRole, deleteRole } from '../models/roleModel';
import { AuthRequest } from '../middleware/rbacMiddleware';

export const listRoles = async (req: AuthRequest, res: Response) => {
  const roles = await getAllRoles();
  res.render('roles/list', {
    title: 'Role Management',
    roles,
    user: req.user
  });
};

export const storeRole = async (req: AuthRequest, res: Response) => {
  const { name } = req.body;
  await createRole(name);
  res.redirect('/roles');
};

export const removeRole = async (req: AuthRequest, res: Response) => {
  await deleteRole(parseInt(req.params.id));
  res.redirect('/roles');
};