'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'react-hot-toast';
import { Product, CartItem, ContextValues } from '../types';

const Context = createContext<ContextValues | undefined>(undefined);

interface StateContextProps {
  children: ReactNode;
}

export const StateContext = ({ children }: StateContextProps) => {
  const [showCart, setShowCart] = useState<boolean>(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [totalQuantities, setTotalQuantities] = useState<number>(0);
  const [qty, setQty] = useState<number>(1);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedCart = localStorage.getItem('cart');
      if (storedCart) {
        try {
          const parsedCart = JSON.parse(storedCart);
          setCartItems(parsedCart.cartItems || []);
          setTotalPrice(parsedCart.totalPrice || 0);
          setTotalQuantities(parsedCart.totalQuantities || 0);
        } catch (error) {
          console.error("Error parsing cart from localStorage", error);
        }
      }
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cart', JSON.stringify({ cartItems, totalPrice, totalQuantities }));
    }
  }, [cartItems, totalPrice, totalQuantities, isLoaded]);

  const onAdd = (product: Product, quantity: number, selectedSize?: string) => {
    const checkProductInCart = cartItems.find(
      (item) => item._id === product._id && item.selectedSize === selectedSize
    );
    
    setTotalPrice((prevTotalPrice) => prevTotalPrice + product.price * quantity);
    setTotalQuantities((prevTotalQuantities) => prevTotalQuantities + quantity);
    
    if (checkProductInCart) {
      const updatedCartItems = cartItems.map((cartProduct) => {
        if (cartProduct._id === product._id && cartProduct.selectedSize === selectedSize) {
          return {
            ...cartProduct,
            quantity: cartProduct.quantity + quantity
          };
        } else {
          return cartProduct;
        }
      });
      setCartItems(updatedCartItems);
    } else {
      const newCartItem: CartItem = { ...product, quantity, selectedSize };
      setCartItems([...cartItems, newCartItem]);
    }

    toast.success(`${quantity} ${product.name} (Size: ${selectedSize || 'Standard'}) added to the cart.`);
  };

  const onRemove = (product: CartItem) => {
    const foundProduct = cartItems.find((item) => item._id === product._id && item.selectedSize === product.selectedSize);
    
    if (!foundProduct) return;

    const newCartItems = cartItems.filter((item) => !(item._id === product._id && item.selectedSize === product.selectedSize));

    setTotalPrice((prevTotalPrice) => prevTotalPrice - foundProduct.price * foundProduct.quantity);
    setTotalQuantities((prevTotalQuantities) => prevTotalQuantities - foundProduct.quantity);
    setCartItems(newCartItems);
  };

  const toggleCartItemQuanitity = (id: string, value: 'inc' | 'dec', selectedSize?: string) => {
    const foundProduct = cartItems.find((item) => item._id === id && item.selectedSize === selectedSize);
    
    if (!foundProduct) return;

    // Use map to preserve order instead of filter + append
    if (value === 'inc') {
      const updatedCartItems = cartItems.map((item) => {
        if (item._id === id && item.selectedSize === selectedSize) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
      setCartItems(updatedCartItems);
      setTotalPrice((prevTotalPrice) => prevTotalPrice + foundProduct.price);
      setTotalQuantities((prevTotalQuantities) => prevTotalQuantities + 1);
    } else if (value === 'dec') {
      if (foundProduct.quantity > 1) {
        const updatedCartItems = cartItems.map((item) => {
          if (item._id === id && item.selectedSize === selectedSize) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        });
        setCartItems(updatedCartItems);
        setTotalPrice((prevTotalPrice) => prevTotalPrice - foundProduct.price);
        setTotalQuantities((prevTotalQuantities) => prevTotalQuantities - 1);
      }
    }
  };

  const incQty = () => {
    setQty((prevQty) => prevQty + 1);
  };

  const decQty = () => {
    setQty((prevQty) => {
      if (prevQty - 1 < 1) return 1;
      return prevQty - 1;
    });
  };

  return (
    <Context.Provider
      value={{
        showCart,
        setShowCart,
        cartItems,
        totalPrice,
        totalQuantities,
        qty,
        incQty,
        decQty,
        onAdd,
        toggleCartItemQuanitity,
        onRemove,
        setCartItems,
        setTotalPrice,
        setTotalQuantities,
      }}
    >
      {children}
    </Context.Provider>
  );
};

export const useStateContext = () => {
  const context = useContext(Context);
  if (context === undefined) {
    throw new Error('useStateContext must be used within a StateContext');
  }
  return context as ContextValues;
};
