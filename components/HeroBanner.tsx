'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '../lib/client';
import { Banner } from '../types';

interface HeroBannerProps {
  heroBanner: Banner;
}

const HeroBanner = ({ heroBanner }: HeroBannerProps) => {
  // Verificación básica para asegurarse de que heroBanner no esté vacío
  if (!heroBanner) return null;

  return (
    <div className="hero-banner-container">
      <div>
        {heroBanner.smallText && <p className="beats-solo">{heroBanner.smallText}</p>}
        {heroBanner.midText && <h3>{heroBanner.midText}</h3>}
        {heroBanner.largeText1 && <h1>{heroBanner.largeText1}</h1>}
        {heroBanner.image && (
          <Image
            src={urlFor(heroBanner.image).url()}
            alt="banner-image"
            className="hero-banner-image"
            width={450}
            height={450}
            priority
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
