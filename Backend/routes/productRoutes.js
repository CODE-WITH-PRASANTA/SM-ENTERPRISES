const express = require("express");
const { body } = require("express-validator");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { parseProductUpload } = require("../middleware/uploadMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post(
  "/",
  parseProductUpload,
  [
    body("title").trim().notEmpty().withMessage("Product title is required."),
    body("company").trim().notEmpty().withMessage("Company name is required."),
    body("category").trim().notEmpty().withMessage("Category is required."),
    body("price").isFloat({ min: 0 }).withMessage("Price must be a non-negative number."),
    body("discountPercent")
      .optional()
      .isFloat({ min: 0, max: 100 })
      .withMessage("Discount percent must be between 0 and 100."),
    body("quantity")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Quantity must be a non-negative integer."),
    body("description").trim().notEmpty().withMessage("Product description is required."),
    validateRequest,
  ],
  createProduct
);

router.put(
  "/:id",
  parseProductUpload,
  [
    body("price").optional().isFloat({ min: 0 }).withMessage("Price must be non-negative."),
    body("discountPercent")
      .optional()
      .isFloat({ min: 0, max: 100 })
      .withMessage("Discount percent must be between 0 and 100."),
    body("quantity")
      .optional()
      .isInt({ min: 0 })
      .withMessage("Quantity must be a non-negative integer."),
    validateRequest,
  ],
  updateProduct
);

router.delete("/:id", deleteProduct);

module.exports = router;
