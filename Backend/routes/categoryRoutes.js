const express = require("express");
const { body } = require("express-validator");
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  updateCategoryStatus,
  deleteCategory,
} = require("../controllers/categoryController");
const { parseCategoryUpload } = require("../middleware/uploadMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.get("/", getCategories);
router.get("/:id", getCategoryById);

router.post(
  "/",
  parseCategoryUpload,
  [
    body("name").trim().notEmpty().withMessage("Category name is required."),
    body("status")
      .optional()
      .isIn(["Active", "Inactive"])
      .withMessage("Status must be Active or Inactive."),
    validateRequest,
  ],
  createCategory
);

router.put(
  "/:id",
  parseCategoryUpload,
  [
    body("name").optional().trim().notEmpty().withMessage("Category name cannot be empty."),
    body("status")
      .optional()
      .isIn(["Active", "Inactive"])
      .withMessage("Status must be Active or Inactive."),
    validateRequest,
  ],
  updateCategory
);

router.patch(
  "/:id/status",
  [
    body("status")
      .optional()
      .isIn(["Active", "Inactive"])
      .withMessage("Status must be Active or Inactive."),
    validateRequest,
  ],
  updateCategoryStatus
);

router.delete("/:id", deleteCategory);

module.exports = router;
