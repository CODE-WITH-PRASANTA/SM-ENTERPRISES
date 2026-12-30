const mongoose = require("mongoose");
const Category = require("../models/Category");
const Product = require("../models/Product");
const { createSlug, sendSuccess } = require("../utils/apiResponse");
const { toPublicUploadUrl, deleteUploadedFile } = require("../utils/fileHelper");

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
const getCategories = async (req, res, next) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { slug: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const categories = await Category.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Categories fetched successfully.", categories);
  } catch (error) {
    next(error);
  }
};

// @desc    Get category by ID or slug
// @route   GET /api/categories/:id
// @access  Public
const getCategoryById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const query = mongoose.isValidObjectId(id) ? { _id: id } : { slug: id.toLowerCase() };
    const category = await Category.findOne(query);

    if (!category) {
      res.status(404);
      throw new Error("Category not found.");
    }

    return sendSuccess(res, 200, "Category fetched successfully.", category);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new category
// @route   POST /api/categories
// @access  Private (Admin)
const createCategory = async (req, res, next) => {
  try {
    const { name, slug, image, description, status } = req.body;
    const resolvedSlug = createSlug(slug || name);

    const existing = await Category.findOne({ slug: resolvedSlug });
    if (existing) {
      res.status(409);
      throw new Error(`Category with slug '${resolvedSlug}' already exists.`);
    }

    const productCount = await Product.countDocuments({ categorySlug: resolvedSlug });

    const uploadedImage = req.file
      ? toPublicUploadUrl("categories", req.file.filename)
      : image || "";

    const category = await Category.create({
      name,
      slug: resolvedSlug,
      image: uploadedImage,
      description: description || "",
      status: status || "Active",
      productCount,
    });

    return sendSuccess(res, 201, "Category created successfully.", category);
  } catch (error) {
    next(error);
  }
};

// @desc    Update category
// @route   PUT /api/categories/:id
// @access  Private (Admin)
const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404);
      throw new Error("Category not found.");
    }

    const { name, slug, image, description, status } = req.body;
    if (name !== undefined) category.name = name;
    if (slug !== undefined) category.slug = createSlug(slug);
    if (req.file) {
      deleteUploadedFile(category.image);
      category.image = toPublicUploadUrl("categories", req.file.filename);
    } else if (image !== undefined) {
      if (image !== category.image) deleteUploadedFile(category.image);
      category.image = image;
    }
    if (description !== undefined) category.description = description;
    if (status !== undefined) category.status = status;

    category.productCount = await Product.countDocuments({
      categorySlug: category.slug,
    });

    const updated = await category.save();
    return sendSuccess(res, 200, "Category updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle / update category publish status
// @route   PATCH /api/categories/:id/status
// @access  Public (ready for Admin auth when login UI is added)
const updateCategoryStatus = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404);
      throw new Error("Category not found.");
    }

    const nextStatus =
      req.body.status === "Active" || req.body.status === "Inactive"
        ? req.body.status
        : category.status === "Active"
        ? "Inactive"
        : "Active";

    category.status = nextStatus;
    const updated = await category.save();

    return sendSuccess(
      res,
      200,
      nextStatus === "Active" ? "Category published." : "Category unpublished.",
      updated
    );
  } catch (error) {
    next(error);
  }
};

// @desc    Delete category
// @route   DELETE /api/categories/:id
// @access  Private (Admin)
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) {
      res.status(404);
      throw new Error("Category not found.");
    }

    const oldImage = category.image;
    await category.deleteOne();
    deleteUploadedFile(oldImage);
    return sendSuccess(res, 200, "Category deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  updateCategoryStatus,
  deleteCategory,
};
