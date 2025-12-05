const express = require("express");
const sheetController = require("../controllers/inventorySheet.controller");

const router = express.Router();

// Danh sách phiếu
router.get("/", sheetController.getSheets);

// Summary 1 phiếu (tổng, đã, chưa)
router.get("/:sheetId/summary", sheetController.getSheetSummary);

// Nhóm tài sản (nếu bạn đã thêm grouped)
router.get("/:sheetId/assets/grouped", sheetController.getSheetAssetsGrouped);

// Danh sách tài sản theo phiếu (có filter)
router.get("/:sheetId/assets", sheetController.getSheetAssets);

router.get("/:sheetId/export", sheetController.exportSheetAssets);

// Chi tiết 1 phiếu
router.get("/:id", sheetController.getSheetById);

// Tạo phiếu
router.post("/", sheetController.createSheet);

module.exports = router;
