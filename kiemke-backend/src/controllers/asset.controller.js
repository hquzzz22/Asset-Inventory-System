const Asset = require("../models/asset.model");

// Lấy danh sách các nhà máy distinct

exports.getFactories = async (req, res) => {
  try {
    const factories = await Asset.distinct("factoryShortName", {
      factoryShortName: { $ne: null },
    });

    res.json({ factories });
  } catch (err) {
    console.error("getFactories error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAssets = async (req, res) => {
  try {
    const { area, departmentCode, search } = req.query;

    const query = {};

    if (area) {
      query.area = area;
    }

    if (departmentCode) {
      query.departmentCode = departmentCode;
    }

    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [{ assetCode: regex }, { assetName: regex }];
    }

    const assets = await Asset.find(query).limit(5000);
    res.json(assets);
  } catch (err) {
    console.error("getAssets error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Tạo 1 asset (dùng test/import nhỏ)
exports.createAsset = async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    console.error("createAsset error:", err);
    res.status(400).json({ message: "Bad request", error: err.message });
  }
};

exports.getAssets = async (req, res) => {
  try {
    const { area, departmentCode, search } = req.query;

    const query = {};

    if (area) query.area = area;
    if (departmentCode) query.departmentCode = departmentCode;

    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [{ assetCode: regex }, { assetName: regex }];
    }

    const assets = await Asset.find(query).limit(5000);
    res.json(assets);
  } catch (err) {
    console.error("getAssets error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.createAsset = async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    console.error("createAsset error:", err);
    res.status(400).json({ message: "Bad request", error: err.message });
  }
};

// Lấy danh sách khu vực & bộ phận distinct theo nhà máy
exports.getMetaByFactory = async (req, res) => {
  try {
    const { factory } = req.params;

    // Khu vực giữ nguyên
    const areas = await Asset.distinct("area", {
      factoryShortName: factory,
      area: { $ne: null },
    });

    // Lấy cặp (departmentCode, departmentNameZh) duy nhất theo nhà máy
    const deptPairs = await Asset.aggregate([
      {
        $match: {
          factoryShortName: factory,
          departmentCode: { $ne: null },
          departmentNameZh: { $ne: null },
        },
      },
      {
        $group: {
          _id: {
            code: "$departmentCode",
            name: "$departmentNameZh",
          },
        },
      },
      {
        $project: {
          _id: 0,
          code: "$_id.code",
          name: "$_id.name",
        },
      },
      {
        $sort: { code: 1 },
      },
    ]);

    // Nếu muốn giữ compatibility thì vẫn trả thêm 2 mảng cũ, nhưng frontend mới sẽ xài "departments"
    res.json({
      areas,
      departments: deptPairs, // 👈 cái này frontend sẽ dùng
      // departmentCodes: deptPairs.map(d => d.code),
      // departmentNames: deptPairs.map(d => d.name),
    });
  } catch (err) {
    console.error("getMetaByFactory error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🆕 Lấy danh sách khu vực & bộ phận distinct
exports.getMeta = async (req, res) => {
  try {
    const areas = await Asset.distinct("area");
    const deptCodes = await Asset.distinct("departmentCode");
    const deptNames = await Asset.distinct("departmentNameZh");

    res.json({
      areas: areas.filter((v) => v && v !== ""),
      departmentCodes: deptCodes.filter((v) => v && v !== ""),
      departmentNames: deptNames.filter((v) => v && v !== ""),
    });
  } catch (err) {
    console.error("getMeta error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
