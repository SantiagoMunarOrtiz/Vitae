import React from 'react';
import { AiFillInstagram, AiOutlineTwitter } from 'react-icons/ai';

const Footer = () => {
  return (
    <div className="footer-container">
      <p>2024 VIDECOL All rights reserved</p>
      <p className="icons">
        <a href="https://www.instagram.com/videcolproductosecologicos/" target="_blank" rel="noopener noreferrer">
          <AiFillInstagram />
        </a>
        <a href="/" target="_blank" rel="noopener noreferrer">
          <AiOutlineTwitter />
        </a>
      </p>
    </div>
  );
};

export default Footer;
