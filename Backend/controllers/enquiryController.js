const Enquiry = require("../models/Enquiry");
const { sendSuccess } = require("../utils/apiResponse");

// @desc    Submit contact enquiry
// @route   POST /api/enquiries
// @access  Public
const createEnquiry = async (req, res, next) => {
  try {
    const { name, phone, email, subject, message } = req.body;

    const enquiry = await Enquiry.create({
      name,
      phone,
      email: email || "",
      subject,
      message,
    });

    return sendSuccess(res, 201, "Enquiry submitted successfully.", enquiry);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private (Admin)
const getEnquiries = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { phone: { $regex: search, $options: "i" } },
        { subject: { $regex: search, $options: "i" } },
      ];
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 });
    return sendSuccess(res, 200, "Enquiries fetched successfully.", enquiries);
  } catch (error) {
    next(error);
  }
};

// @desc    Update enquiry status
// @route   PATCH /api/enquiries/:id/status
// @access  Private (Admin)
const updateEnquiryStatus = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      res.status(404);
      throw new Error("Enquiry not found.");
    }

    enquiry.status = req.body.status;
    const updated = await enquiry.save();
    return sendSuccess(res, 200, "Enquiry status updated successfully.", updated);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete enquiry
// @route   DELETE /api/enquiries/:id
// @access  Private (Admin)
const deleteEnquiry = async (req, res, next) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) {
      res.status(404);
      throw new Error("Enquiry not found.");
    }

    await enquiry.deleteOne();
    return sendSuccess(res, 200, "Enquiry deleted successfully.", { id: req.params.id });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEnquiry,
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
};
