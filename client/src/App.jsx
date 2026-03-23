// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './context/Header';
import Footer from './context/Footer';
import HomePage from './pages/HomePage';
import Catalog from './components/Catalog';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactsPage from './pages/ContactsPage';
import NotFoundPage from './pages/NotFoundPage';
import './styles/App.css';


function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog.html" element={<Catalog />} />
              <Route path="/products/:id.html" element={<ProductPage />} />
              <Route path="/cart.html" element={<CartPage />} />
              <Route path="/about.html" element={<AboutPage />} />
              <Route path="/contacts.html" element={<ContactsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;