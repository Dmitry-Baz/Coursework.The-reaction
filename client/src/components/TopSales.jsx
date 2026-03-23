// src/components/TopSales.jsx
import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';

const TopSales = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTopSales();
  }, []);

  const fetchTopSales = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/api/top-sales`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="top-sales">
        <h2 className="text-center">Хиты продаж!</h2>
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="top-sales">
        <h2 className="text-center">Хиты продаж!</h2>
        <div className="alert alert-danger">
          Ошибка загрузки: {error}
          <button 
            className="btn btn-outline-danger btn-sm ml-3"
            onClick={fetchTopSales}
          >
            Повторить
          </button>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="top-sales">
      <h2 className="text-center">Хиты продаж!</h2>
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSales;