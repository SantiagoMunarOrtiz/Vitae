'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { AiOutlineMinus, AiOutlinePlus, AiOutlineLeft, AiOutlineShopping, AiOutlineMail } from 'react-icons/ai';
import { TiDeleteOutline } from 'react-icons/ti';
import toast from 'react-hot-toast';

import { useStateContext } from '../context/StateContext';
import { urlFor } from '../lib/client';
import { formatPrice } from '../lib/utils';

const Cart = () => {
  const cartRef = useRef<HTMLDivElement>(null);
  const { totalPrice, totalQuantities, cartItems, setShowCart, toggleCartItemQuanitity, onRemove } = useStateContext();
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [email, setEmail] = useState('');

  const handleCheckout = async () => {
    const response = await fetch('/api/mercadopago', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(cartItems),
    });

    if (response.status === 500) return;

    const data = await response.json();

    toast.loading('Redirigiendo...');

    window.location.href = data.init_point; // Redirige al checkout de Mercado Pago
  };

  const handleSaveCart = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const response = await fetch('/api/email/abandoned', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, items: cartItems }),
    });

    if (response.ok) {
      toast.success('Te enviamos tu carrito al correo.');
      setShowEmailInput(false);
      setEmail('');
    } else {
      toast.error('Error al enviar el correo.');
    }
  };

  return (
    <div className="cart-wrapper" ref={cartRef}>
      <div className="cart-container">
        <button
          type="button"
          className="cart-heading"
          onClick={() => setShowCart(false)}>
          <AiOutlineLeft />
          <span className="heading">Tu Carrito</span>
          <span className="cart-num-items">({totalQuantities} artículos)</span>
        </button>

        {cartItems.length < 1 && (
          <div className="empty-cart">
            <AiOutlineShopping size={150} />
            <h3>Tu carrito está vacío</h3>
            <Link href="/">
              <button
                type="button"
                onClick={() => setShowCart(false)}
                className="btn"
              >
                Continuar Comprando
              </button>
            </Link>
          </div>
        )}

        <div className="product-container">
          {cartItems.length >= 1 && cartItems.map((item) => (
            <div className="product" key={`${item._id}-${item.selectedSize}`}>
              <img src={item?.image?.[0] ? urlFor(item.image[0]).url() : ''} className="cart-product-image" alt={item.name} />
              <div className="item-desc">
                <div className="flex top">
                  <h5>{item.name}</h5>
                  <h4>{formatPrice(item.price)}</h4>
                </div>
                <p>Tamaño: {item.selectedSize || 'N/A'}</p> {/* Muestra la medida seleccionada */}
                <div className="flex bottom">
                  <div>
                    <p className="quantity-desc">
                      <span className="minus" onClick={() => toggleCartItemQuanitity(item._id, 'dec', item.selectedSize)}>
                        <AiOutlineMinus />
                      </span>
                      <span className="num">{item.quantity}</span>
                      <span className="plus" onClick={() => toggleCartItemQuanitity(item._id, 'inc', item.selectedSize)}>
                        <AiOutlinePlus />
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    className="remove-item"
                    onClick={() => onRemove(item)}
                  >
                    <TiDeleteOutline />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cartItems.length >= 1 && (
          <div className="cart-bottom">
            <div className="total">
              <h3>Subtotal:</h3>
              <h3>{formatPrice(totalPrice)}</h3>
            </div>
            
            {/* Abandoned Cart / Save Cart Feature */}
            {!showEmailInput ? (
              <button 
                onClick={() => setShowEmailInput(true)} 
                className="text-gray-500 text-sm underline mt-2 flex items-center gap-1 justify-center w-full hover:text-[#0c9008]"
              >
                <AiOutlineMail /> Guardar mi carrito para después
              </button>
            ) : (
              <form onSubmit={handleSaveCart} className="mt-4 flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="p-2 border rounded-lg text-sm"
                  required
                />
                <div className="flex gap-2">
                  <button type="submit" className="bg-[#324d67] text-white py-1 px-3 rounded-lg text-xs flex-1">
                    Enviar Carrito
                  </button>
                  <button type="button" onClick={() => setShowEmailInput(false)} className="text-gray-500 text-xs">
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            <div className="btn-container">
              <button type="button" className="btn" onClick={handleCheckout}>
                Pagar con Mercado Pago
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
