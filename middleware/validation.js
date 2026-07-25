const { errorResponse } = require('../utils/helpers');

function validateCreateItem(req, res, next) {
  const { name } = req.body;

  if (name === undefined || name === null) {
    return errorResponse(res, 'Name is required.', 400);
  }
  if (typeof name !== 'string') {
    return errorResponse(res, 'Name must be a string.', 400);
  }
  if (name.trim() === '') {
    return errorResponse(res, 'Name cannot be empty.', 400);
  }

  next();
}

module.exports = { validateCreateItem };
