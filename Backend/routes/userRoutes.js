const express = require("express");
const { body } = require("express-validator");
const {
  getProfile,
  updateProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  getMyOrders,
  getMyOrderById,
  resetPassword,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { parseProfileUpload } = require("../middleware/uploadMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.use(protect);

router.get("/profile", getProfile);

router.put(
  "/profile",
  parseProfileUpload,
  [
    body("name").optional().trim().notEmpty().withMessage("Name cannot be empty."),
    body("email").optional().trim().isEmail().withMessage("Valid email is required."),
    validateRequest,
  ],
  updateProfile
);

router.post(
  "/addresses",
  [
    body("fullName").trim().notEmpty().withMessage("Full name is required."),
    body("phone").trim().notEmpty().withMessage("Phone number is required."),
    body("street").trim().notEmpty().withMessage("Street address is required."),
    body("city").trim().notEmpty().withMessage("City is required."),
    body("pincode").trim().notEmpty().withMessage("Pincode is required."),
    validateRequest,
  ],
  addAddress
);

router.put("/addresses/:addressId", updateAddress);
router.delete("/addresses/:addressId", deleteAddress);

router.get("/orders", getMyOrders);
router.get("/orders/:id", getMyOrderById);

router.put(
  "/reset-password",
  [
    body("currentPassword").notEmpty().withMessage("Current password is required."),
    body("newPassword")
      .isLength({ min: 8 })
      .withMessage("New password must be at least 8 characters."),
    body("confirmPassword").custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error("Confirm password does not match new password.");
      }
      return true;
    }),
    validateRequest,
  ],
  resetPassword
);

module.exports = router;
