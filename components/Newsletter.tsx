'use client';

import React from 'react';

const Newsletter = () => {
  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <h3>Suscríbete a nuestro boletín</h3>
        <p>Recibe las últimas noticias y ofertas exclusivas directamente en tu correo.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Tu correo electrónico" 
            className="newsletter-input"
            required 
          />
          <button type="submit" className="newsletter-button">
            Suscribirse
          </button>
        </form>
      </div>
    </div>
  );
};

export default Newsletter;
