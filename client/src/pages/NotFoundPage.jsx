// src/pages/NotFoundPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import Banner from '../components/Banner';

const NotFoundPage = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <Banner />
          <section className="top-sales">
            <h2 className="text-center">Страница не найдена</h2>
            <p className="text-center">
              Извините, такая страница не найдена!
            </p>
            <div className="text-center">
              <Link to="/" className="btn btn-outline-primary">
                Вернуться на главную
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;