import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProductById, deleteProduct } from '../api/productApi';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getProductById(id)
      .then(res => { setProduct(res.data); setLoading(false); })
      .catch(err => { setError('Product failed to load.'); setLoading(false); });
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(id);
        navigate('/');
      } catch (err) {
        setError('Could not delete product.');
      }
    }
  };

  if (loading) return <h3>Loading details...</h3>;
  if (error) return <div className="alert alert-error">{error}</div>;

  return (
    <div className="detail-layout">
      <div>
        <img src={product.imageUrl} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
      </div>
      <div>
        <span className="product-cat">{product.category}</span>
        <h1 style={{ margin: '10px 0' }}>{product.name}</h1>
        <h2 className="product-price" style={{ fontSize: '2rem' }}>${product.price.toFixed(2)}</h2>
        <p style={{ margin: '20px 0', color: '#475569', fontSize: '1.1rem' }}>{product.description}</p>
        <p style={{ marginBottom: '30px' }}><strong>Availability:</strong> {product.stock > 0 ? `${product.stock} units in stock` : 'Out of Stock'}</p>
        <div style={{ display: 'flex', gap: '15px' }}>
          <Link to={`/edit/${product._id}`} className="btn btn-primary">Edit Product</Link>
          <button onClick={handleDelete} className="btn btn-danger">Delete</button>
          <Link to="/" className="btn btn-secondary">Back</Link>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;