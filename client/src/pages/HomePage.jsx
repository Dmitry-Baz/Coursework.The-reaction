// src/pages/HomePage.js
import React from 'react';
import Banner from '../components/Banner';
import TopSales from '../components/TopSales';
import Catalog from '../components/Catalog';

const HomePage = () => {
  return (
    <div className="container">
      <div className="row">
        <div className="col">
          <Banner />
          <TopSales />
          <Catalog />
        </div>
      </div>
    </div>
  );
};

export default HomePage;