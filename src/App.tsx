import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './styles.css';
import AboutUs from './components/AboutUs';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const totalItems = useSelector((state) => state.cart.totalQuantity);

  // ===== PÁGINA DE INICIO =====
  if (currentPage === 'home') {
    return (
      <div className="home-page">
        <nav className="navbar">
          <span className="nav-brand">🌿 Paradise Nursery</span>
          <div className="nav-links">
            <button 
              className={currentPage === 'home' ? 'active' : ''} 
              onClick={() => setCurrentPage('home')}
            >
              Inicio
            </button>
            <button onClick={() => setCurrentPage('products')}>
              Productos
            </button>
            <button onClick={() => setCurrentPage('cart')}>
              🛒 Carrito {totalItems > 0 && <span className="badge">{totalItems}</span>}
            </button>
          </div>
        </nav>

        <div className="hero-section">
          <div className="hero-container">
            <h1>🌱 Paradise Nursery</h1>
            <p className="subtitle">Encuentra la planta perfecta para tu hogar</p>
            <p>
              Descubre nuestra colección de plantas de interior cuidadosamente seleccionadas
              para alegrar tu espacio y mejorar tu bienestar.
            </p>
            <button className="btn-start" onClick={() => setCurrentPage('products')}>
              Comenzar
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===== PÁGINA DE PRODUCTOS =====
  if (currentPage === 'products') {
    return (
      <div className="app">
        <nav className="navbar">
          <span className="nav-brand">🌿 Paradise Nursery</span>
          <div className="nav-links">
            <button onClick={() => setCurrentPage('home')}>Inicio</button>
            <button className="active" onClick={() => setCurrentPage('products')}>
              Productos
            </button>
            <button onClick={() => setCurrentPage('cart')}>
              🛒 Carrito {totalItems > 0 && <span className="badge">{totalItems}</span>}
            </button>
          </div>
        </nav>
        <ProductList />
      </div>
    );
  }

  // ===== PÁGINA DEL CARRITO =====
  if (currentPage === 'cart') {
    return (
      <div className="app">
        <nav className="navbar">
          <span className="nav-brand">🌿 Paradise Nursery</span>
          <div className="nav-links">
            <button onClick={() => setCurrentPage('home')}>Inicio</button>
            <button onClick={() => setCurrentPage('products')}>Productos</button>
            <button className="active" onClick={() => setCurrentPage('cart')}>
              🛒 Carrito {totalItems > 0 && <span className="badge">{totalItems}</span>}
            </button>
          </div>
        </nav>
        <CartItem />
      </div>
    );
  }

  return null;
}

export default App;