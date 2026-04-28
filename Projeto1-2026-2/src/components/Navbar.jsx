import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, ShoppingCart, User, Search, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { totalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?q=${searchQuery}`);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="navbar glass">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <Compass className="icon-primary" />
          <span>Roteiros</span>
        </Link>

        {/* Desktop Search */}
        <form className="search-bar" onSubmit={handleSearch}>
          <input 
            type="text" 
            placeholder="Pesquisar experiências..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn">
            <Search size={18} />
          </button>
        </form>

        <div className="nav-actions">
          <Link to="/auth" className="nav-link hide-mobile">
            <User size={20} />
            <span>Entrar</span>
          </Link>
          <Link to="/cart" className="cart-badge">
            <ShoppingCart size={22} />
            {totalItems > 0 && <span className="badge">{totalItems}</span>}
          </Link>
          <button className="menu-toggle show-mobile" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu glass fade-in">
          <form className="mobile-search" onSubmit={handleSearch}>
            <input 
              type="text" 
              placeholder="Pesquisar..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
          <Link to="/auth" onClick={() => setIsMenuOpen(false)}>Login / Sign Up</Link>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Início</Link>
          <Link to="/cart" onClick={() => setIsMenuOpen(false)}>Carrinho</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
