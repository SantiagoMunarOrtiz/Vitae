import React from 'react';
import Link from 'next/link';
import { urlFor } from '../lib/client';

const HeroBanner = ({ heroBanner }) => {
  // Verificación básica para asegurarse de que heroBanner no esté vacío
  if (!heroBanner) return null;

  return (
    <div className="hero-banner-container">
      <div>
        {heroBanner.smallText && <p className="beats-solo">{heroBanner.smallText}</p>}
        {heroBanner.midText && <h3>{heroBanner.midText}</h3>}
        {heroBanner.largeText1 && <h1>{heroBanner.largeText1}</h1>}
        {heroBanner.image && (
          <img
            src={urlFor(heroBanner.image).url()}
            alt="banner-image"
            className="hero-banner-image"
          />
        )}

        <div>
          {heroBanner.product && (
            <Link href={`/product/${heroBanner.product}`}>
              <button type="button">{heroBanner.buttonText || "Ver Producto"}</button>
            </Link>
          )}
          {heroBanner.desc && (
            <div className="desc">
              <h5>Descripción</h5>
              <p>{heroBanner.desc}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
