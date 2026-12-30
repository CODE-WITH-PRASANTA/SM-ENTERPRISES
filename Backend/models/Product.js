const mongoose = require("mongoose");
const { createSlug } = require("../utils/apiResponse");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
    },
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
    },
    categorySlug: {
      type: String,
      trim: true,
      lowercase: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    discountPercent: {
      type: Number,
      default: 0,
      min: [0, "Discount percent cannot be negative"],
      max: [100, "Discount percent cannot exceed 100"],
    },
    finalPrice: {
      type: Number,
      min: [0, "Final price cannot be negative"],
    },
    mrp: {
      type: Number,
      min: [0, "MRP cannot be negative"],
    },
    quantity: {
      type: Number,
      default: 0,
      min: [0, "Quantity cannot be negative"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    specifications: {
      power: { type: String, trim: true, default: "" },
      capacity: { type: String, trim: true, default: "" },
      technology: { type: String, trim: true, default: "" },
      warranty: { type: String, trim: true, default: "" },
      mounting: { type: String, trim: true, default: "" },
    },
    images: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    ratingCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

productSchema.pre("validate", function (next) {
  if (this.category) {
    this.categorySlug = createSlug(this.category);
  }
  const price = Number(this.price) || 0;
  const percent = Math.min(Math.max(Number(this.discountPercent) || 0, 0), 100);
  if (this.finalPrice === undefined || this.finalPrice === null) {
    this.finalPrice = Number((price - (price * percent) / 100).toFixed(2));
  }
  if (this.mrp === undefined || this.mrp === null) {
    this.mrp = price;
  }
  next();
});

module.exports = mongoose.model("Product", productSchema);
