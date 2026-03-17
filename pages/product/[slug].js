import React, { useState } from 'react';
import { AiOutlineMinus, AiOutlinePlus, AiFillStar, AiOutlineStar } from 'react-icons/ai';
import { client, urlFor } from '../../lib/client';
import { Product } from '../../components';
import { useStateContext } from '../../context/StateContext';
import { formatPrice } from '../../lib/utils';

const DetallesProducto = ({ product, products }) => {
  const [index, setIndex] = useState(0);
  const { decQty, incQty, qty, onAdd, setShowCart } = useStateContext();
  
  // Initialize selectedSize safely, defaulting to empty string if product/sizes are missing
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');

  // Defensive check if product is missing or null
  if (!product) {
    return (
        <div className="product-detail-container">
            <h1>Producto no encontrado</h1>
        </div>
    );
  }

  const { image, name, details, price, sizes } = product;

  const handleSizeClick = (size) => {
    setSelectedSize(size);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Por favor, selecciona una medida antes de añadir al carrito.");
      return;
    }
    onAdd(product, qty, selectedSize); // Asegúrate de pasar selectedSize aquí
  };

  const handleBuyNow = () => {
    handleAddToCart(); // Añade el producto al carrito
    setShowCart(true); // Muestra el carrito o redirige al checkout
  };

  return (
    <div>
      <div className="product-detail-container">
        <div>
          <div className="image-container">
            {image && image.length > 0 ? (
                <img src={urlFor(image[index])} className="product-detail-image" alt={name || 'Producto'} />
            ) : (
                <div className="product-detail-image-placeholder">Imagen no disponible</div>
            )}
          </div>
          <div className="small-images-container">
            {image?.map((item, i) => (
              <img 
                key={i}
                src={urlFor(item)}
                className={i === index ? 'small-image selected-image' : 'small-image'}
                onMouseEnter={() => setIndex(i)}
                alt={`${name} imagen ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="product-detail-desc">
          <h1>{name}</h1>
          <div className="reviews">
            <div>
              <AiFillStar />
              <AiFillStar />
              <AiFillStar />
              <AiFillStar />
              <AiOutlineStar />
            </div>
            <p>(20)</p>
          </div>
          <h4>Detalles: </h4>
          <p>{details}</p>
          <p className="price">{formatPrice(price)}</p>
          {sizes && sizes.length > 0 && (
            <div className="product-sizes">
              <h4>Tamaños Disponibles:</h4>
              <div className="size-options">
                {sizes.map((size, index) => (
                  <button 
                    key={index} 
                    className={`size-option ${selectedSize === size ? 'selected' : ''}`} 
                    onClick={() => handleSizeClick(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="quantity">
            <h3>Cantidad:</h3>
            <p className="quantity-desc">
              <span className="minus" onClick={decQty}><AiOutlineMinus /></span>
              <span className="num">{qty}</span>
              <span className="plus" onClick={incQty}><AiOutlinePlus /></span>
            </p>
          </div>
          <div className="buttons">
            <button type="button" className="add-to-cart" onClick={handleAddToCart}>Agregar al Carrito</button>
            <button type="button" className="buy-now" onClick={handleBuyNow}>Comprar Ahora</button>
          </div>
        </div>
      </div>

      <div className="maylike-products-wrapper">
        <h2>También te puede interesar</h2>
        <div className="marquee">
          <div className="maylike-products-container track">
            {products.map((item) => (
              <Product key={item._id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const getStaticPaths = async () => {
  const query = `*[_type == "product"] {
    slug {
      current
    }
  }`;

  const products = await client.fetch(query);

  const paths = products
    .filter((product) => product.slug && product.slug.current) 
    .map((product) => ({
      params: { 
        slug: product.slug.current
      }
    }));

  return {
    paths,
    fallback: 'blocking'
  };
};

export const getStaticProps = async ({ params: { slug }}) => {
  const query = `*[_type == "product" && slug.current == '${slug}'][0]{
    name,
    price,
    image,
    details,
    sizes
  }`;
  const productsQuery = '*[_type == "product"]';
  
  const product = await client.fetch(query);
  const products = await client.fetch(productsQuery);

  if (!product) {
    return {
      notFound: true,
    };
  }

  return {
    props: { products, product }
  };
};

export default DetallesProducto;
