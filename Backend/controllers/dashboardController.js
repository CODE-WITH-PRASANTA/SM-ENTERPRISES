const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");
const ServiceArea = require("../models/ServiceArea");
const Enquiry = require("../models/Enquiry");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Get dashboard summary statistics
// @route   GET /api/dashboard/stats
// @access  Private (Admin)
const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      lowStockProducts,
      totalCategories,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      totalServiceAreas,
      newEnquiries,
      revenueResult,
      recentOrders,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ quantity: { $lte: 5 } }),
      Category.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ status: "Pending" }),
      Order.countDocuments({ status: "Delivered" }),
      ServiceArea.countDocuments(),
      Enquiry.countDocuments({ status: "New" }),
      Order.aggregate([
        { $match: { status: { $ne: "Cancelled" } } },
        { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    return sendSuccess(res, 200, "Dashboard stats fetched successfully.", {
      totalProducts,
      lowStockProducts,
      totalCategories,
      totalOrders,
      pendingOrders,
      deliveredOrders,
      totalServiceAreas,
      newEnquiries,
      totalRevenue,
      recentOrders,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};
