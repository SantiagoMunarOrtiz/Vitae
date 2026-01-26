import mercadopago from 'mercadopago';
import { serverClient } from '../../lib/serverClient';

mercadopago.configure({
  access_token: process.env.MERCADOPAGO_ACCESS_TOKEN,
});

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const cartItems = req.body;
      const ids = cartItems.map((item) => item._id);

      // Fetch secure product data from Sanity
      const query = `*[_type == "product" && _id in $ids] {
        _id,
        name,
        price,
        "image": image[0].asset._ref
      }`;
      const products = await serverClient.fetch(query, { ids });

      // Match client items with server items to build secure order
      const secureItems = cartItems.map((cartItem) => {
        const serverProduct = products.find((p) => p._id === cartItem._id);

        if (!serverProduct) {
          throw new Error(`Product ${cartItem._id} not found`);
        }

        const img = serverProduct.image;
        const newImage = img
          ? img
              .replace('image-', 'https://cdn.sanity.io/images/n3pl9993/production/')
              .replace('-webp', '.webp')
          : '';

        return {
          id: serverProduct._id,
          title: serverProduct.name,
          unit_price: serverProduct.price, // Secure Price from Sanity
          quantity: cartItem.quantity,
          currency_id: 'COP',
          picture_url: newImage,
          description: `Tamaño: ${cartItem.selectedSize || 'N/A'}`,
          category_id: 'fashion', // Optional but good practice
          _key: cartItem._id + (cartItem.selectedSize || ''), // Helper for Sanity order
          selectedSize: cartItem.selectedSize, // Helper for Sanity order
        };
      });

      // Calculate total price securely
      const totalPrice = secureItems.reduce(
        (acc, item) => acc + item.unit_price * item.quantity,
        0
      );

      // Create order in Sanity with secure data
      const orderDoc = {
        _type: 'order',
        status: 'pending',
        orderItems: secureItems.map((item) => ({
          _key: item._key,
          product: {
            _type: 'reference',
            _ref: item.id,
          },
          quantity: item.quantity,
          selectedSize: item.selectedSize,
        })),
        totalPrice: totalPrice,
      };

      const newOrder = await serverClient.create(orderDoc);

      // Prepare items for MercadoPago preference
      const mpItems = secureItems.map((item) => ({
        title: item.title,
        unit_price: item.unit_price,
        quantity: item.quantity,
        currency_id: item.currency_id,
        picture_url: item.picture_url,
        description: item.description,
      }));

      const preference = {
        items: mpItems,
        back_urls: {
          success: `${req.headers.origin}/success`,
          failure: `${req.headers.origin}/canceled`,
          pending: `${req.headers.origin}/pending`,
        },
        auto_return: 'approved',
        notification_url: `${req.headers.origin}/api/notificacion`,
        payment_methods: {
          excluded_payment_types: [
            {
              id: 'ticket',
            },
          ],
          installments: 4,
        },
        external_reference: newOrder._id,
        statement_descriptor: 'VIDECOL',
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
