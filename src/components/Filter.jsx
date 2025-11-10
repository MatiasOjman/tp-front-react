import React from 'react';
import '../styles/filter.css';

const Filter = ({ onFilter }) => {
  return (
    <div className="filter">
      <button onClick={() => onFilter('all')}>Todos</button>
      <button onClick={() => onFilter("men's clothing")}>Hombres</button>
      <button onClick={() => onFilter("women's clothing")}>Mujeres</button>
      <button onClick={() => onFilter("jewelery")}>Joyería</button>
      <button onClick={() => onFilter("electronics")}>Electrónica</button>
    </div>
  );
};

export default Filter;
