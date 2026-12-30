const Order = require("../models/Order");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Create a new order (customer checkout or admin)
// @route   POST /api/orders
// @access  Public
const createOrder = async (req, res, next) => {
  try {
    const {
      userId,
      customer,
      phone,
      address,
      product,
      productId,
      category,
      image,
      quantity,
      price,
      gst = 18,
      payment = "Cash on Delivery",
    } = req.body;

    const order = await Order.create({
      userId: userId || null,
      customer,
      phone,
      address,
      product,
      productId: productId || null,
      category: category || "",
      image: image || "",
      quantity: Number(quantity),
      price: Number(price),
      gst: Number(gst),
      payment,
      paymentStatus: payment === "Cash on Delivery" ? "Unpaid" : "Paid",
      status: "Pending",
    });

    return sendSuccess(res, 201, "Order placed successfully.", order);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private (Admin)
const getOrders = async (req, res, next) => {
  try {
    const { status, paymentStatus, search } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (paymentStatus && paymentStatus !== "All") {
      filter.paymentStatus = paymentStatus;
    }

    if (search) {
      filter.$or = [
        { orderId: { $regex: search, $options: "i" } },
        { customer: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { product: { $regex: search, $options: "i" } },
      ];
    }

    const orders = await Order.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Orders fetched successfully.", orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order by ID
// @route   GET /api/orders/:id
// @access  Private (Admin)
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found.");
    }

    return sendSuccess(res, 200, "Order fetched successfully.", order);
  } catch (error) {
    next(error);
  }
};

// @desc    Update order status / payment status
// @route   PATCH /api/orders/:id/status
// @access  Private (Admin)
const updateOrderStatus = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found.");
    }

    const { status, paymentStatus } = req.body;
    if (status !== undefined) order.status = status;
    if (paymentStatus !== undefined) order.paymentStatus = paymentStatus;

    const updated = await order.save();
    return sendSuccess(res, 200, "Order status updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an order
// @route   DELETE /api/orders/:id
// @access  Private (Admin)
const deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      res.status(404);
      throw new Error("Order not found.");
    }

    await order.deleteOne();
    return sendSuccess(res, 200, "Order deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
};
