import express from 'express';
import 'dotenv/config';
import session from 'express-session';
import path from 'path';
import authRoutes from './routers/authRoutes';
import userRoutes from './routers/userRoutes';
import roleRoutes from './routers/roleRoutes';
import permissionRoutes from './routers/permissionRoutes';
import { setUser } from './middleware/rbacMiddleware';

const app = express();

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
  secret: 'rbac-secret-key',
  resave: false,
  saveUninitialized: false,
}));
app.use(setUser);

// Routes
app.get('/', (req, res) => res.redirect('/users'));
app.use('/', authRoutes);
app.use('/users', userRoutes);
app.use('/roles', roleRoutes);
app.use('/permissions', permissionRoutes);

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});