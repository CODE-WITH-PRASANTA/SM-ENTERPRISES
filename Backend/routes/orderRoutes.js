const express = require("express");
const { body } = require("express-validator");
const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");
const { validateRequest } = require("../middleware/validateMiddleware");

const router = express.Router();

router.post(
  "/",
  [
    body("customer").trim().notEmpty().withMessage("Customer name is required."),
    body("phone").trim().notEmpty().withMessage("Phone number is required."),
    body("address").trim().notEmpty().withMessage("Address is required."),
    body("product").trim().notEmpty().withMessage("Product name is required."),
    body("quantity").isInt({ min: 1 }).withMessage("Quantity must be at least 1."),
    body("price").isFloat({ min: 0 }).withMessage("Price must be non-negative."),
    body("payment")
      .optional()
      .isIn(["Razorpay", "UPI", "Cash on Delivery", "Card", "Bank Transfer"])
      .withMessage("Invalid payment method."),
    validateRequest,
  ],
  createOrder
);

router.get("/", getOrders);
router.get("/:id", getOrderById);

router.patch(
  "/:id/status",
  [
    body("status")
      .optional()
      .isIn(["Pending", "Processing", "Shipped", "Delivered", "Cancelled"])
      .withMessage("Invalid order status."),
    body("paymentStatus")
      .optional()
      .isIn(["Pending", "Paid", "Failed", "Unpaid", "Refunded"])
      .withMessage("Invalid payment status."),
    validateRequest,
  ],
  updateOrderStatus
);

router.delete("/:id", deleteOrder);

module.exports = router;
