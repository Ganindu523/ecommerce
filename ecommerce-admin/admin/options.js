// admin.options.js (or wherever your resourceOptions are defined)

// --- ROLE CHECK HELPERS ---
const isAdmin = ({ currentAdmin }) =>
  currentAdmin && currentAdmin.role === 'admin';

const isLoggedIn = ({ currentAdmin }) => !!currentAdmin;

// --- RESOURCE CONFIGURATIONS ---
const resourceOptions = {
  // --- USER RESOURCE (Admins Only) ---
  User: {
    navigation: { name: 'User Management', icon: 'User' },
    isAccessible: isAdmin,
    isVisible: isAdmin,
    properties: {
      password: {
        isVisible: { list: false, filter: false, show: false, edit: true },
      },
    },
    actions: {
      new: { isAccessible: isAdmin },
      edit: { isAccessible: isAdmin },
      delete: { isAccessible: isAdmin },
      bulkDelete: { isAccessible: isAdmin },
      show: { isAccessible: isAdmin },
      list: { isAccessible: isAdmin },
    },
  },

  // --- SETTINGS RESOURCE (Admins Only) ---
  Setting: {
    navigation: { name: 'System', icon: 'Settings' },
    isAccessible: isAdmin,
    isVisible: isAdmin,
  },

  // --- PRODUCT RESOURCE (Everyone Logged In) ---
  Product: {
    navigation: { name: 'Store', icon: 'ShoppingBag' },
    isAccessible: isLoggedIn,
    isVisible: isLoggedIn,
  },

  // --- CATEGORY RESOURCE (Everyone Logged In) ---
  Category: {
    navigation: { name: 'Store', icon: 'Category' },
    isAccessible: isLoggedIn,
    isVisible: isLoggedIn,
  },

  // --- ORDER RESOURCE (Everyone Logged In) ---
  Order: {
    navigation: { name: 'Orders', icon: 'ShoppingCart' },
    isAccessible: isLoggedIn,
    isVisible: isLoggedIn,
  },

  // --- ORDER ITEM RESOURCE (Everyone Logged In) ---
  OrderItem: {
    navigation: { name: 'Orders', icon: 'Package' },
    isAccessible: isLoggedIn,
    isVisible: isLoggedIn,
  },
};

module.exports = { resourceOptions };
