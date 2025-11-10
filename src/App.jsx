import React, { useState } from 'react';
import Header from './components/Header';
import Filter from './components/Filter';
import ProductList from './components/Productlist';

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  return (
    <div className="app-container">
      <Header />
      <Filter onFilter={setSelectedCategory} />
      <ProductList category={selectedCategory} />
      <footer className="footer">
        © 2025 Mi Tienda React
      </footer>
    </div>
  );
};

export default App;

