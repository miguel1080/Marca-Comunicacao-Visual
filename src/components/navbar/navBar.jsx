import React from "react";
import { Link } from "react-router-dom";
import "./navBar.css";
import Logo from "../../assets/LogoMarca2.svg";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={Logo} alt="logo marca" />
      </div>

      <div className="navbar-actions">
        <Link to="/home" className="nav-btn">
          Início
        </Link>

        <Link to="/printing" className="nav-btn">
          Impressão
        </Link>

        <Link to="/contato" className="nav-btn">
          Contato
        </Link>

        <Link to="/" className="nav-btn">
          Sair
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
