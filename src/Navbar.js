import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import './css/Navbar.css';


const Navbar = () => {
const [isSticky, setIsSticky] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);


useEffect(() => {
  const handleScroll = () => {
    setIsSticky(window.scrollY > 0);
  };

  handleScroll();

  window.addEventListener('scroll', handleScroll);

  return () => {
    window.removeEventListener('scroll', handleScroll);
  };
}, []);



  return (
   
    <nav className={`navbar ${isSticky ? 'sticky' : ''} ${menuOpen ? 'menu-open' : ''}`}>

      <div className="logo">
        <span className="logo-text">Wisdom Ajayi's Website</span>
      </div>
      <button
        type="button"
        className="nav-toggle"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="nav-menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
      </button>
      <ul id="nav-menu" className="nav-menu" onClick={() => setMenuOpen(false)}>
        <li className="nav-item">
          <Link to="/" className="nav-link">Home</Link>
        </li>
        <li className="nav-item">
          <Link to="/contacts" target='_blank' rel="noreferrer" className="nav-link">Contacts</Link>
        </li>
        <li className="nav-item">
          <Link to="/articles" target='_blank' rel="noreferrer" className="nav-link">Articles</Link>
        </li>
        <li className="nav-item">
          <Link to="/reading-list" target='_blank' rel="noreferrer" className="nav-link">Reading List</Link>
        </li>
        <li className="nav-item">
          <a href="https://photography.wisdomajayi.com/" target="_blank" rel="noopener noreferrer" className="nav-link">Photography</a>
        </li>
      </ul>
    </nav>




   
  );
};


export default Navbar;
