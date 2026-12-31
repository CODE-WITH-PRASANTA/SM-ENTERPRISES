const User = require("../models/User");
const Order = require("../models/Order");
const Address = require("../models/Address");
const { sendSuccess } = require("../utils/apiResponse");
const { toPublicUploadUrl, deleteUploadedFile } = require("../utils/fileHelper");

// @desc    Get current user profile & addresses
// @route   GET /api/users/profile
// @access  Private
const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }
    return sendSuccess(res, 200, "Profile fetched successfully.", user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const { name, email, phone, avatar } = req.body;
    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (phone !== undefined) user.phone = phone;

    if (req.file) {
      deleteUploadedFile(user.avatar);
      user.avatar = toPublicUploadUrl("profiles", req.file.filename);
    } else if (avatar === "") {
      deleteUploadedFile(user.avatar);
      user.avatar = "";
    }

    const updated = await user.save();
    return sendSuccess(res, 200, "Profile updated successfully.", {
      _id: updated._id,
      id: updated._id,
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      avatar: updated.avatar || "",
      role: updated.role,
      addresses: updated.addresses,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a delivery address
// @route   POST /api/users/addresses
// @access  Private
const addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const { label, fullName, phone, street, city, state, pincode, isDefault } = req.body;
    const makeDefault = Boolean(isDefault) || user.addresses.length === 0;

    if (makeDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    user.addresses.push({
      label: label || "Home",
      fullName,
      phone,
      street,
      city,
      state: state || "Odisha",
      pincode,
      isDefault: makeDefault,
    });

    await user.save();
    return sendSuccess(res, 201, "Address added successfully.", user.addresses);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a delivery address
// @route   PUT /api/users/addresses/:addressId
// @access  Private
const updateAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const addr = user.addresses.id(req.params.addressId);
    if (!addr) {
      res.status(404);
      throw new Error("Address not found.");
    }

    const fields = ["label", "fullName", "phone", "street", "city", "state", "pincode"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) addr[field] = req.body[field];
    });

    if (req.body.isDefault) {
      user.addresses.forEach((a) => {
        a.isDefault = String(a._id) === String(addr._id);
      });
    }

    await user.save();
    return sendSuccess(res, 200, "Address updated successfully.", user.addresses);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a delivery address
// @route   DELETE /api/users/addresses/:addressId
// @access  Private
const deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const addr = user.addresses.id(req.params.addressId);
    if (!addr) {
      res.status(404);
      throw new Error("Address not found.");
    }

    const wasDefault = addr.isDefault;
    addr.deleteOne();

    if (wasDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    await user.save();
    return sendSuccess(res, 200, "Address removed successfully.", user.addresses);
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user's orders
// @route   GET /api/users/orders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const criteria = [{ userId: req.user._id }];
    if (req.user.phone) {
      criteria.push({ phone: req.user.phone });
    }

    const orders = await Order.find({ $or: criteria }).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Orders fetched successfully.", orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single order belonging to current user
// @route   GET /api/users/orders/:id
// @access  Private
const getMyOrderById = async (req, res, next) => {
  try {
    const criteria = [{ userId: req.user._id }];
    if (req.user.phone) criteria.push({ phone: req.user.phone });

    const order = await Order.findOne({
      _id: req.params.id,
      $or: criteria,
    });

    if (!order) {
      res.status(404);
      throw new Error("Order not found.");
    }

    return sendSuccess(res, 200, "Order fetched successfully.", order);
  } catch (error) {
    next(error);
  }
};

// @desc    Reset / change current user password
// @route   PUT /api/users/reset-password
// @access  Private
const resetPassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");

    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      res.status(400);
      throw new Error("Current password is incorrect.");
    }

    user.password = newPassword;
    await user.save();
    return sendSuccess(res, 200, "Password reset successfully.");
  } catch (error) {
    next(error);
  }
};

// @desc    Get all registered users (with address/order stats) for Admin Panel
// @route   GET /api/users
// @access  Public (ready for Admin auth when login UI is added)
const getAllUsers = async (req, res, next) => {
  try {
    const { search, role } = req.query;
    const filter = {};

    if (role && role !== "All") {
      filter.role = role;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
      ];
    }

    const users = await User.find(filter).select("-password").sort({ createdAt: -1 });

    const [addressCounts, orderStats] = await Promise.all([
      Address.aggregate([
        { $group: { _id: "$userId", count: { $sum: 1 } } },
      ]),
      Order.aggregate([
        { $match: { userId: { $ne: null } } },
        {
          $group: {
            _id: "$userId",
            orderCount: { $sum: 1 },
            totalSpent: {
              $sum: {
                $cond: [
                  { $eq: ["$paymentStatus", "Paid"] },
                  "$totalAmount",
                  0,
                ],
              },
            },
          },
        },
      ]),
    ]);

    const addrMap = new Map(addressCounts.map((a) => [String(a._id), a.count]));
    const orderMap = new Map(orderStats.map((o) => [String(o._id), o]));

    const enriched = users.map((user) => {
      const obj = user.toObject();
      const key = String(user._id);
      const oStats = orderMap.get(key);
      return {
        ...obj,
        addressCount: addrMap.get(key) || (Array.isArray(obj.addresses) ? obj.addresses.length : 0),
        orderCount: oStats?.orderCount || 0,
        totalSpent: oStats?.totalSpent || 0,
      };
    });

    return sendSuccess(res, 200, "Users fetched successfully.", enriched);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single user details with addresses and orders for Admin Panel
// @route   GET /api/users/:id
// @access  Public (ready for Admin auth when login UI is added)
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const orderCriteria = [{ userId: user._id }];
    if (user.phone) orderCriteria.push({ phone: user.phone });

    const [addresses, orders] = await Promise.all([
      Address.find({ userId: user._id }).sort({ isDefault: -1, createdAt: -1 }),
      Order.find({ $or: orderCriteria }).sort({ createdAt: -1 }),
    ]);

    return sendSuccess(res, 200, "User details fetched successfully.", {
      user,
      addresses,
      orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a user and clean up their addresses & avatar
// @route   DELETE /api/users/:id
// @access  Public (ready for Admin auth when login UI is added)
const deleteUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    const oldAvatar = user.avatar;
    await Promise.all([
      Address.deleteMany({ userId: user._id }),
      user.deleteOne(),
    ]);
    deleteUploadedFile(oldAvatar);

    return sendSuccess(res, 200, "User deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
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
};
