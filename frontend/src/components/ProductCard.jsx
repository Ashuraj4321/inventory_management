import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="product-card">
      <img src={product.imageUrl} alt={product.name} className="product-img" />
      <div className="product-info">
        <span className="product-cat">{product.category}</span>
        <h3>{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '15px' }}>Stock: {product.stock} units</p>
        <div className="card-actions">
          <Link to={`/product/${product._id}`} className="btn btn-secondary" style={{ flex: 1 }}>View</Link>
          <Link to={`/edit/${product._id}`} className="btn btn-primary" style={{ flex: 1 }}>Edit</Link>
          <button onClick={() => onDelete(product._id)} className="btn btn-danger" style={{ flex: 1 }}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;