const Product = require("../models/Product");
const Category = require("../models/Category");
const Order = require("../models/Order");
const User = require("../models/User");
const ServiceArea = require("../models/ServiceArea");
const Enquiry = require("../models/Enquiry");
const { sendSuccess } = require("../utils/apiResponse");

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// @desc    Get comprehensive live dashboard analytics from MongoDB
// @route   GET /api/dashboard/stats
// @access  Public (ready for Admin auth when login UI is added)
const getDashboardStats = async (req, res, next) => {
  try {
    const currentYear = new Date().getFullYear();
    const yearStart = new Date(`${currentYear}-01-01T00:00:00.000Z`);
    const yearEnd = new Date(`${currentYear + 1}-01-01T00:00:00.000Z`);

    const [
      totalProducts,
      lowStockProducts,
      totalCategories,
      totalOrders,
      totalUsers,
      totalServiceAreas,
      totalEnquiries,
      newEnquiries,
      orderStatusAgg,
      paymentStatusAgg,
      revenueAgg,
      monthlyAgg,
      recentOrders,
      recentEnquiries,
      lowStockList,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ quantity: { $lte: 5 } }),
      Category.countDocuments(),
      Order.countDocuments(),
      User.countDocuments(),
      ServiceArea.countDocuments(),
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "New" }),
      Order.aggregate([
        { $group: { _id: "$status", count: { $sum: 1 } } },
      ]),
      Order.aggregate([
        { $group: { _id: "$paymentStatus", count: { $sum: 1 } } },
      ]),
      Order.aggregate([
        {
          $group: {
            _id: null,
            paidRevenue: {
              $sum: {
                $cond: [{ $eq: ["$paymentStatus", "Paid"] }, "$totalAmount", 0],
              },
            },
            grossOrderValue: {
              $sum: {
                $cond: [{ $ne: ["$status", "Cancelled"] }, "$totalAmount", 0],
              },
            },
          },
        },
      ]),
      Order.aggregate([
        { $match: { createdAt: { $gte: yearStart, $lt: yearEnd }, status: { $ne: "Cancelled" } } },
        {
          $group: {
            _id: { $month: "$createdAt" },
            sales: { $sum: "$totalAmount" },
            orders: { $sum: 1 },
          },
        },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(6),
      Enquiry.find().sort({ createdAt: -1 }).limit(4),
      Product.find({ quantity: { $lte: 5 } })
        .select("title company category quantity images finalPrice price")
        .sort({ quantity: 1 })
        .limit(5),
    ]);

    const statusMap = Object.fromEntries(orderStatusAgg.map((i) => [i._id || "Pending", i.count]));
    const payMap = Object.fromEntries(paymentStatusAgg.map((i) => [i._id || "Pending", i.count]));

    const monthlyMap = new Map(monthlyAgg.map((m) => [m._id, m]));
    const monthlySales = MONTH_NAMES.map((name, idx) => {
      const m = monthlyMap.get(idx + 1);
      return {
        name,
        sales: Number((m?.sales || 0).toFixed(2)),
        orders: m?.orders || 0,
      };
    });

    const totalRevenue = Number((revenueAgg[0]?.paidRevenue || 0).toFixed(2));
    const grossOrderValue = Number((revenueAgg[0]?.grossOrderValue || 0).toFixed(2));

    return sendSuccess(res, 200, "Dashboard stats fetched successfully.", {
      totalProducts,
      lowStockProducts,
      totalCategories,
      totalOrders,
      totalUsers,
      totalServiceAreas,
      totalEnquiries,
      newEnquiries,
      totalRevenue,
      grossOrderValue,
      orderStatus: {
        Pending: statusMap.Pending || 0,
        Processing: statusMap.Processing || 0,
        Shipped: statusMap.Shipped || 0,
        Delivered: statusMap.Delivered || 0,
        Cancelled: statusMap.Cancelled || 0,
      },
      paymentStatus: {
        Paid: payMap.Paid || 0,
        Pending: payMap.Pending || 0,
        Failed: payMap.Failed || 0,
        Unpaid: payMap.Unpaid || 0,
      },
      monthlySales,
      recentOrders,
      recentEnquiries,
      lowStockList,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats,
};
