const mongoose = require("mongoose");

const settingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: "global",
    },
    store: {
      storeName: { type: String, trim: true, default: "SM Enterprises" },
      supportEmail: { type: String, trim: true, default: "" },
      supportPhone: { type: String, trim: true, default: "+91 96687 38265" },
      gst: { type: String, trim: true, default: "" },
      currency: { type: String, trim: true, default: "INR" },
      address: { type: String, trim: true, default: "" },
    },
    notifications: {
      newOrder: { type: Boolean, default: true },
      lowStock: { type: Boolean, default: true },
      orderDelivered: { type: Boolean, default: false },
      emailSummary: { type: Boolean, default: false },
    },
    appearance: {
      mode: {
        type: String,
        enum: ["light", "dark", "system"],
        default: "light",
      },
      accent: {
        type: String,
        enum: ["sky", "teal", "indigo", "orange"],
        default: "sky",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Setting", settingSchema);
