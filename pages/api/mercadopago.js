import mercadopago from 'mercadopago';

mercadopago.configure({
  access_token: process.env.MERCADOPAGO_ACCESS_TOKEN,
});

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const items = req.body.map((item) => {
        const img = item.image[0].asset._ref;
        const newImage = img.replace('image-', 'https://cdn.sanity.io/images/n3pl9993/production/').replace('-webp', '.webp');

        return {
          title: item.name,
          unit_price: item.price, // Asegúrate de que el precio esté en la moneda correcta (COP en este caso)
          quantity: item.quantity,
          currency_id: 'COP', // Cambiado a Pesos Colombianos
          picture_url: newImage, // Usar la URL de la imagen transformada
          description: `Tamaño: ${item.selectedSize}`, // Incluir el tamaño seleccionado en la descripción del producto
        };
      });

      const preference = {
        items,
        payer: {
          email: req.body.email, // Incluir información del pagador si está disponible
        },
        back_urls: {
          success: `${req.headers.origin}/success`,
          failure: `${req.headers.origin}/canceled`,
          pending: `${req.headers.origin}/pending`,
<<<<<<< HEAD
          pending: `${req.headers.origin}/pending`,
=======
      
>>>>>>> ebb366b (update primer prototype)
        },
        auto_return: 'approved',
        notification_url: `${req.headers.origin}/api/notifications`, // URL para recibir notificaciones IPN
        payment_methods: {
          excluded_payment_types: [
            {
              id: 'ticket', // Excluir métodos de pago si es necesario
            },
          ],
          installments: 4, // Limitar a una cantidad específica de cuotas
          
        },
        external_reference: `order_${Date.now()}`, // Referencia única para el seguimiento de la orden
        
        statement_descriptor: 'VIDECOL', // Descripción del negocio en el estado de cuenta del comprador
      };

      const response = await mercadopago.preferences.create(preference);

      res.status(200).json({ init_point: response.body.init_point });
    } catch (err) {
      console.error('Error en la creación de la preferencia:', err);
      res.status(500).json({ error: err.message });
    }
  } else {
    res.setHeader('Allow', 'POST');
    res.status(405).end('Method Not Allowed');
  }
}
