import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProduct, getProductById, updateProduct } from '../api/productApi';

const ProductForm = ({ isEditMode = false, productId = null }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', description: '', price: '', category: '', stock: ''
  });
  const [imageFile, setImageFile] = useState(null); // Local state for file binary object
  const [previewUrl, setPreviewUrl] = useState(''); // Visual verification display helper
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode && productId) {
      setLoading(true);
      getProductById(productId)
        .then(res => {
          // Destructure to drop older image parameters from being reassigned directly to text elements
          const { name, description, price, category, stock, imageUrl } = res.data;
          setFormData({ name, description, price, category, stock });
          if (imageUrl) setPreviewUrl(imageUrl);
          setLoading(false);
        })
        .catch(() => {
          setError('Failed to fetch product details.');
          setLoading(false);
        });
    }
  }, [isEditMode, productId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Intercept the file choice event stream
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file)); // Create a quick local URL for the preview thumbnail
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Core property check validations
    if (!formData.name || !formData.description || !formData.price || !formData.category || formData.stock === '') {
      setError('Please fill out all mandatory fields.');
      return;
    }

    // Initialize the FormData constructor
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('price', formData.price);
    data.append('category', formData.category);
    data.append('stock', formData.stock);
    
    // Append the file payload binary if it exists. 
    // 'image' must match the text inside your backend's upload.single('image') middleware
    if (imageFile) {
      data.append('image', imageFile);
    }

    try {
      setLoading(true);
      if (isEditMode) {
        await updateProduct(productId, data);
      } else {
        await createProduct(data);
      }
      setLoading(false);
      navigate('/');
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || 'Error occurred during save operations.');
    }
  };

  if (loading && !formData.name) return <h3>Fetching details...</h3>;

  return (
    <div className="form-container">
      <h2>{isEditMode ? 'Update Existing Product' : 'Add New Product'}</h2>
      {error && <div className="alert alert-error">{error}</div>}
      
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="form-group">
          <label>Product Name *</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Category *</label>
          <input type="text" name="category" className="form-control" value={formData.category} onChange={handleChange} required />
        </div>
        
        <div className="form-group">
          <label>Price ($) *</label>
          <input type="number" step="0.01" name="price" className="form-control" value={formData.price} onChange={handleChange} required min="0" />
        </div>
        
        <div className="form-group">
          <label>Stock Volume *</label>
          <input type="number" name="stock" className="form-control" value={formData.stock} onChange={handleChange} required min="0" />
        </div>
        
        <div className="form-group">
          <label>Product Image File</label>
          <input type="file" accept="image/*" className="form-control" onChange={handleFileChange} />
          {previewUrl && (
            <div style={{ marginTop: '10px' }}>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Image Preview:</p>
              <img src={previewUrl} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #e2e8f0' }} />
            </div>
          )}
        </div>
        
        <div className="form-group">
          <label>Description *</label>
          <textarea name="description" rows="4" className="form-control" value={formData.description} onChange={handleChange} required></textarea>
        </div>
        
        <button type="submit" disabled={loading} className="btn btn-primary style-block">
          {loading ? 'Processing...' : isEditMode ? 'Save Modifications' : 'Create Product'}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;