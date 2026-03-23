// src/pages/CartPage.js
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7070';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart();
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderError, setOrderError] = useState(null);

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    
    if (!phone.trim() || !address.trim()) {
      alert('Пожалуйста, заполните все поля');
      return;
    }
    
    if (!agreed) {
      alert('Пожалуйста, согласитесь с правилами доставки');
      return;
    }
    
    const orderData = {
      owner: {
        phone: phone.trim(),
        address: address.trim()
      },
      items: cartItems.map(item => ({
        id: item.id,
        price: item.price,
        count: item.count
      }))
    };
    
    try {
      setLoading(true);
      setOrderError(null);
      
      const response = await fetch(`${API_URL}/api/order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(orderData)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      setOrderSuccess(true);
      clearCart();
      setPhone('');
      setAddress('');
      setAgreed(false);
      
      setTimeout(() => {
        setOrderSuccess(false);
      }, 3000);
      
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="row">
          <div className="col">
            <div className="banner">
              <img src="/img/banner.jpg" className="img-fluid" alt="К весне готовы!" />
              <h2 className="banner-header">К весне готовы!</h2>
            </div>
            <section className="cart">
              <h2 className="text-center">Корзина</h2>
              <div className="text-center">
                <p>Ваша корзина пуста</p>
                <Link to="/catalog.html" className="btn btn-outline-primary">
                  Перейти в каталог
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <div className="banner">
            <img src="/img/banner.jpg" className="img-fluid" alt="К весне готовы!" />
            <h2 className="banner-header">К весне готовы!</h2>
          </div>
          
          <section className="cart">
            <h2 className="text-center">Корзина</h2>
            
            {orderSuccess && (
              <div className="alert alert-success">
                Заказ успешно оформлен! Спасибо за покупку!
              </div>
            )}
            
            {orderError && (
              <div className="alert alert-danger">
                Ошибка оформления заказа: {orderError}
              </div>
            )}
            
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Название</th>
                  <th scope="col">Размер</th>
                  <th scope="col">Кол-во</th>
                  <th scope="col">Стоимость</th>
                  <th scope="col">Итого</th>
                  <th scope="col">Действия</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={`${item.id}-${item.size}`}>
                    <td scope="row">{index + 1}</td>
                    <td>
                      <Link to={`/products/${item.id}.html`}>
                        {item.title}
                      </Link>
                    </td>
                    <td>{item.size}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.count}
                        onChange={(e) => updateQuantity(item.id, item.size, parseInt(e.target.value) || 1)}
                        style={{ width: '60px' }}
                        className="form-control"
                      />
                    </td>
                    <td>{item.price.toLocaleString()} руб.</td>
                    <td>{(item.price * item.count).toLocaleString()} руб.</td>
                    <td>
                      <button 
                        className="btn btn-outline-danger btn-sm"
                        onClick={() => removeFromCart(item.id, item.size)}
                      >
                        Удалить
                      </button>
                    </td>
                  </tr>
                ))}
                <tr>
                  <td colSpan="5" className="text-right">Общая стоимость</td>
                  <td>{getTotalPrice().toLocaleString()} руб.</td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </section>
          
          <section className="order">
            <h2 className="text-center">Оформить заказ</h2>
            <div className="card" style={{ maxWidth: '30rem', margin: '0 auto' }}>
              <form className="card-body" onSubmit={handleSubmitOrder}>
                <div className="form-group">
                  <label htmlFor="phone">Телефон</label>
                  <input 
                    className="form-control" 
                    id="phone" 
                    placeholder="Ваш телефон"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={loading}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="address">Адрес доставки</label>
                  <input 
                    className="form-control" 
                    id="address" 
                    placeholder="Адрес доставки"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    disabled={loading}
                  />
                </div>
                <div className="form-group form-check">
                  <input 
                    type="checkbox" 
                    className="form-check-input" 
                    id="agreement"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    disabled={loading}
                  />
                  <label className="form-check-label" htmlFor="agreement">
                    Согласен с правилами доставки
                  </label>
                </div>
                <button 
                  type="submit" 
                  className="btn btn-outline-secondary"
                  disabled={loading}
                >
                  {loading ? 'Оформление...' : 'Оформить'}
                </button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default CartPage;