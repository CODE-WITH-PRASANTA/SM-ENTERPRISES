const mongoose = require("mongoose");

const serviceCardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Area name is required"],
      trim: true,
    },
    pincode: {
      type: String,
      required: [true, "Pincode is required"],
      trim: true,
    },
    state: {
      type: String,
      trim: true,
      default: "Odisha",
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
    technicians: {
      type: String,
      required: [true, "Technicians count is required"],
      trim: true,
    },
    highlight: {
      type: String,
      trim: true,
      default: "TDS test on inspection",
    },
    details: {
      type: String,
      trim: true,
      default: "",
    },
    services: {
      type: [String],
      default: ["RO Installation", "RO Repair", "AMC Service"],
    },
  },
  { _id: true }
);

const serviceAreaSchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: [true, "City name is required"],
      trim: true,
    },
    region: {
      type: String,
      trim: true,
      default: "",
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    cards: {
      type: [serviceCardSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "At least one service area card is required.",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("ServiceArea", serviceAreaSchema);
