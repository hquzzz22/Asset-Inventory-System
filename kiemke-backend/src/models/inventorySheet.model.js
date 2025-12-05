const mongoose = require("mongoose");

const inventorySheetSchema = new mongoose.Schema(
  {
    // Mã phiếu, ví dụ: KK-2025-001
    sheetCode: { type: String, required: true, unique: true },

    // Tên phiếu
    name: { type: String, required: true },

    // Nhiều khu vực
    areas: [{ type: String }], // ví dụ: ["YSL101-中仓区", "YSM105-报废仓"]

    // Nhiều bộ phận
    departments: [{ type: String }], // ví dụ: ["YS11", "YS12"]

    // Trạng thái phiếu
    status: {
      type: String,
      enum: ["draft", "in_progress", "completed"],
      default: "draft",
    },

    // Người tạo phiếu
    createdBy: { type: String },

    // Ngày bắt đầu/kết thúc (nếu bạn muốn dùng)
    startDate: { type: Date },
    endDate: { type: Date },

    note: { type: String },
  },
  {
    timestamps: true,
    collection: "inventorySheets",
  }
);

module.exports = mongoose.model("InventorySheet", inventorySheetSchema);
