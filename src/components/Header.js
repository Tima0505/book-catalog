import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo">
          Моя Библиотека
        </Link>
        
        <nav className="header__nav">
          <Link 
            to="/" 
            className={location.pathname === '/' ? 'header__link active' : 'header__link'}
          >
            Главная
          </Link>
          <a href="https://github.com/ТВОЙ_НИК/book-catalog" target="_blank" rel="noreferrer" className="header__link">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;