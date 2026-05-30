const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Product name is required'], trim: true },
    description: { type: String, required: [true, 'Description is required'] },
    price: { type: Number, required: [true, 'Price is required'], min: [0, 'Price cannot be negative'] },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    stock: { type: Number, required: [true, 'Stock is required'], min: [0, 'Stock cannot be negative'], default: 0 },
    imageUrl: { type: String, default: 'https://via.placeholder.com/150' },
    cloudinaryId: { type: String } // Keeps track of Cloudinary file key for easy removal
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);