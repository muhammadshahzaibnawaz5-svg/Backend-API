const store = require('../data/store');
const { successResponse, errorResponse } = require('../utils/helpers');

function getStatus(req, res) {
  try {
    successResponse(res, null, 'API is running');
  } catch (err) {
    errorResponse(res, 'Internal Server Error', 500);
  }
}

function getItems(req, res) {
  try {
    const items = store.getAll();
    successResponse(res, items);
  } catch (err) {
    errorResponse(res, 'Internal Server Error', 500);
  }
}

function getItemById(req, res) {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return errorResponse(res, 'Invalid item ID', 400);
    }
    const item = store.getById(id);
    if (!item) {
      return errorResponse(res, 'Item not found', 404);
    }
    successResponse(res, item);
  } catch (err) {
    errorResponse(res, 'Internal Server Error', 500);
  }
}

function createItem(req, res) {
  try {
    const item = store.create(req.body.name);
    successResponse(res, item, 'Item created successfully', 201);
  } catch (err) {
    errorResponse(res, 'Internal Server Error', 500);
  }
}

module.exports = { getStatus, getItems, getItemById, createItem };
