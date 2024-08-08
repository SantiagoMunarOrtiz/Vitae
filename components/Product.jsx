import React from 'react';
import Link from 'next/link';
import { urlFor } from '../lib/client';

const Product = ({ product: { image, name, slug, price } }) => {
  if (!slug || !slug.current) {
    console.warn('Product slug is missing:', name);
    return null;
  }

  const imageUrl = image && image[0] && image[0].asset ? urlFor(image[0]).url() : '/path-to-placeholder-image.jpg';

  return (
    <div>
      <Link href={`/product/${slug.current}`}>
        <div className="product-card">
          <img 
            src={imageUrl}
            width={250}
            height={250}
            className="product-image"
            alt={name || 'Product Image'}
          />
          <p className="product-name">{name || 'Product Name'}</p>
          <p className="product-price">${price != null ? price : 'N/A'}</p>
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
