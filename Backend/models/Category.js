const mongoose = require("mongoose");
const { createSlug } = require("../utils/apiResponse");

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Category name is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    image: {
      type: String,
      trim: true,
      default: "",
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
    productCount: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

categorySchema.pre("validate", function (next) {
  if (!this.slug && this.name) {
    this.slug = createSlug(this.name);
  } else if (this.slug) {
    this.slug = createSlug(this.slug);
  }
  next();
});

module.exports = mongoose.model("Category", categorySchema);
