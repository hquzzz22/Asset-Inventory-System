const express = require("express");
const assetController = require("../controllers/asset.controller");

const router = express.Router();

// GET /api/assets
router.get("/", assetController.getAssets);

// POST /api/assets
router.post("/", assetController.createAsset);

// 🆕 GET /api/assets/meta  → trả về { areas: [...], departments: [...] }
router.get("/meta", assetController.getMeta);
router.get("/factories", assetController.getFactories);
router.get("/meta/:factory", assetController.getMetaByFactory);

module.exports = router;
