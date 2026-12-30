const { sendSuccess } = require("../utils/apiResponse");
const { toPublicUploadUrl, deleteUploadedFile } = require("../utils/fileHelper");

// @desc    Upload a single image to uploads/<folder>
// @route   POST /api/upload/single?folder=products|categories|general
// @access  Private (Admin)
const uploadSingleImage = (req, res, next) => {
  try {
    if (!req.file) {
      res.status(400);
      throw new Error("Please select an image file to upload.");
    }

    const folder = req.file.uploadFolder || "general";
    const url = toPublicUploadUrl(folder, req.file.filename);

    return sendSuccess(res, 201, "Image uploaded successfully.", {
      url,
      filename: req.file.filename,
      folder,
      size: req.file.size,
      mimetype: req.file.mimetype,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Upload multiple images (max 5) to uploads/<folder>
// @route   POST /api/upload/multiple?folder=products|categories|general
// @access  Private (Admin)
const uploadMultipleImages = (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      res.status(400);
      throw new Error("Please select at least one image file to upload.");
    }

    const files = req.files.map((file) => {
      const folder = file.uploadFolder || "general";
      return {
        url: toPublicUploadUrl(folder, file.filename),
        filename: file.filename,
        folder,
        size: file.size,
        mimetype: file.mimetype,
      };
    });

    return sendSuccess(res, 201, "Images uploaded successfully.", {
      count: files.length,
      files,
      urls: files.map((f) => f.url),
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an uploaded image by URL path
// @route   DELETE /api/upload
// @access  Private (Admin)
const removeUploadedImage = (req, res, next) => {
  try {
    const { url } = req.body;
    if (!url) {
      res.status(400);
      throw new Error("Image url is required.");
    }

    const deleted = deleteUploadedFile(url);
    if (!deleted) {
      res.status(404);
      throw new Error("Uploaded file not found.");
    }

    return sendSuccess(res, 200, "Image deleted successfully.", { url });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadSingleImage,
  uploadMultipleImages,
  removeUploadedImage,
};
