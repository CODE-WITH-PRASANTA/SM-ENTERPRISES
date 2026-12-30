const crypto = require("crypto");
const Razorpay = require("razorpay");
const Order = require("../models/Order");
const { sendSuccess } = require("../utils/apiResponse");

const getRazorpayClient = () => {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    throw new Error("Razorpay credentials are not configured in .env.");
  }

  return new Razorpay({ key_id, key_secret });
};

// @desc    Create Razorpay order + pending MongoDB orders
// @route   POST /api/payment/create-order
// @access  Private
const createRazorpayOrder = async (req, res, next) => {
  try {
    const { items, customer, phone, address } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      res.status(400);
      throw new Error("Cart items are required.");
    }

    const totalRupees = items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || item.qty || 1),
      0
    );

    if (totalRupees <= 0) {
      res.status(400);
      throw new Error("Invalid order amount.");
    }

    const amountPaise = Math.round(totalRupees * 100);
    const razorpay = getRazorpayClient();

    const rzpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `sm_${Date.now().toString().slice(-8)}`,
    });

    const createdOrders = await Promise.all(
      items.map((item) =>
        Order.create({
          userId: req.user._id,
          customer: customer || req.user.name,
          phone: phone || req.user.phone,
          address,
          product: item.name || item.product,
          productId: item.id || item.productId || null,
          category: item.category || "",
          image: item.image || "",
          quantity: Number(item.quantity || item.qty || 1),
          price: Number(item.price || 0),
          payment: "Razorpay",
          paymentStatus: "Pending",
          status: "Pending",
          razorpayOrderId: rzpOrder.id,
        })
      )
    );

    return sendSuccess(res, 201, "Razorpay order created.", {
      keyId: process.env.RAZORPAY_KEY_ID,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      orders: createdOrders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify Razorpay payment signature & mark orders Paid
// @route   POST /api/payment/verify
// @access  Private
const verifyRazorpayPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      res.status(400);
      throw new Error("Incomplete payment verification data.");
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      await Order.updateMany(
        { razorpayOrderId: razorpay_order_id },
        { paymentStatus: "Failed" }
      );
      res.status(400);
      throw new Error("Payment signature verification failed.");
    }

    await Order.updateMany(
      { razorpayOrderId: razorpay_order_id },
      {
        payment: "Razorpay",
        paymentStatus: "Paid",
        status: "Processing",
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
      }
    );

    const updatedOrders = await Order.find({ razorpayOrderId: razorpay_order_id });
    return sendSuccess(res, 200, "Payment verified successfully.", updatedOrders);
  } catch (error) {
    next(error);
  }
};

// @desc    Mark order(s) payment as Failed
// @route   POST /api/payment/failed
// @access  Private
const markPaymentFailed = async (req, res, next) => {
  try {
    const { razorpay_order_id } = req.body;
    if (!razorpay_order_id) {
      res.status(400);
      throw new Error("razorpay_order_id is required.");
    }

    await Order.updateMany(
      { razorpayOrderId: razorpay_order_id, paymentStatus: { $ne: "Paid" } },
      { paymentStatus: "Failed" }
    );

    return sendSuccess(res, 200, "Order marked as payment failed.");
  } catch (error) {
    next(error);
  }
};

// @desc    Retry payment for an existing failed/pending order
// @route   POST /api/payment/retry/:orderId
// @access  Private
const retryOrderPayment = async (req, res, next) => {
  try {
    const order = await Order.findOne({
      _id: req.params.orderId,
      userId: req.user._id,
    });

    if (!order) {
      res.status(404);
      throw new Error("Order not found.");
    }

    if (order.paymentStatus === "Paid") {
      res.status(400);
      throw new Error("This order is already paid.");
    }

    const amountPaise = Math.round(Number(order.totalAmount || order.price * order.quantity) * 100);
    const razorpay = getRazorpayClient();

    const rzpOrder = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `sm_retry_${Date.now().toString().slice(-6)}`,
    });

    order.razorpayOrderId = rzpOrder.id;
    order.payment = "Razorpay";
    order.paymentStatus = "Pending";
    await order.save();

    return sendSuccess(res, 200, "Retry payment order created.", {
      keyId: process.env.RAZORPAY_KEY_ID,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      order,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createRazorpayOrder,
  verifyRazorpayPayment,
  markPaymentFailed,
  retryOrderPayment,
};
