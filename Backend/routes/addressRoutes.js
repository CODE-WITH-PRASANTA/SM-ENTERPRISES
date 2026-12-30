const express = require("express");
const { body } = require("express-validator");
const {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
} = require("../controllers/addressController");
const { protect } = require("../middleware/authMiddleware");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.use(protect);

router.get("/", getAddresses);

router.post(
  "/",
  [
    body("fullName").trim().notEmpty().withMessage("Full name is required."),
    body("phone").trim().notEmpty().withMessage("Phone number is required."),
    body("street").trim().notEmpty().withMessage("Street address is required."),
    body("city").trim().notEmpty().withMessage("City is required."),
    body("pincode").trim().notEmpty().withMessage("Pincode is required."),
    validateRequest,
  ],
  createAddress
);

router.put("/:id", updateAddress);
router.delete("/:id", deleteAddress);

module.exports = router;
