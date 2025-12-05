const express = require("express");
const checkController = require("../controllers/inventoryCheck.controller");

const router = express.Router();

// POST /api/inventory-checks
router.post("/", checkController.updateCheck);

module.exports = router;
