const path = require("path");
const crypto = require("crypto");
const multer = require("multer");
const { resolveUploadFolder } = require("../utils/fileHelper");

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB (matches AdminPanel AddProduct.jsx)
const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
]);

const makeStorage = (folderName) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const requested = folderName || req.query.folder || req.body?.folder || "general";
      const { folder, fullPath } = resolveUploadFolder(requested);
      file.uploadFolder = folder;
      cb(null, fullPath);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname || "").toLowerCase() || ".jpg";
      const base = path
        .basename(file.originalname || "image", ext)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 40) || "image";
      const unique = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;
      cb(null, `${base}-${unique}${ext}`);
    },
  });

const imageFileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.has(file.mimetype)) {
    return cb(null, true);
  }
  const error = new Error(
    "Invalid file type. Only JPEG, PNG, WEBP, and GIF images are allowed."
  );
  error.statusCode = 400;
  return cb(error, false);
};

const createUploader = (folderName = null) =>
  multer({
    storage: makeStorage(folderName),
    fileFilter: imageFileFilter,
    limits: {
      fileSize: MAX_FILE_SIZE,
    },
  });

// Specialized uploaders per module folder
const productUpload = createUploader("products").array("photos", 5);
const categoryUpload = createUploader("categories").single("image");
const profileUpload = createUploader("profiles").single("avatar");
const generalSingleUpload = createUploader().single("image");
const generalMultipleUpload = createUploader().array("images", 5);

// Parse multipart form-data fields when images may be sent with product/category forms
const parseProductUpload = (req, res, next) => {
  if (!req.is("multipart/form-data")) return next();
  return productUpload(req, res, (err) => {
    if (err) return next(err);
    return next();
  });
};

const parseCategoryUpload = (req, res, next) => {
  if (!req.is("multipart/form-data")) return next();
  return categoryUpload(req, res, (err) => {
    if (err) return next(err);
    return next();
  });
};

const parseProfileUpload = (req, res, next) => {
  if (!req.is("multipart/form-data")) return next();
  return profileUpload(req, res, (err) => {
    if (err) return next(err);
    return next();
  });
};

module.exports = {
  MAX_FILE_SIZE,
  productUpload,
  categoryUpload,
  profileUpload,
  generalSingleUpload,
  generalMultipleUpload,
  parseProductUpload,
  parseCategoryUpload,
  parseProfileUpload,
};
