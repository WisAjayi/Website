
import React, { useState,useEffect } from 'react';
import './Navbar.css';



const Navbar = () => {
const [isSticky, setIsSticky] = useState(false);


useEffect(() => {
  const handleScroll = () => {
    const isTop = window.scrollY < 0;
    setIsSticky(!isTop);
  };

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
          <a href="/." className="nav-link">Home</a>
        </li>
        <li className="nav-item">
          <a href="./" target='_blank' rel="noreferrer" className="nav-link">About</a>
        </li>
        <li className="nav-item">
          <a href="./" target='_blank' rel="noreferrer" className="nav-link">Articles</a>
        </li>
        <li className="nav-item">
          <a href="./"  target='_blank' rel="noreferrer" className="nav-link">Contacts</a>
        </li>
        <li className="nav-item">
          <a href="https://github.com/WisAjayi" target='_blank' rel="noreferrer" className="nav-link">Github</a>
        </li>
      </ul>
    </nav>
  );
};


export default Navbar;
