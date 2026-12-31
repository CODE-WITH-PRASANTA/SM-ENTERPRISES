const INDIA_LOCATIONS = require("../data/indiaLocations");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Get all Indian states & union territories
// @route   GET /api/locations/states
// @access  Public
const getStates = (req, res) => {
  const states = Object.keys(INDIA_LOCATIONS).sort((a, b) => a.localeCompare(b));
  return sendSuccess(res, 200, "States fetched successfully.", states);
};

// @desc    Get districts for a given state
// @route   GET /api/locations/districts?state=Odisha
// @access  Public
const getDistricts = (req, res, next) => {
  try {
    const state = String(req.query.state || "").trim();
    if (!state) {
      res.status(400);
      throw new Error("Query parameter 'state' is required.");
    }

    const matchedKey = Object.keys(INDIA_LOCATIONS).find(
      (key) => key.toLowerCase() === state.toLowerCase()
    );

    if (!matchedKey) {
      return sendSuccess(res, 200, "No districts found for this state.", []);
    }

    const districts = [...INDIA_LOCATIONS[matchedKey]].sort((a, b) =>
      a.localeCompare(b)
    );
    return sendSuccess(res, 200, "Districts fetched successfully.", districts);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStates,
  getDistricts,
};
