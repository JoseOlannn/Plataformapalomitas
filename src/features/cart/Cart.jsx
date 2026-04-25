import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from './cartSlice';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'react-toastify';

const Cart = ({ onCheckoutClick }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalPrice = useSelector((state) => state.cart.totalPrice);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <section className="glass cart-container">
      <div className="cart-header">
        <h2>Tu Cubeta</h2>
        <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>
          <ShoppingBag size={18} style={{ display: 'inline', verticalAlign: 'text-bottom', marginRight: '4px' }}/>
          {totalQuantity} artículos
        </span>
      </div>

      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>
            Tu cubeta de palomitas está vacía.
          </p>
        ) : (
          cartItems.map((item) => (
            <div key={item.product.id} className="cart-item">
              <div className="cart-item-info">
                <h4>{item.product.name}</h4>
                <div style={{ color: 'var(--primary)', fontWeight: '600' }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
              <div className="cart-item-controls">
                <button 
                  className="qty-btn"
                  onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity - 1 }))}
                >
                  <Minus size={14} />
                </button>
                <span>{item.quantity}</span>
                <button 
                  className="qty-btn"
                  onClick={() => dispatch(updateQuantity({ id: item.product.id, quantity: item.quantity + 1 }))}
                >
                  <Plus size={14} />
                </button>
                <button 
                  className="qty-btn"
                  style={{ background: 'transparent', color: 'var(--accent)', marginLeft: '0.5rem' }}
                  onClick={() => {
                    dispatch(removeFromCart(item.product.id));
                    toast.info(`Se eliminó ${item.product.name} de la cubeta`);
                  }}
                  title="Eliminar Artículo"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Impuestos (8%)</span>
            <span>${(totalPrice * 0.08).toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${(totalPrice * 1.08).toFixed(2)}</span>
          </div>
          <button className="btn-checkout" onClick={onCheckoutClick}>
            Proceder al Pago
          </button>
        </div>
      )}
    </section>
  );
};

export default Cart;
