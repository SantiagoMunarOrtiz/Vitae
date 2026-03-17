import React from 'react';
import { BsWhatsapp } from 'react-icons/bs';

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/573155894782" // Replace with actual number
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.6)] transition-all duration-300 flex items-center justify-center animate-bounce-slow cursor-pointer"
      title="Chat en WhatsApp"
      style={{
        zIndex: 2147483647, // Max z-index to ensure visibility
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      }}
    >
      <BsWhatsapp className="text-[35px]" />
    </a>
  );
};

export default WhatsAppButton;
