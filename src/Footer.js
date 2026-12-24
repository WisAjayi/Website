
import React, { useContext } from 'react';
import "./css/Main.css"
import { AiFillGithub } from "react-icons/ai";
import { IoMail } from "react-icons/io5";
import { DarkModeContext } from './DarkModeContext';



function Footer() {

    const { isDarkMode } = useContext(DarkModeContext);


    return(
        <div className={`div-container ${isDarkMode ? 'dark-mode' : ''}`}>

        <div className="footer-div">
            <p className="">Copyright © 2023 🥷</p>
        </div>

        <div className="footer-second">
            <p>Find me on </p>
            <ul className="footer-list">
                <li><a href="https://github.com/Maximctrl" target="_blank" rel="noreferrer" aria-label="GitHub"><AiFillGithub size={20} color={isDarkMode ? 'green' : 'black'} /></a></li>
                <li><a href="mailto:wisdomaajayi@gmail.com" aria-label="Email"><IoMail size={20} color={isDarkMode ? 'green' : 'black'} /></a></li>
            </ul>
        </div>

        </div>

    );
};

export default  Footer;