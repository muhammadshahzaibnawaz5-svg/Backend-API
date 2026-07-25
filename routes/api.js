const express = require('express');
const router = express.Router();
const { getStatus, getItems, getItemById, createItem } = require('../controllers/apiController');
const { validateCreateItem } = require('../middleware/validation');

router.get('/', getStatus);
router.get('/items', getItems);
router.get('/items/:id', getItemById);
router.post('/items', validateCreateItem, createItem);

module.exports = router;
