import { Request, Response } from 'express';
import { getUserByUsername } from '../models/userModel';
import pool from '../config/database';
import { RowDataPacket } from 'mysql2';

export const showLogin = (req: Request, res: Response) => {
  res.render('login', { error: null });
};

export const doLogin = async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = await getUserByUsername(username);

  if (!user || user.password !== password) {
    return res.render('login', { error: 'Username atau password salah!' });
  }

  const [roles] = await pool.query<RowDataPacket[]>(
    'SELECT name FROM roles WHERE id = ?', [user.role_id]
  );

  (req.session as any).user = {
    id: user.id,
    username: user.username,
    role_id: user.role_id,
    role_name: roles[0]?.name || ''
  };

  res.redirect('/users');
};

export const doLogout = (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};