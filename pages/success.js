import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useStateContext } from '../context/StateContext';
import { BsBagCheckFill } from 'react-icons/bs';
import { runFireworks } from '../lib/utils';

const Success = () => {
  const { setCartItems, setTotalPrice, setTotalQuantities } = useStateContext();
  const router = useRouter();

  useEffect(() => {
    // Limpiar el carrito y restablecer el estado
    localStorage.clear();
    setCartItems([]);
    setTotalPrice(0);
    setTotalQuantities(0);
    runFireworks();

    // Redirigir a la página principal después de 5 segundos
    const timer = setTimeout(() => {
      router.push('/');
    }, 5000);

    // Limpiar el temporizador en caso de que el componente se desmonte antes
    return () => clearTimeout(timer);
  }, [router, setCartItems, setTotalPrice, setTotalQuantities]);

  return (
    <div className="success-wrapper">
      <div className="success">
        <p className="icon">
          <BsBagCheckFill />
        </p>
        <h2>¡Gracias por tu compra!</h2>
        <p className="email-msg">Revisa tu correo para obtener el recibo.</p>
        <p className="description">
          Si tienes alguna pregunta, por favor envía un email a 
          <a className="email" href="Videcol01@gmail.com">
  Videcol01@gmail.com
</a>

        </p>
        <p>Serás redirigido a la página principal en breve...</p>
      </div>
    </div>
  );
};

export default Success;
