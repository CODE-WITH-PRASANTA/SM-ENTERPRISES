const express = require("express");
const {
  uploadSingleImage,
  uploadMultipleImages,
  removeUploadedImage,
} = require("../controllers/uploadController");
const {
  generalSingleUpload,
  generalMultipleUpload,
} = require("../middleware/uploadMiddleware");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/single", protect, authorize("admin"), generalSingleUpload, uploadSingleImage);
router.post("/multiple", protect, authorize("admin"), generalMultipleUpload, uploadMultipleImages);
router.delete("/", protect, authorize("admin"), removeUploadedImage);

module.exports = router;
