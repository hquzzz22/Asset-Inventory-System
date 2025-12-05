const express = require("express");
const cors = require("cors");
const assetRoutes = require("./routes/asset.routes");
const inventorySheetRoutes = require("./routes/inventorySheet.routes");
const inventoryCheckRoutes = require("./routes/inventoryCheck.routes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Route test
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

// Routes chính
app.use("/api/assets", assetRoutes);
app.use("/api/inventory-sheets", inventorySheetRoutes);
app.use("/api/inventory-checks", inventoryCheckRoutes);

module.exports = app;
