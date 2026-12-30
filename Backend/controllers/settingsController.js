const Setting = require("../models/Setting");
const { sendSuccess } = require("../utils/apiResponse");

const getOrCreateSettings = async () => {
  let settings = await Setting.findOne({ key: "global" });
  if (!settings) {
    settings = await Setting.create({ key: "global" });
  }
  return settings;
};

// @desc    Get public store settings
// @route   GET /api/settings/public
// @access  Public
const getPublicSettings = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    return sendSuccess(res, 200, "Store settings fetched successfully.", settings.store);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all admin settings
// @route   GET /api/settings
// @access  Private (Admin)
const getSettings = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    return sendSuccess(res, 200, "Settings fetched successfully.", settings);
  } catch (error) {
    next(error);
  }
};

// @desc    Update admin settings
// @route   PUT /api/settings
// @access  Private (Admin)
const updateSettings = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    const { store, notifications, appearance } = req.body;

    if (store && typeof store === "object") {
      settings.store = { ...settings.store.toObject(), ...store };
    }
    if (notifications && typeof notifications === "object") {
      settings.notifications = { ...settings.notifications.toObject(), ...notifications };
    }
    if (appearance && typeof appearance === "object") {
      settings.appearance = { ...settings.appearance.toObject(), ...appearance };
    }

    const updated = await settings.save();
    return sendSuccess(res, 200, "Settings updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicSettings,
  getSettings,
  updateSettings,
};
