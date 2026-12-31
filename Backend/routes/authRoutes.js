const express = require("express");
const { body } = require("express-validator");
const {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  adminLogin,
  getAdminMe,
} = require("../controllers/authController");
const { protect, authorize } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required."),
    body("email").trim().isEmail().withMessage("Valid email is required."),
    body("password")
      .isLength({ min: 8 })
      .withMessage("Password must be at least 8 characters."),
    validateRequest,
  ],
  register
);

router.post(
  "/login",
  [
    body("email").trim().isEmail().withMessage("Valid email is required."),
    body("password").notEmpty().withMessage("Password is required."),
    validateRequest,
  ],
  login
);

router.post(
  "/admin/login",
  [
    body("email").trim().isEmail().withMessage("Valid admin email is required."),
    body("password").notEmpty().withMessage("Password is required."),
    validateRequest,
  ],
  adminLogin
);

router.get("/admin/me", protect, authorize("admin"), getAdminMe);

router.get("/me", protect, getMe);

router.put(
  "/profile",
  protect,
  [
    body("name").optional().trim().notEmpty().withMessage("Name cannot be empty."),
    body("email").optional().trim().isEmail().withMessage("Valid email is required."),
    validateRequest,
  ],
  updateProfile
);

router.put(
  "/change-password",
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
  changePassword
);

module.exports = router;
