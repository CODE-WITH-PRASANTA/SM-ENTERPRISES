const Address = require("../models/Address");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Get all addresses for logged-in user
// @route   GET /api/addresses
// @access  Private
const getAddresses = async (req, res, next) => {
  try {
    const addresses = await Address.find({ userId: req.user._id }).sort({
      isDefault: -1,
      createdAt: -1,
    });
    return sendSuccess(res, 200, "Addresses fetched successfully.", addresses);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new address
// @route   POST /api/addresses
// @access  Private
const createAddress = async (req, res, next) => {
  try {
    const { label, fullName, phone, street, city, state, pincode, isDefault } = req.body;
    const count = await Address.countDocuments({ userId: req.user._id });
    const makeDefault = Boolean(isDefault) || count === 0;

    if (makeDefault) {
      await Address.updateMany({ userId: req.user._id }, { isDefault: false });
    }

    const address = await Address.create({
      userId: req.user._id,
      label: label || "Home",
      fullName,
      phone,
      street,
      city,
      state: state || "Odisha",
      pincode,
      isDefault: makeDefault,
    });

    return sendSuccess(res, 201, "Address saved successfully.", address);
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing address
// @route   PUT /api/addresses/:id
// @access  Private
const updateAddress = async (req, res, next) => {
  try {
    const address = await Address.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!address) {
      res.status(404);
      throw new Error("Address not found.");
    }

    const fields = ["label", "fullName", "phone", "street", "city", "state", "pincode"];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) address[field] = req.body[field];
    });

    if (req.body.isDefault) {
      await Address.updateMany(
        { userId: req.user._id, _id: { $ne: address._id } },
        { isDefault: false }
      );
      address.isDefault = true;
    }

    const updated = await address.save();
    return sendSuccess(res, 200, "Address updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an address
// @route   DELETE /api/addresses/:id
// @access  Private
const deleteAddress = async (req, res, next) => {
  try {
    const address = await Address.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!address) {
      res.status(404);
      throw new Error("Address not found.");
    }

    const wasDefault = address.isDefault;
    await address.deleteOne();

    if (wasDefault) {
      const nextAddr = await Address.findOne({ userId: req.user._id }).sort({
        createdAt: -1,
      });
      if (nextAddr) {
        nextAddr.isDefault = true;
        await nextAddr.save();
      }
    }

    return sendSuccess(res, 200, "Address deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
};
