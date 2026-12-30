const express = require("express");
const {
  createRazorpayOrder,
  verifyRazorpayPayment,
  markPaymentFailed,
  retryOrderPayment,
} = require("../controllers/paymentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.post("/create-order", createRazorpayOrder);
router.post("/verify", verifyRazorpayPayment);
router.post("/failed", markPaymentFailed);
router.post("/retry/:orderId", retryOrderPayment);

module.exports = router;
