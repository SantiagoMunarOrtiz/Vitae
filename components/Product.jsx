import React, { useState } from 'react';
import Link from 'next/link';
import { urlFor } from '../lib/client';

const Product = ({ product: { image, name, slug, price, sizes } }) => {
  const [selectedSize, setSelectedSize] = useState('');

  if (!slug || !slug.current) {
    console.warn('Product slug is missing:', name);
    return null;
  }

  const imageUrl = image && image[0] && image[0].asset ? urlFor(image[0]).url() : '/path-to-placeholder-image.jpg';

  const handleSizeChange = (e) => {
    setSelectedSize(e.target.value);
  };

  const addToCart = () => {
    if (!selectedSize) {
      alert('Please select a size.');
      return;
    }
    // Aquí añades el producto al carrito con el tamaño seleccionado
    // Puedes manejar esta acción según cómo estés manejando el carrito
  };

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

      {/* Selector de tamaño */}
      {sizes && sizes.length > 0 && (
        <div className="size-selector">
          <label htmlFor="size">Select Size:</label>
          <select id="size" value={selectedSize} onChange={handleSizeChange}>
            <option value="" disabled>Select a size</option>
            {sizes.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      )}

      <button onClick={addToCart}>Add to Cart</button>

      <style jsx>{`
        .product-card {
          /* Aquí puedes agregar o ajustar los estilos para el producto */
        }
        .size-selector {
          margin-top: 10px;
        }
        button {
          margin-top: 10px;
        }
      `}</style>
    </div>
  );
}

export default Product;
