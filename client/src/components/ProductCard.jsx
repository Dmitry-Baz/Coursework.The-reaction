// src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="card catalog-item-card">
      <img 
        src={product.images?.[0] || '/img/products/placeholder.jpg'} 
        className="card-img-top img-fluid" 
        alt={product.title}
      />
      <div className="card-body">
        <p className="card-text">{product.title}</p>
        <p className="card-text">{product.price.toLocaleString()} руб.</p>
        <Link to={`/products/${product.id}.html`} className="btn btn-outline-primary">
          Заказать
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;