const express = require("express");
const {
  getPublicSettings,
  getSettings,
  updateSettings,
} = require("../controllers/settingsController");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/public", getPublicSettings);
router.get("/", protect, authorize("admin"), getSettings);
router.put("/", protect, authorize("admin"), updateSettings);

module.exports = router;
