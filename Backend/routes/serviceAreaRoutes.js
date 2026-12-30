const express = require("express");
const { body } = require("express-validator");
const {
  getServiceAreas,
  getServiceAreaById,
  createServiceArea,
  updateServiceArea,
  deleteServiceArea,
} = require("../controllers/serviceAreaController");
const { protect, authorize } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.get("/", getServiceAreas);
router.get("/:id", getServiceAreaById);

router.post(
  "/",
  protect,
  authorize("admin"),
  [
    body("city").trim().notEmpty().withMessage("City name is required."),
    body("cards")
      .isArray({ min: 1 })
      .withMessage("At least one service card is required."),
    body("cards.*.name").trim().notEmpty().withMessage("Card area name is required."),
    body("cards.*.pincode").trim().notEmpty().withMessage("Card pincode is required."),
    body("cards.*.inletTds").trim().notEmpty().withMessage("Card inlet TDS is required."),
    body("cards.*.response").trim().notEmpty().withMessage("Card response time is required."),
    body("cards.*.technicians").trim().notEmpty().withMessage("Card technicians field is required."),
    validateRequest,
  ],
  createServiceArea
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  [
    body("city").optional().trim().notEmpty().withMessage("City name cannot be empty."),
    body("cards")
      .optional()
      .isArray({ min: 1 })
      .withMessage("At least one service card is required."),
    validateRequest,
  ],
  updateServiceArea
);

router.delete("/:id", protect, authorize("admin"), deleteServiceArea);

module.exports = router;
