import React from 'react';
import { motion } from 'framer-motion';
import { Map, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container" style={{ 
      padding: '10rem 0', 
      textAlign: 'center', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      gap: '2rem' 
    }}>
      <motion.div
        initial={{ rotate: -10, scale: 0.9 }}
        animate={{ rotate: 10, scale: 1 }}
        transition={{ repeat: Infinity, repeatType: 'reverse', duration: 2 }}
      >
        <Map size={100} color="var(--border)" />
      </motion.div>
      <h1 style={{ fontSize: '4rem' }}>404</h1>
      <h2>Parece que te perdeste no trilho...</h2>
      <p style={{ color: 'var(--text-muted)', maxWidth: '500px' }}>
        A página que procuras não existe ou foi movida para um novo desfiladeiro.
      </p>
      <Link to="/" className="btn btn-primary">
        <Home size={18} />
        Voltar ao Início
      </Link>
    </div>
  );
};

export default NotFound;
