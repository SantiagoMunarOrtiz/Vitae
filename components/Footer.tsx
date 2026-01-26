import React from 'react';
import { AiFillInstagram, AiOutlineTwitter } from 'react-icons/ai';

const Footer = () => {
  return (
    <div className="text-[#324d67] text-center mt-5 py-[30px] px-[10px] font-bold flex flex-col items-center gap-[10px] justify-center">
      <p>2024 VIDECOL All rights reserved</p>
      <p className="text-[30px] flex gap-[10px]">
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
