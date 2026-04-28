import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, LogIn, UserPlus, ArrowRight } from 'lucide-react';
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page container">
      <div className="auth-container glass">
        <div className="auth-header">
          <div className="auth-toggle">
            <button 
              className={isLogin ? 'active' : ''} 
              onClick={() => setIsLogin(true)}
            >
              Entrar
            </button>
            <button 
              className={!isLogin ? 'active' : ''} 
              onClick={() => setIsLogin(false)}
            >
              Registar
            </button>
            <motion.div 
              className="toggle-glider"
              animate={{ x: isLogin ? 0 : '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isLogin ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="auth-form-wrapper"
            >
              <h2>Bem-vindo de volta!</h2>
              <p>Inicia sessão para acederes aos teus roteiros e reservas.</p>
              
              <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label>Email</label>
                  <div className="input-with-icon">
                    <Mail size={18} />
                    <input type="email" placeholder="nome@exemplo.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Palavra-passe</label>
                  <div className="input-with-icon">
                    <Lock size={18} />
                    <input type="password" placeholder="Digite a sua senha" required />
                  </div>
                </div>
                <div className="form-options">
                  <label className="checkbox-label">
                    <input type="checkbox" /> Lembrar-me
                  </label>
                  <a href="#">Esqueceste-te da senha?</a>
                </div>
                <button type="submit" className="btn btn-primary auth-submit">
                  <LogIn size={18} />
                  Login
                </button>
              </form>

              <div className="demo-box glass">
                <h4>Conta de Demonstração:</h4>
                <p><strong>Email:</strong> demo@madeira.com</p>
                <p><strong>Password:</strong> demo123</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="signup"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="auth-form-wrapper"
            >
              <h2>Cria a tua conta</h2>
              <p>Junta-te a milhares de viajantes e descobre o melhor da Madeira.</p>

              <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                <div className="form-group">
                  <label>Nome Completo</label>
                  <div className="input-with-icon">
                    <User size={18} />
                    <input type="text" placeholder="John Doe" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Endereço de Email</label>
                  <div className="input-with-icon">
                    <Mail size={18} />
                    <input type="email" placeholder="you@example.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Palavra-passe</label>
                  <div className="input-with-icon">
                    <Lock size={18} />
                    <input type="password" placeholder="Cria uma palavra-passe" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Confirmar Palavra-passe</label>
                  <div className="input-with-icon">
                    <Lock size={18} />
                    <input type="password" placeholder="Confirma a tua palavra-passe" required />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary auth-submit">
                  <UserPlus size={18} />
                  Criar Conta
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Auth;
