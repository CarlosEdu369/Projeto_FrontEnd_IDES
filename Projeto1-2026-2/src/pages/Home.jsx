import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';
import ExperienceCard from '../components/ExperienceCard';
import { experiences } from '../data/experiences';
import './Home.css';

const Home = () => {
  const [category, setCategory] = useState('Todas as Categorias');
  const [priceLimit, setPriceLimit] = useState(200);
  const [sortBy, setSortBy] = useState('Nome');
  
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q')?.toLowerCase() || '';

  const filteredExperiences = useMemo(() => {
    return experiences
      .filter(exp => {
        const matchesCategory = category === 'Todas as Categorias' || exp.category === category;
        const matchesPrice = exp.price <= priceLimit;
        const matchesQuery = exp.title.toLowerCase().includes(query) || exp.description.toLowerCase().includes(query);
        return matchesCategory && matchesPrice && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'Preço: Baixo para Alto') return a.price - b.price;
        if (sortBy === 'Preço: Alto para Baixo') return b.price - a.price;
        return a.title.localeCompare(b.title);
      });
  }, [category, priceLimit, sortBy, query]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="home-page"
    >
      <section className="hero">
        <div className="container hero-content">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            A Madeira aguarda pela <span className="highlight">tua história</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Entra num mundo onde o Atlântico encontra a eterna Primavera.
          </motion.p>
        </div>
      </section>

      <section className="filters-section">
        <div className="container">
          <div className="filter-bar glass">
            <div className="filter-group">
              <label>Categoria</label>
              <div className="select-wrapper">
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option>Todas as Categorias</option>
                  <option>Natureza</option>
                  <option>Gastronomia</option>
                  <option>Cultura</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>

            <div className="filter-group">
              <label>Limite de Preço: <span>€{priceLimit}</span></label>
              <input 
                type="range" 
                min="0" 
                max="200" 
                value={priceLimit} 
                onChange={(e) => setPriceLimit(Number(e.target.value))} 
                className="price-slider"
              />
            </div>

            <div className="filter-group">
              <label>Ordenar por</label>
              <div className="select-wrapper">
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option>Nome</option>
                  <option>Preço: Baixo para Alto</option>
                  <option>Preço: Alto para Baixo</option>
                </select>
                <ChevronDown size={16} />
              </div>
            </div>
            
            <div className="filter-stats">
              <SlidersHorizontal size={18} />
              <span>{filteredExperiences.length} experiências</span>
            </div>
          </div>
        </div>
      </section>

      <section className="experiences-grid container">
        <h2 className="section-title">Experiências {query && `para "${query}"`}</h2>
        <div className="grid">
          {filteredExperiences.length > 0 ? (
            filteredExperiences.map(exp => (
              <ExperienceCard key={exp.id} experience={exp} />
            ))
          ) : (
            <div className="no-results">
              <p>Nenhuma experiência encontrada com os filtros selecionados.</p>
              <button className="btn btn-outline" onClick={() => {setCategory('Todas as Categorias'); setPriceLimit(200);}}>Limpar Filtros</button>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
