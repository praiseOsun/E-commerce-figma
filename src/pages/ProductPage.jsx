import React from 'react';
import {useParams} from 'react-router-dom';
import Product from '../components/product';
import { products } from '../data/products';

export default function ProductPage() {
  // const { id } = useParams();
  // const product = products.find(p => p.id === Number(id));


  const { id } = useParams();
  const productId = Number(id.split("-")[0]);

  const product = products.find(p => p.id === productId);

  if (!product) {
    return(
      <p className='text-center mt-5'>Product not found</p>
    );
  }

  return <Product product={product} />;
}