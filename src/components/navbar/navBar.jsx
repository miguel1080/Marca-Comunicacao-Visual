import React from 'react';
import './navBar.css';
import Logo from '../../assets/LogoMarca2.svg';

const Navbar = ({ children }) => {
  return (
    <nav className="navbar">
      {/* Lado Esquerdo: Logo Fixo */}
      <div className="navbar-logo">
        <img src= {Logo} alt="logo marca"/>
      </div>

      {/* Lado Direito: Conteúdo Variável */}
      <div className="navbar-actions">
        {children}
      </div>
    </nav>
  );
};

export default Navbar;