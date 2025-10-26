const AdminJS = require('adminjs');
const AdminJSExpress = require('@adminjs/express');
const AdminJSSequelize = require('@adminjs/sequelize');
const db = require('../models');
const path = require('path');

// ✅ FIX: Ensure correct path resolution for API routes
const customAdminRouter = require(path.join(__dirname, 'api.router'));

AdminJS.registerAdapter(AdminJSSequelize);

// --- ROLE HELPERS ---
const isAdmin = (context) =>
  context.currentAdmin && context.currentAdmin.role === 'admin';

const isLoggedIn = (context) => !!context.currentAdmin;

// --- MAIN ADMIN CONFIG ---
const adminJsOptions = {
  databases: [db.sequelize],
  rootPath: '/admin',

  // ✅ Custom pages (like Settings)
  pages: {
    settings: {
      label: 'Site Settings',
      component: AdminJS.bundle('./components/Settings.jsx'),
      isAccessible: isAdmin,
      navigation: {
        name: 'System',
        icon: 'Settings',
      },
    },
  },

  // ✅ Resources setup
  resources: [
    {
      resource: db.User,
      options: {
        navigation: { name: 'User Management', icon: 'User' },
        actions: {
          list: { isAccessible: isAdmin },
          edit: { isAccessible: isAdmin },
          delete: { isAccessible: isAdmin },
          new: { isAccessible: isAdmin },
          show: { isAccessible: isAdmin },
        },
        properties: {
          password: {
            isVisible: { list: false, filter: false, show: false, edit: true },
          },
        },
        isAccessible: isAdmin,
        isVisible: isAdmin,
      },
    },
    {
      resource: db.Setting,
      options: {
        navigation: { name: 'System', icon: 'Settings' },
        isAccessible: isAdmin,
        isVisible: isAdmin,
      },
    },
    {
      resource: db.Product,
      options: {
        navigation: { name: 'Store', icon: 'ShoppingBag' },
        isAccessible: isLoggedIn,
        isVisible: isLoggedIn,
      },
    },
    {
      resource: db.Category,
      options: {
        navigation: { name: 'Store', icon: 'Category' },
        isAccessible: isLoggedIn,
        isVisible: isLoggedIn,
      },
    },
    {
      resource: db.Order,
      options: {
        navigation: { name: 'Orders', icon: 'ShoppingCart' },
        isAccessible: isLoggedIn,
        isVisible: isLoggedIn,
      },
    },
    {
      resource: db.OrderItem,
      options: {
        navigation: { name: 'Orders', icon: 'Package' },
        isAccessible: isLoggedIn,
        isVisible: isLoggedIn,
      },
    },
  ],

  dashboard: {
    component: AdminJS.bundle('./components/Dashboard.jsx'),
  },

  // 🎨 Branding
  branding: {
    companyName: 'E-COMMERCE ADMIN PANEL',
    logo: false,
    theme: {
      colors: { primary100: '#1A4A7A' },
    },
    softwareBrothers: false,
    footer: `&copy; ${new Date().getFullYear()} Your Company Name`,
  },
};

// --- CREATE ADMIN INSTANCE ---
const admin = new AdminJS(adminJsOptions);

// --- AUTHENTICATED ROUTER (Updated for redirect) ---
const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
  admin,
  {
    authenticate: async (email, password) => {
      const user = await db.User.findOne({ where: { email } });
      if (user && user.comparePassword && (await user.comparePassword(password))) {
        return {
          id: user.id,
          email: user.email,
          role: user.role,
        };
      }
      return null;
    },
    cookieName: 'adminjs',
    cookiePassword: process.env.COOKIE_SECRET || 'supersecret-long-password-change-me',
  },
  null,
  {
    resave: false,
    saveUninitialized: false,
    secret: process.env.COOKIE_SECRET || 'supersecret-long-password-change-me',
  },
  [customAdminRouter]
);

// ✅ Redirect users to /store if they’re not admin
adminRouter.use((req, res, next) => {
  if (req.admin && req.admin.role !== 'admin') {
    return res.redirect('/store');
  }
  next();
});

module.exports = { admin, adminRouter };
