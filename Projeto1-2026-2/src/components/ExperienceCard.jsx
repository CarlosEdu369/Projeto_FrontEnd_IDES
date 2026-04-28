import React from 'react';
import { motion } from 'framer-motion';
import { Users, Euro, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ExperienceCard.css';

const ExperienceCard = ({ experience }) => {
  const { addToCart } = useCart();

  return (
    <motion.div 
      className="experience-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-image">
        <img src={experience.image} alt={experience.description} />
        <span className="category-tag">{experience.category}</span>
      </div>
      
      <div className="card-content">
        <h3>{experience.title}</h3>
        <p className="description">{experience.description}</p>
        
        <div className="card-footer">
          <div className="price-info">
            <span className="price-label">A partir de</span>
            <span className="price-value">
              <Euro size={16} />
              {experience.price.toFixed(2)}
            </span>
          </div>
          
          <div className="vagas-info">
            <Users size={14} />
            <span>{experience.vacancies} vagas</span>
          </div>
        </div>
        
        <button 
          className="btn btn-primary add-btn" 
          onClick={() => addToCart(experience)}
        >
          <Plus size={18} />
          Adicionar
        </button>
      </div>
    </motion.div>
  );
};

export default ExperienceCard;
