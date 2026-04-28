import React from 'react';
//import { Compass, Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* <div className="footer-brand">
          <div className="logo">
            <Compass className="icon-primary" />
            <span>Roteiros</span>
          </div>
          <p>Madeira aguarda pela tua história. Descobre os segredos mais bem guardados da Pérola do Atlântico.</p>
          <div className="social-links">
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
          </div>
        </div> */}

        <div className="footer-links">
          <h4>Explorar</h4>
          <ul>
            <li><a href="#">Natureza</a></li>
            <li><a href="#">Gastronomia</a></li>
            <li><a href="#">Cultura</a></li>
            <li><a href="#">Aventuras</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Suporte</h4>
          <ul>
            <li><a href="#">Sobre Nós</a></li>
            <li><a href="#">Contacto</a></li>
            <li><a href="#">Termos e Condições</a></li>
            <li><a href="#">Política de Privacidade</a></li>
          </ul>
        </div>

        <div className="footer-subscribe">
          <h4>Newsletter</h4>
          <p>Subscreve para receberes as últimas novidades e ofertas exclusivas.</p>
          <form className="subscribe-form">
            <input type="email" placeholder="O teu email" />
            {/* <button type="submit" className="btn btn-primary"><Mail size={18} /></button> */}
          </form>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; 2026 Roteiro Turístico - Madeira. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
