import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const { cart, subtotal, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!e.target.checkValidity()) return;
    setIsOrdered(true);
  };

  const handleFinish = () => {
    clearCart();
    navigate('/');
  };

  if (cart.length === 0 && !isOrdered) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container checkout-page">
      <Link to="/cart" className="back-link">
        <ArrowLeft size={18} />
        Voltar para o carrinho
      </Link>
      
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <section className="checkout-section glass">
            <div className="section-header">
              <Truck size={24} className="icon-primary" />
              <h2>Informações de Envio</h2>
            </div>
            <div className="form-grid">
              <div className="form-group">
                <label>Primeiro Nome</label>
                <input id="firstName" type="text" placeholder="João" required />
              </div>
              <div className="form-group">
                <label>Apelido</label>
                <input id="lastName" type="text" placeholder="Silva" required />
              </div>
              <div className="form-group full">
                <label>Morada</label>
                <input id="address" type="text" placeholder="Rua da Autonomia, 123" required />
              </div>
              <div className="form-group">
                <label>Cidade</label>
                <input id="city" type="text" placeholder="Funchal" required />
              </div>
              <div className="form-group">
                <label>Código Postal</label>
                <input id="zip" type="text" placeholder="9000-000" required pattern="[0-9]{4}-[0-9]{3}" />
              </div>
              <div className="form-group full">
                <label>Telemóvel</label>
                <input id="phone" type="tel" placeholder="+351 900 000 000" required />
              </div>
            </div>
          </section>

          <section className="checkout-section glass">
            <div className="section-header">
              <CreditCard size={24} className="icon-primary" />
              <h2>Informações de Pagamento</h2>
            </div>
            <div className="form-grid">
              <div className="form-group full">
                <label>Nome no Cartão</label>
                <input id="cardName" type="text" placeholder="JOÃO SILVA" required />
              </div>
              <div className="form-group full">
                <label>Número do Cartão</label>
                <input id="cardNumber" type="text" placeholder="0000 0000 0000 0000" required />
              </div>
              <div className="form-group">
                <label>Validade</label>
                <input id="expiry" type="text" placeholder="MM/AA" required />
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input id="cvv" type="text" placeholder="000" required />
              </div>
            </div>
            <div className="payment-security">
              <ShieldCheck size={16} />
              <span>Pagamento Seguro SSL 256-bit</span>
            </div>
          </section>

          <button id="placeOrderBtn" type="submit" className="btn btn-primary place-order-btn">
            Efetuar Reserva
          </button>
        </form>

        <aside className="checkout-summary order-summary-sidebar">
          <div className="summary-card glass">
            <h3>O Teu Pedido</h3>
            <div className="checkout-items">
              {cart.map(item => (
                <div key={item.id} className="checkout-item order-item">
                  <div className="checkout-item-info">
                    <span className="qty">{item.quantity}x</span>
                    <span className="title">{item.title}</span>
                  </div>
                  <span className="price">€{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span id="subtotal">€{subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>IVA (23%)</span>
              <span id="tax">€{(subtotal * 0.23).toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total Final</span>
              <span id="total">€{subtotal.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {isOrdered && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="success-modal glass"
              id="orderConfirmation"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
            >
              <CheckCircle2 size={80} className="success-icon" />
              <h2>Reserva Confirmada!</h2>
              <p>Obrigado por escolheres a Roteiros. Enviámos um email de confirmação com todos os detalhes da tua aventura.</p>
              <div className="order-number" id="orderId">ID do Pedido: #MAD-{Math.floor(Math.random() * 900000 + 100000)}</div>
              <button className="btn btn-primary" onClick={handleFinish}>Continuar a Explorar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Checkout;
