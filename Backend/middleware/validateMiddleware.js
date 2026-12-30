const { validationResult } = require("express-validator");
const { sendError } = require("../utils/apiResponse");

const validateRequest = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) {
    return next();
  }

  const errors = result.array().map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  return sendError(res, 400, "Validation failed.", errors);
};

module.exports = {
  validateRequest,
};
