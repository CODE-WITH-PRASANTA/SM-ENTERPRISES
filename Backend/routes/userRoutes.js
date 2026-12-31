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
  getAllUsers,
  getUserById,
  deleteUserById,
} = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { parseProfileUpload } = require("../middleware/uploadMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

/* ================= LOGGED-IN USER SELF ROUTES ================= */

router.get("/profile", protect, getProfile);

router.put(
  "/profile",
  protect,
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
  protect,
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

router.put("/addresses/:addressId", protect, updateAddress);
router.delete("/addresses/:addressId", protect, deleteAddress);

router.get("/orders", protect, getMyOrders);
router.get("/orders/:id", protect, getMyOrderById);

router.put(
  "/reset-password",
  protect,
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

/* ================= ADMIN USERS MANAGEMENT ROUTES ================= */
// Note: placed after static routes so /profile, /addresses, /orders are never shadowed.

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.delete("/:id", deleteUserById);

module.exports = router;
