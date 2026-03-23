// src/components/Categories.js
import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';

const Categories = ({ selectedCategory, onCategoryChange }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/api/categories`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setCategories([{ id: null, title: 'Все' }, ...data]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ul className="catalog-categories nav justify-content-center">
        <li className="nav-item">
          <span className="nav-link">Загрузка...</span>
        </li>
      </ul>
    );
  }

  if (error) {
    return null;
  }

  return (
    <ul className="catalog-categories nav justify-content-center">
      {categories.map(category => (
        <li key={category.id || 'all'} className="nav-item">
          <a 
            className={`nav-link ${selectedCategory === category.id ? 'active' : ''}`}
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onCategoryChange(category.id);
            }}
          >
            {category.title}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default Categories;