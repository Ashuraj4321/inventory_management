const Product = require('../models/Product');
const { cloudinary } = require('../config/cloudinary');

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find({}).sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a product (Processes file uploads or structural image strings)
// @route   POST /api/products
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, category, stock } = req.body;
    
    let imageUrl = req.body.imageUrl || 'https://via.placeholder.com/150';
    let cloudinaryId = '';

    // If file was uploaded, capture Cloudinary's response coordinates
    if (req.file) {
      imageUrl = req.file.path;
      cloudinaryId = req.file.filename;
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      imageUrl,
      cloudinaryId
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product (Clears previous image storage instances if new file arrives)
// @route   PUT /api/products/:id
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Explicitly destructure req.body to prevent handling raw object issues from FormData
    const { name, description, price, category, stock } = req.body;

    let updateData = {
      name: name || product.name,
      description: description || product.description,
      category: category || product.category,
      // Convert incoming text numbers back into real mathematical data structures
      price: price ? Number(price) : product.price,
      stock: stock !== undefined ? Number(stock) : product.stock
    };

    // If a brand new binary image file arrived via Multer
    if (req.file) {
      // Clean up the old asset from Cloudinary to keep your storage neat
      if (product.cloudinaryId) {
        await cloudinary.uploader.destroy(product.cloudinaryId);
      }
      updateData.imageUrl = req.file.path;
      updateData.cloudinaryId = req.file.filename;
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      updateData, 
      { new: true, runValidators: true }
    );
    
    res.status(200).json(updatedProduct);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product (Wipes out associated Cloudinary remote storage entry concurrently)
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // Erase asset from Cloudinary database bucket if it exists
    if (product.cloudinaryId) {
      await cloudinary.uploader.destroy(product.cloudinaryId);
    }

    await product.deleteOne();
    res.status(200).json({ id: req.params.id, message: 'Product and hosted assets removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };