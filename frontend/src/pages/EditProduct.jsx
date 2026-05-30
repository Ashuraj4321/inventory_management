import React from 'react';
import { useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';

const EditProduct = () => {
  const { id } = useParams();
  return <ProductForm isEditMode={true} productId={id} />;
};

export default EditProduct;