const express = require("express");
const { body } = require("express-validator");
const {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
} = require("../controllers/enquiryController");
const { protect, authorize } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().isLength({ min: 2 }).withMessage("Please enter your full name."),
    body("phone")
      .trim()
      .matches(/^[6-9]\d{9}$/)
      .withMessage("Enter a valid 10-digit mobile number."),
    body("email").optional({ checkFalsy: true }).trim().isEmail().withMessage("Enter a valid email address."),
    body("subject").trim().notEmpty().withMessage("Please select an enquiry type."),
    body("message")
      .trim()
      .isLength({ min: 10, max: 500 })
      .withMessage("Message must be between 10 and 500 characters."),
    validateRequest,
  ],
  createEnquiry
);

router.get("/", protect, authorize("admin"), getEnquiries);

router.patch(
  "/:id/status",
  protect,
  authorize("admin"),
  [
    body("status")
      .isIn(["New", "In Progress", "Resolved"])
      .withMessage("Invalid enquiry status."),
    validateRequest,
  ],
  updateEnquiryStatus
);

router.delete("/:id", protect, authorize("admin"), deleteEnquiry);

module.exports = router;
