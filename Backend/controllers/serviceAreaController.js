const ServiceArea = require("../models/ServiceArea");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Get all service areas
// @route   GET /api/service-areas
// @access  Public
const getServiceAreas = async (req, res, next) => {
  try {
    const { search, state, district } = req.query;
    const filter = {};

    if (state && state !== "All") {
      filter.state = { $regex: `^${state}$`, $options: "i" };
    }

    if (district && district !== "all") {
      filter.district = { $regex: district, $options: "i" };
    }

    if (search) {
      filter.$or = [
        { state: { $regex: search, $options: "i" } },
        { district: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { address: { $regex: search, $options: "i" } },
        { technician: { $regex: search, $options: "i" } },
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
// @access  Public (ready for Admin auth when login UI is added)
const createServiceArea = async (req, res, next) => {
  try {
    const {
      state,
      district,
      address,
      location,
      inletTds,
      response,
      technician,
      description,
      availableService,
    } = req.body;

    const area = await ServiceArea.create({
      state,
      district,
      address,
      location,
      inletTds: String(inletTds),
      response,
      technician,
      description,
      availableService,
    });

    return sendSuccess(res, 201, "Service area saved successfully.", area);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a service area
// @route   PUT /api/service-areas/:id
// @access  Public (ready for Admin auth when login UI is added)
const updateServiceArea = async (req, res, next) => {
  try {
    const area = await ServiceArea.findById(req.params.id);
    if (!area) {
      res.status(404);
      throw new Error("Service area not found.");
    }

    const fields = [
      "state",
      "district",
      "address",
      "location",
      "inletTds",
      "response",
      "technician",
      "description",
      "availableService",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        area[field] = field === "inletTds" ? String(req.body[field]) : req.body[field];
      }
    });

    const updated = await area.save();
    return sendSuccess(res, 200, "Service area updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a service area
// @route   DELETE /api/service-areas/:id
// @access  Public (ready for Admin auth when login UI is added)
const deleteServiceArea = async (req, res, next) => {
  try {
    const area = await ServiceArea.findById(req.params.id);
    if (!area) {
      res.status(404);
      throw new Error("Service area not found.");
    }

    await area.deleteOne();
    return sendSuccess(res, 200, "Service area deleted successfully.", {
      id: req.params.id,
    });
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
