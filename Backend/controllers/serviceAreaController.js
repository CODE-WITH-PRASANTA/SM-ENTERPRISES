const ServiceArea = require("../models/ServiceArea");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Get all service areas
// @route   GET /api/service-areas
// @access  Public
const getServiceAreas = async (req, res, next) => {
  try {
    const { search, city } = req.query;
    const filter = {};

    if (city && city !== "all") {
      filter.city = { $regex: city, $options: "i" };
    }

    if (search) {
      filter.$or = [
        { city: { $regex: search, $options: "i" } },
        { region: { $regex: search, $options: "i" } },
        { "cards.name": { $regex: search, $options: "i" } },
        { "cards.pincode": { $regex: search, $options: "i" } },
      ];
    }

    const areas = await ServiceArea.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Service areas fetched successfully.", areas);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single service area by ID
// @route   GET /api/service-areas/:id
// @access  Public
const getServiceAreaById = async (req, res, next) => {
  try {
    const area = await ServiceArea.findById(req.params.id);
    if (!area) {
      res.status(404);
      throw new Error("Service area not found.");
    }

    return sendSuccess(res, 200, "Service area fetched successfully.", area);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new service area
// @route   POST /api/service-areas
// @access  Private (Admin)
const createServiceArea = async (req, res, next) => {
  try {
    const { city, region, description, cards } = req.body;

    const area = await ServiceArea.create({
      city,
      region: region || "",
      description: description || "",
      cards,
    });

    return sendSuccess(res, 201, "Service area created successfully.", area);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a service area
// @route   PUT /api/service-areas/:id
// @access  Private (Admin)
const updateServiceArea = async (req, res, next) => {
  try {
    const area = await ServiceArea.findById(req.params.id);
    if (!area) {
      res.status(404);
      throw new Error("Service area not found.");
    }

    const { city, region, description, cards } = req.body;
    if (city !== undefined) area.city = city;
    if (region !== undefined) area.region = region;
    if (description !== undefined) area.description = description;
    if (cards !== undefined) area.cards = cards;

    const updated = await area.save();
    return sendSuccess(res, 200, "Service area updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a service area
// @route   DELETE /api/service-areas/:id
// @access  Private (Admin)
const deleteServiceArea = async (req, res, next) => {
  try {
    const area = await ServiceArea.findById(req.params.id);
    if (!area) {
      res.status(404);
      throw new Error("Service area not found.");
    }

    await area.deleteOne();
    return sendSuccess(res, 200, "Service area deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServiceAreas,
  getServiceAreaById,
  createServiceArea,
  updateServiceArea,
  deleteServiceArea,
};
