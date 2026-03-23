// src/pages/ProductPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}/api/items/${id}`);
      
      if (response.status === 404) {
        navigate('/404.html');
        return;
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setProduct(data);
      
      if (data.sizes && data.sizes.length > 0) {
        setSelectedSize(data.sizes[0]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Пожалуйста, выберите размер');
      return;
    }
    addToCart(product, selectedSize, quantity);
    alert('Товар добавлен в корзину');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="preloader">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="alert alert-danger">
              Ошибка загрузки: {error}
              <button 
                className="btn btn-outline-danger btn-sm ml-3"
                onClick={fetchProduct}
              >
                Повторить
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <div className="banner">
            <img src="/img/banner.jpg" className="img-fluid" alt="К весне готовы!" />
            <h2 className="banner-header">К весне готовы!</h2>
          </div>

          <section className="catalog-item">
            <h2 className="text-center">{product.title}</h2>
            <div className="row">
              <div className="col-5">
                <img 
                  src={product.images?.[0] || '/img/products/placeholder.jpg'}
                  className="img-fluid" 
                  alt={product.title}
                />
              </div>
              <div className="col-7">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <td>Артикул</td>
                      <td>{product.sku || product.id}</td>
                    </tr>
                    <tr>
                      <td>Производитель</td>
                      <td>{product.brand || 'PAUL ANDREW'}</td>
                    </tr>
                    <tr>
                      <td>Цвет</td>
                      <td>{product.color || 'Чёрный'}</td>
                    </tr>
                    <tr>
                      <td>Материалы</td>
                      <td>{product.material || 'Кожа'}</td>
                    </tr>
                    <tr>
                      <td>Сезон</td>
                      <td>{product.season || 'Лето'}</td>
                    </tr>
                    <tr>
                      <td>Повод</td>
                      <td>{product.occasion || 'Прогулка'}</td>
                    </tr>
                  </tbody>
                </table>
                <div className="text-center">
                  <p>
                    Размеры в наличии:{' '}
                    {product.sizes?.map(size => (
                      <span 
                        key={size}
                        className={`catalog-item-size ${selectedSize === size ? 'selected' : ''}`}
                        onClick={() => setSelectedSize(size)}
                        style={{ cursor: 'pointer' }}
                      >
                        {size}
                      </span>
                    ))}
                  </p>
                  <p>
                    Количество:{' '}
                    <span className="btn-group btn-group-sm pl-2">
                      <button 
                        className="btn btn-secondary"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      >
                        -
                      </button>
                      <span className="btn btn-outline-primary">{quantity}</span>
                      <button 
                        className="btn btn-secondary"
                        onClick={() => setQuantity(quantity + 1)}
                      >
                        +
                      </button>
                    </span>
                  </p>
                </div>
                <button 
                  className="btn btn-danger btn-block btn-lg"
                  onClick={handleAddToCart}
                >
                  В корзину
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;