import { initMercadoPago } from '@mercadopago/sdk-js';

let mpPromise;

const getMercadoPago = () => {
  if (!mpPromise) {
    mpPromise = initMercadoPago(process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY); // Usa la clave pública de Mercado Pago
  }

  return mpPromise;
}

export default getMercadoPago;
