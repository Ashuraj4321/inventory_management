import React from 'react';
import ProductList from '../components/ProductList';

const Home = () => {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Product Inventory Dashboard</h1>
      <ProductList />
    </div>
  );
};

export default Home;