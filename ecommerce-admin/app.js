// app.js — FINAL FIXED VERSION

require("dotenv").config();
const express = require("express");
const db = require("./models");
const authRoutes = require("./auth/auth.routes");
const apiRouter = require("./admin/api.router");
const { admin, adminRouter } = require("./admin");

const app = express();
const PORT = process.env.PORT || 3000;

// --- 1️⃣ Middleware ---
app.use(express.json());

// --- 2️⃣ Setup AdminJS ---
app.use(admin.options.rootPath, adminRouter);

// --- 3️⃣ Setup API Routes ---

// ✅ Mount the dashboard API so /admin/api/dashboard works
app.use("/admin/api", apiRouter);

// Mount your existing authentication routes (for login/register)
app.use("/api", authRoutes);

// --- 4️⃣ Root Endpoint ---
app.get("/", (req, res) => {
  res.send("eCommerce Backend is running. Admin panel is at /admin");
});

// --- 5️⃣ Start Server ---
const startServer = async () => {
  try {
    // ✅ Connect to PostgreSQL
    await db.sequelize.authenticate();
    console.log("✅ PostgreSQL connected successfully.");

    // ⚠️ Development only: force rebuild the DB schema
    await db.sequelize.sync({ force: true });
    console.log("✅ Database schema rebuilt successfully.");

    // --- 6️⃣ Seed sample users (admin + regular) ---
    await db.User.findOrCreate({
      where: { email: "admin@example.com" },
      defaults: {
        email: "admin@example.com",
        password: "123456", // plain for demo only; model should hash it
        role: "admin",
      },
    });
    console.log("👑 Admin user created: admin@example.com / 123456");

    await db.User.findOrCreate({
      where: { email: "user@example.com" },
      defaults: {
        email: "user@example.com",
        password: "123456",
        role: "user",
      },
    });
    console.log("👤 Regular user created: user@example.com / 123456");

    // --- 7️⃣ Start listening ---
    app.listen(PORT, () => {
      console.log(`🚀 Server running on: http://localhost:${PORT}`);
      console.log(`🛠️ AdminJS running at: http://localhost:${PORT}${admin.options.rootPath}`);
    });
  } catch (error) {
    console.error("❌ FATAL ERROR: Unable to connect or sync database:", error);
  }
};

startServer();
