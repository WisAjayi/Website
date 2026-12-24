import React, { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';
import './css/Navbar.css';


const Navbar = () => {
const [isSticky, setIsSticky] = useState(false);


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
   
    <nav className={`${isSticky ? 'navbar sticky' : 'navbar'}`}>

      <div className="logo">
        <span className="logo-text">Wisdom Ajayi's Website</span>
      </div>
      <ul className="nav-menu">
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
