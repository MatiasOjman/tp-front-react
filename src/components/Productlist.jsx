import React, { useState, useEffect } from 'react';
import '../styles/product.css';

const ProductList = ({ category }) => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://fakestoreapi.com/products');
        if (!res.ok) throw new Error('Error al obtener los productos');
        const data = await res.json();
        setProducts(data);
        setFiltered(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    if (category === 'all') {
      setFiltered(products);
    } else {
      setFiltered(products.filter(p => p.category === category));
    }
  }, [category, products]);

  if (loading) return <p className="loading">Cargando productos...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="products">
      {filtered.map((p) => (
        <div key={p.id} className="card">
          <img src={p.image} alt={p.title} />
          <h3>{p.title}</h3>
          <p className="price">${p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
