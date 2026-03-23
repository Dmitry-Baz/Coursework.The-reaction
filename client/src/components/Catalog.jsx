// src/components/Catalog.js
import React, { useState, useEffect, useCallback } from 'react';
import ProductCard from './ProductCard';
import Categories from './Categories';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';

const Catalog = ({ initialSearch = '' }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const limit = 6;

  const fetchProducts = useCallback(async (reset = true) => {
    try {
      if (reset) {
        setLoading(true);
        setOffset(0);
      } else {
        setLoadingMore(true);
      }
      
      setError(null);
      
      let url = `${API_URL}/api/items?limit=${limit}&offset=${reset ? 0 : offset}`;
      
      if (selectedCategory) {
        url += `&categoryId=${selectedCategory}`;
      }
      
      if (searchQuery) {
        url += `&q=${encodeURIComponent(searchQuery)}`;
      }
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (reset) {
        setProducts(data);
        setOffset(limit);
        setHasMore(data.length === limit);
      } else {
        setProducts(prev => [...prev, ...data]);
        setOffset(prev => prev + limit);
        setHasMore(data.length === limit);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [selectedCategory, searchQuery, offset, limit]);

  useEffect(() => {
    fetchProducts(true);
  }, [selectedCategory, searchQuery]);

  const handleLoadMore = () => {
    if (!loadingMore && hasMore) {
      fetchProducts(false);
    }
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  if (loading && products.length === 0) {
    return (
      <section className="catalog">
        <h2 className="text-center">Каталог</h2>
        <div className="preloader">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </section>
    );
  }

  return (
    <section className="catalog">
      <h2 className="text-center">Каталог</h2>
      <Categories 
        selectedCategory={selectedCategory} 
        onCategoryChange={handleCategoryChange}
      />
      <form className="catalog-search-form form-inline" onSubmit={(e) => {
        e.preventDefault();
        const input = e.target.querySelector('input');
        handleSearch(input.value);
      }}>
        <input 
          className="form-control" 
          placeholder="Поиск" 
          defaultValue={searchQuery}
        />
      </form>
      
      {error && (
        <div className="alert alert-danger">
          Ошибка загрузки: {error}
          <button 
            className="btn btn-outline-danger btn-sm ml-3"
            onClick={() => fetchProducts(true)}
          >
            Повторить
          </button>
        </div>
      )}
      
      {products.length === 0 && !error && !loading && (
        <div className="text-center">
          <p>Товары не найдены</p>
        </div>
      )}
      
      <div className="row">
        {products.map(product => (
          <div key={product.id} className="col-4">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      
      {hasMore && products.length > 0 && (
        <div className="text-center">
          {loadingMore && (
            <div className="preloader">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}
          <button 
            className="btn btn-outline-primary"
            onClick={handleLoadMore}
            disabled={loadingMore}
          >
            Загрузить ещё
          </button>
        </div>
      )}
    </section>
  );
};

export default Catalog;