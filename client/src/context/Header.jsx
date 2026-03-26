// src/components/Header.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';



// Добавьте в начало файла
import logoImg from '../img/header-logo.png'; // или '../assets/header-logo.png'



const Header = () => {
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog.html?search=${encodeURIComponent(searchQuery)}`);
      setSearchVisible(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="container">
      <div className="row">
        <div className="col">
          <nav className="navbar navbar-expand-sm navbar-light bg-light">
            <Link className="navbar-brand" to="/">
              
              <img src={logoImg} alt="Bosa Noga" />
              
            </Link>

            <div className="collapse navbar-collapse" id="navbarMain">
              <ul className="navbar-nav mr-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/">Главная</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/catalog.html">Каталог</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about.html">О магазине</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/contacts.html">Контакты</Link>
                </li>
              </ul>
              <div>
                <div className="header-controls-pics">
                  <div 
                    data-id="search-expander" 
                    className="header-controls-pic header-controls-search"
                    onClick={() => setSearchVisible(!searchVisible)}
                  ></div>
                  <Link to="/cart.html" className="header-controls-pic header-controls-cart">
                    {cartCount > 0 && (
                      <div className="header-controls-cart-full">{cartCount}</div>
                    )}
                    <div className="header-controls-cart-menu"></div>
                  </Link>
                </div>
                <form 
                  data-id="search-form" 
                  className={`header-controls-search-form form-inline ${!searchVisible ? 'invisible' : ''}`}
                  onSubmit={handleSearch}
                >
                  <input 
                    className="form-control" 
                    placeholder="Поиск"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </form>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;