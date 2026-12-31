const mongoose = require("mongoose");

const serviceAreaSchema = new mongoose.Schema(
  {
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
    },
    district: {
      type: String,
      required: [true, "District is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Locality address is required"],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location name is required"],
      trim: true,
    },
    inletTds: {
      type: String,
      required: [true, "Inlet TDS is required"],
      trim: true,
    },
    response: {
      type: String,
      required: [true, "Response time is required"],
      trim: true,
    },
    technician: {
      type: String,
      required: [true, "Technician name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    availableService: {
      type: String,
      required: [true, "Available service is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ServiceArea", serviceAreaSchema);
