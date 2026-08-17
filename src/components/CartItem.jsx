import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity, clearCart } from '../redux/CartSlice';

function CartItem() {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalPrice } = useSelector((state) => state.cart);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    dispatch(updateQuantity({ id, quantity: newQuantity }));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeItem(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    alert('🛒 Próximamente: Funcionalidad de pago en desarrollo. ¡Gracias por tu compra!');
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>🛒 Tu carrito está vacío</h2>
        <p>¡Explora nuestras plantas y encuentra la perfecta para ti!</p>
        <button 
          className="btn-start" 
          onClick={() => window.location.href = '/products'}
        >
          Ver Plantas
        </button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>🛒 Tu Carrito de Compras</h1>
      
      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <div className="cart-item-info">
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>${item.price.toFixed(2)} c/u</p>
            </div>
          </div>
          
          <div className="cart-item-controls">
            <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>➖</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>➕</button>
            <p className="item-total">${(item.price * item.quantity).toFixed(2)}</p>
            <button className="btn-delete" onClick={() => handleRemoveItem(item.id)}>🗑️ Eliminar</button>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <div>
          <p>Total de productos: <strong>{totalQuantity}</strong></p>
          <p>Total a pagar: <strong>${totalPrice.toFixed(2)}</strong></p>
        </div>
        <div className="cart-actions">
          <button className="btn-secondary" onClick={() => window.location.href = '/products'}>
            🛍️ Seguir Comprando
          </button>
          <button className="btn-checkout" onClick={handleCheckout}>
            💳 Pagar (Próximamente)
          </button>
          <button className="btn-clear" onClick={handleClearCart}>🗑️ Vaciar Carrito</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;