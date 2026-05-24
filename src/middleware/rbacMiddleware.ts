import { Request, Response, NextFunction } from 'express';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

export interface AuthRequest extends Request {
  user?: {
    id: number;
    username: string;
    role_id: number;
    role_name: string;
  };
}

export const setUser = (req: AuthRequest, res: Response, next: NextFunction) => {
  const user = (req.session as any)?.user;
  if (user) {
    req.user = user;
  }
  next();
};

export const requireLogin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user) {
    return res.redirect('/login');
  }
  next();
};

export const checkPermission = (requiredPermission: string) => {
  return async (req: AuthRequest, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    if (!userId) return res.redirect('/login');

    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT p.name FROM users u
       JOIN roles r ON u.role_id = r.id
       JOIN role_permissions rp ON r.id = rp.role_id
       JOIN permissions p ON rp.permission_id = p.id
       WHERE u.id = ?`,
      [userId]
    );

    const permissions = rows.map(row => row.name);
    if (permissions.includes(requiredPermission)) {
      next();
    } else {
      res.status(403).render('403');
    }
  };
};