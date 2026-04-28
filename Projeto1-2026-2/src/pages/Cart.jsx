import React from 'react';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, Euro } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container empty-cart fade-in">
        <ShoppingBag size={80} className="empty-icon" />
        <h2>O teu carrinho está vazio</h2>
        <p>Parece que ainda não encontraste a tua próxima aventura.</p>
        <Link to="/" className="btn btn-primary">Explorar Experiências</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="container cart-page"
    >
      <h1 className="page-title">O Teu Carrinho</h1>
      
      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item glass">
              <div className="item-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="item-details">
                <div className="item-header">
                  <h3>{item.title}</h3>
                  <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                    <Trash2 size={18} />
                  </button>
                </div>
                <p className="item-category">{item.category}</p>
                
                <div className="item-footer">
                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item.id, -1)} disabled={item.quantity <= 1}>
                      <Minus size={16} />
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="item-price">
                    <Euro size={16} />
                    {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <button className="btn-text" onClick={clearCart}>Limpar Carrinho</button>
        </div>

        <aside className="order-summary-sidebar">
          <div className="summary-card glass">
            <h3>Resumo do Pedido</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Taxa de Reserva</span>
              <span className="free">GRÁTIS</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            
            <button 
              className="btn btn-primary checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Finalizar Pedido
              <ArrowRight size={18} />
            </button>
            
            <Link to="/" className="continue-shopping">
              Continuar a Comprar
            </Link>
          </div>
        </aside>
      </div>
    </motion.div>
  );
};

export default Cart;
