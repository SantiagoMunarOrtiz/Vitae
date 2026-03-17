'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '../lib/client';
import { formatPrice } from '../lib/utils';
import { Product as ProductType } from '../types';

interface ProductProps {
  product: ProductType;
}

const Product = ({ product }: ProductProps) => {
  // Defensive check for missing product prop
  if (!product) {
    console.warn('Product component received no product prop');
    return null;
  }

  const { image, name, slug, price } = product;

  // Defensive check for missing slug or slug.current
  if (!slug || !slug.current) {
    console.warn('Product slug is missing for:', name || 'Unknown Product');
    return null;
  }

  const imageUrl = image && image[0] && image[0].asset ? urlFor(image[0]).url() : '';

  return (
    <div>
      <Link href={`/product/${slug.current}`}>
        <div className="product-card">
          <Image 
            src={imageUrl}
            width={250}
            height={250}
            className="product-image"
            alt={name || 'Product Image'}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <p className="product-name">{name || 'Product Name'}</p>
          <p className="product-price">{price != null ? formatPrice(price) : 'N/A'}</p>
        </div>
      </Link>
      <style jsx>{`
        .product-card {
          /* Aquí puedes agregar o ajustar los estilos para el producto */
          text-align: center;
        }
      `}</style>
    </div>
  );
}

export default Product;
