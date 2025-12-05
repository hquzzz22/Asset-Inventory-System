const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
  {
    // Số lần in
    printCount: { type: Number },

    // Tên viết tắt nhà máy
    factoryShortName: { type: String },

    // Mã bộ phận
    departmentCode: { type: String, index: true },

    // Tên bộ phận (tiếng Trung)
    departmentNameZh: { type: String },

    // Trạng thái tài sản
    assetStatus: { type: String },

    // Nguồn gốc tài sản
    assetSource: { type: String },

    // ID tài sản
    assetId: { type: String },

    // Mã tài sản (MTS)
    assetCode: { type: String, index: true },

    // EPC
    epc: { type: String },

    // Mã vật tư / Part number
    partNumber: { type: String },

    // Tên Tài Sản
    assetName: { type: String },

    // Đặc điểm kỹ thuật
    specification: { type: String },

    // Khu vực
    area: { type: String, index: true },

    // Ngày mua lại
    purchaseDate: { type: Date },

    // Giá trị ban đầu của tài sản
    originalValue: { type: Number },

    // Tiền tệ
    currency: { type: String },

    // nhà sản xuất
    manufacturer: { type: String },

    // Người tạo
    createdBy: { type: String },
  },
  {
    timestamps: true,
    collection: "assets",
  }
);

module.exports = mongoose.model("Asset", assetSchema);
