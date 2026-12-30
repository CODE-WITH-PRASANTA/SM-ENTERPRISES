const fs = require("fs");
const path = require("path");

const UPLOADS_ROOT = path.resolve(__dirname, "..", "uploads");
const ALLOWED_FOLDERS = ["products", "categories", "profiles", "general"];

const resolveUploadFolder = (folder = "general") => {
  const safe = ALLOWED_FOLDERS.includes(String(folder).toLowerCase())
    ? String(folder).toLowerCase()
    : "general";
  const fullPath = path.join(UPLOADS_ROOT, safe);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
  }
  return { folder: safe, fullPath };
};

const toPublicUploadUrl = (folder, filename) => `/uploads/${folder}/${filename}`;

const deleteUploadedFile = (fileUrl) => {
  if (!fileUrl || typeof fileUrl !== "string") return false;
  if (!fileUrl.startsWith("/uploads/")) return false;

  const relativePath = fileUrl.replace(/^\/uploads\//, "");
  const targetPath = path.resolve(UPLOADS_ROOT, relativePath);

  // Prevent path traversal outside UPLOADS_ROOT
  if (!targetPath.startsWith(UPLOADS_ROOT + path.sep)) {
    return false;
  }

  try {
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
      fs.unlinkSync(targetPath);
      return true;
    }
  } catch (error) {
    console.error(`Failed to delete file ${targetPath}:`, error.message);
  }
  return false;
};

const deleteUploadedFiles = (urls = []) => {
  if (!Array.isArray(urls)) return;
  urls.forEach((url) => deleteUploadedFile(url));
};

module.exports = {
  UPLOADS_ROOT,
  ALLOWED_FOLDERS,
  resolveUploadFolder,
  toPublicUploadUrl,
  deleteUploadedFile,
  deleteUploadedFiles,
};
