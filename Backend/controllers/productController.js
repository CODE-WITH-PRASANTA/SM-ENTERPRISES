const Product = require("../models/Product");
const Category = require("../models/Category");
const { createSlug, sendSuccess } = require("../utils/apiResponse");
const {
  toPublicUploadUrl,
  deleteUploadedFiles,
} = require("../utils/fileHelper");

const parseJsonField = (value, fallback) => {
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  return value !== undefined ? value : fallback;
};

const syncCategoryCount = async (categorySlug) => {
  if (!categorySlug) return;
  const count = await Product.countDocuments({ categorySlug });
  await Category.findOneAndUpdate({ slug: categorySlug }, { productCount: count });
};

// @desc    Get all products with filtering, search & pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const {
      category,
      search,
      status,
      page = 1,
      limit = 50,
      sort = "-createdAt",
    } = req.query;

    const filter = {};

    if (category && category !== "all") {
      const slug = createSlug(category);
      filter.$or = [{ categorySlug: slug }, { category: { $regex: category, $options: "i" } }];
    }

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search) {
      const searchCond = [
        { title: { $regex: search, $options: "i" } },
        { company: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, { $or: searchCond }];
        delete filter.$or;
      } else {
        filter.$or = searchCond;
      }
    }

    const pageNum = Math.max(parseInt(page, 10) || 1, 1);
    const limitNum = Math.min(Math.max(parseInt(limit, 10) || 50, 1), 100);
    const skip = (pageNum - 1) * limitNum;

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sort).skip(skip).limit(limitNum),
      Product.countDocuments(filter),
    ]);

    return sendSuccess(res, 200, "Products fetched successfully.", {
      items: products,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found.");
    }

    return sendSuccess(res, 200, "Product fetched successfully.", product);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new product
// @route   POST /api/products
// @access  Private (Admin)
const createProduct = async (req, res, next) => {
  try {
    const {
      title,
      company,
      category,
      price,
      discountPercent = 0,
      mrp,
      quantity = 0,
      description,
      highlights = [],
      specifications = {},
      images = [],
      rating = 0,
      ratingCount = 0,
      status = "Active",
    } = req.body;

    const numericPrice = Number(price);
    const numericPercent = Math.min(Math.max(Number(discountPercent) || 0, 0), 100);
    const finalPrice = Number((numericPrice - (numericPrice * numericPercent) / 100).toFixed(2));

    const parsedHighlights = parseJsonField(highlights, []);
    const parsedSpecs = parseJsonField(specifications, {});
    const parsedImages = parseJsonField(images, []);
    const uploadedUrls = (req.files || []).map((file) =>
      toPublicUploadUrl("products", file.filename)
    );
    const mergedImages = [
      ...(Array.isArray(parsedImages) ? parsedImages.filter(Boolean) : []),
      ...uploadedUrls,
    ].slice(0, 5);

    const product = await Product.create({
      title,
      company,
      category,
      categorySlug: createSlug(category),
      price: numericPrice,
      discountPercent: numericPercent,
      finalPrice,
      mrp: mrp !== undefined ? Number(mrp) : numericPrice,
      quantity: Number(quantity),
      description,
      highlights: Array.isArray(parsedHighlights)
        ? parsedHighlights.filter(Boolean)
        : [],
      specifications:
        parsedSpecs && typeof parsedSpecs === "object" ? parsedSpecs : {},
      images: mergedImages,
      rating,
      ratingCount,
      status,
    });

    await syncCategoryCount(product.categorySlug);

    return sendSuccess(res, 201, "Product created successfully.", product);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private (Admin)
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found.");
    }

    const oldCategorySlug = product.categorySlug;
    const previousImages = [...(product.images || [])];

    const fields = [
      "title",
      "company",
      "category",
      "price",
      "discountPercent",
      "finalPrice",
      "mrp",
      "quantity",
      "description",
      "rating",
      "ratingCount",
      "status",
    ];

    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    if (req.body.highlights !== undefined) {
      const parsed = parseJsonField(req.body.highlights, []);
      product.highlights = Array.isArray(parsed) ? parsed.filter(Boolean) : [];
    }

    if (req.body.specifications !== undefined) {
      const parsed = parseJsonField(req.body.specifications, {});
      product.specifications = parsed && typeof parsed === "object" ? parsed : {};
    }

    const uploadedUrls = (req.files || []).map((file) =>
      toPublicUploadUrl("products", file.filename)
    );

    if (req.body.images !== undefined || uploadedUrls.length > 0) {
      const keptImages =
        req.body.images !== undefined
          ? parseJsonField(req.body.images, [])
          : previousImages;
      const merged = [
        ...(Array.isArray(keptImages) ? keptImages.filter(Boolean) : []),
        ...uploadedUrls,
      ].slice(0, 5);
      product.images = merged;

      const removed = previousImages.filter((img) => !merged.includes(img));
      deleteUploadedFiles(removed);
    }

    if (req.body.category !== undefined) {
      product.categorySlug = createSlug(req.body.category);
    }

    if (
      req.body.finalPrice === undefined &&
      (req.body.price !== undefined || req.body.discountPercent !== undefined)
    ) {
      const price = Number(product.price) || 0;
      const percent = Math.min(Math.max(Number(product.discountPercent) || 0, 0), 100);
      product.finalPrice = Number((price - (price * percent) / 100).toFixed(2));
    }

    const updated = await product.save();

    if (oldCategorySlug !== updated.categorySlug) {
      await syncCategoryCount(oldCategorySlug);
    }
    await syncCategoryCount(updated.categorySlug);

    return sendSuccess(res, 200, "Product updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found.");
    }

    const { categorySlug, images } = product;
    await product.deleteOne();
    deleteUploadedFiles(images);
    await syncCategoryCount(categorySlug);

    return sendSuccess(res, 200, "Product deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
