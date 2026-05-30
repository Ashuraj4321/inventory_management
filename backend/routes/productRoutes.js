const express = require('express');
const router = express.Router();
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { upload } = require('../config/cloudinary');

// 1. Base Collection Routes
router.route('/')
  .get(getProducts)
  .post(upload.single('image'), createProduct);

// 2. Specific Document Routes (Must accept multipart form for PUT)
router.route('/:id')
  .get(getProductById)
  .put(upload.single('image'), updateProduct) // Ensure this middleware is active here!
  .delete(deleteProduct);

module.exports = router;