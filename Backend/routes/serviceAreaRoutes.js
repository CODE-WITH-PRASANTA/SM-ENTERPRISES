const express = require("express");
const { body } = require("express-validator");
const {
  getServiceAreas,
  getServiceAreaById,
  createServiceArea,
  updateServiceArea,
  deleteServiceArea,
} = require("../controllers/serviceAreaController");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.get("/", getServiceAreas);
router.get("/:id", getServiceAreaById);

router.post(
  "/",
  [
    body("state").trim().notEmpty().withMessage("State is required."),
    body("district").trim().notEmpty().withMessage("District is required."),
    body("address").trim().notEmpty().withMessage("Locality address is required."),
    body("location").trim().notEmpty().withMessage("Location is required."),
    body("inletTds").notEmpty().withMessage("Inlet TDS is required."),
    body("response").trim().notEmpty().withMessage("Response time is required."),
    body("technician").trim().notEmpty().withMessage("Technician is required."),
    body("description").trim().notEmpty().withMessage("Description is required."),
    body("availableService")
      .trim()
      .notEmpty()
      .withMessage("Available service is required."),
    validateRequest,
  ],
  createServiceArea
);

router.put(
  "/:id",
  [
    body("state").optional().trim().notEmpty().withMessage("State cannot be empty."),
    body("district").optional().trim().notEmpty().withMessage("District cannot be empty."),
    body("address").optional().trim().notEmpty().withMessage("Address cannot be empty."),
    body("location").optional().trim().notEmpty().withMessage("Location cannot be empty."),
    validateRequest,
  ],
  updateServiceArea
);

router.delete("/:id", deleteServiceArea);

module.exports = router;
