import React from 'react'
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <h1>REACT</h1>

      <nav className="navbar">
        <ul>
          <li><a href="#">Inicio</a></li>
          <li><a href="#">Servicios</a></li>
          <li><a href="#">Contacto</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
