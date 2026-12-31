const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { sendSuccess } = require("../utils/apiResponse");

const safeEqual = (a, b) => {
  const hashA = crypto.createHash("sha256").update(String(a || "")).digest();
  const hashB = crypto.createHash("sha256").update(String(b || "")).digest();
  return crypto.timingSafeEqual(hashA, hashB);
};

// @desc    Register user (first user automatically gets admin role)
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body;

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(409);
      throw new Error("An account with this email already exists.");
    }

    const userCount = await User.countDocuments();
    const role = userCount === 0 ? "admin" : "user";

    const user = await User.create({
      name,
      email,
      phone: phone || "",
      password,
      role,
    });

    const token = generateToken(user._id, user.role);

    return sendSuccess(res, 201, "Account registered successfully.", {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get JWT token
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error("Invalid email or password.");
    }

    const token = generateToken(user._id, user.role);

    return sendSuccess(res, 200, "Login successful.", {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged-in user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    return sendSuccess(res, 200, "Profile fetched successfully.", req.user);
  } catch (error) {
    next(error);
  }
};

// @desc    Update current user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error("User not found.");
    }

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (phone !== undefined) user.phone = phone;

    const updated = await user.save();

    return sendSuccess(res, 200, "Profile updated successfully.", {
      id: updated._id,
      name: updated.name,
      email: updated.email,
      phone: updated.phone,
      role: updated.role,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = async (req, res, next) => {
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

    return sendSuccess(res, 200, "Password updated successfully.");
  } catch (error) {
    next(error);
  }
};

// @desc    Admin Panel login using credentials stored in .env
// @route   POST /api/auth/admin/login
// @access  Public
const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const envEmail = process.env.ADMIN_EMAIL;
    const envPassword = process.env.ADMIN_PASSWORD;
    const envName = process.env.ADMIN_NAME || "Admin";

    if (!envEmail || !envPassword) {
      res.status(500);
      throw new Error("Admin credentials are not configured on the server.");
    }

    const emailMatch = safeEqual(email.trim().toLowerCase(), envEmail.trim().toLowerCase());
    const passwordMatch = safeEqual(password, envPassword);

    if (!emailMatch || !passwordMatch) {
      res.status(401);
      throw new Error("Invalid admin email or password.");
    }

    const token = jwt.sign(
      {
        id: "env-admin",
        email: envEmail.trim().toLowerCase(),
        name: envName,
        role: "admin",
        isEnvAdmin: true,
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    return sendSuccess(res, 200, "Admin login successful.", {
      token,
      admin: {
        id: "env-admin",
        name: envName,
        email: envEmail.trim().toLowerCase(),
        role: "admin",
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged-in admin profile
// @route   GET /api/auth/admin/me
// @access  Private (Admin)
const getAdminMe = async (req, res, next) => {
  try {
    return sendSuccess(res, 200, "Admin session verified.", {
      id: req.user.id || req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
  adminLogin,
  getAdminMe,
};
