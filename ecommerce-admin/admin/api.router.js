// admin/api.router.js (NEW FILE)

const express = require('express');
const db = require('../models');
const router = express.Router();

/**
 * @route GET /dashboard (Accessible at /api/dashboard)
 * @desc Returns counts of main entities for the AdminJS dashboard
 */
router.get('/dashboard', async (req, res) => {
  try {
    // Check if models are available (good practice, especially for debugging)
    if (!db.User || !db.Product || !db.Order) {
        throw new Error("One or more Sequelize models (User, Product, Order) are not defined.");
    }
    
    // Fetch counts from the database models concurrently
    const [userCount, productCount, orderCount] = await Promise.all([
      db.User.count(),
      db.Product.count(),
      db.Order.count(),
    ]);

    // Send the structured data the frontend is waiting for
    res.json({
      users: userCount,
      products: productCount,
      orders: orderCount,
    });
  } catch (err) {
    console.error("❌ CRITICAL DASHBOARD ERROR:", err.message);
    
    // Return a structured error response to prevent the frontend from hanging
    res.status(500).json({ users: 0, products: 0, orders: 0, error: `Failed to fetch stats: ${err.message}` });
  }
});

module.exports = router;