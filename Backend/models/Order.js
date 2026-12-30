const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
      trim: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    customer: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Delivery address is required"],
      trim: true,
    },
    product: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },
    category: {
      type: String,
      trim: true,
      default: "",
    },
    image: {
      type: String,
      trim: true,
      default: "",
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    gst: {
      type: Number,
      default: 18,
      min: 0,
      max: 100,
    },
    totalAmount: {
      type: Number,
      min: 0,
    },
    payment: {
      type: String,
      enum: ["Razorpay", "UPI", "Cash on Delivery", "Card", "Bank Transfer"],
      default: "Razorpay",
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed", "Unpaid", "Refunded"],
      default: "Pending",
    },
    razorpayOrderId: {
      type: String,
      trim: true,
      default: "",
    },
    razorpayPaymentId: {
      type: String,
      trim: true,
      default: "",
    },
    razorpaySignature: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },
    orderDate: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

orderSchema.pre("validate", function (next) {
  if (!this.orderId) {
    const suffix = Date.now().toString().slice(-6);
    const rand = Math.floor(10 + Math.random() * 90);
    this.orderId = `SM-${suffix}${rand}`;
  }
  const qty = Number(this.quantity) || 0;
  const price = Number(this.price) || 0;
  this.totalAmount = Number((qty * price).toFixed(2));
  next();
});

module.exports = mongoose.model("Order", orderSchema);
