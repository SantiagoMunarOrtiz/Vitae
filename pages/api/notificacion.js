import crypto from 'crypto';
import mercadopago from 'mercadopago';
import { serverClient } from '../../lib/serverClient';

mercadopago.configure({
  access_token: process.env.MERCADOPAGO_ACCESS_TOKEN,
});

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { body, query, headers } = req;
      let id, topic;

      // Handle Webhook (body) or IPN (query)
      if (body && body.data && body.data.id) {
        id = body.data.id;
        topic = body.type;

        // Webhook Signature Validation
        const signature = headers['x-signature'];
        const requestId = headers['x-request-id'];
        const secret = process.env.MERCADOPAGO_WEBHOOK_SECRET;

        if (signature && requestId && secret) {
          const parts = signature.split(',');
          let ts;
          let hash;

          parts.forEach((part) => {
            const [key, value] = part.split('=');
            if (key && value) {
              const trimmedKey = key.trim();
              const trimmedValue = value.trim();
              if (trimmedKey === 'ts') {
                ts = trimmedValue;
              } else if (trimmedKey === 'v1') {
                hash = trimmedValue;
              }
            }
          });

          if (ts && hash) {
            const manifest = `id:${id};request-id:${requestId};ts:${ts};`;
            const hmac = crypto.createHmac('sha256', secret);
            const digest = hmac.update(manifest).digest('hex');

            if (digest !== hash) {
              console.error('Invalid signature: HMAC verification failed');
              return res.status(403).json({ error: 'Invalid signature' });
            }
            console.log('Webhook signature verified successfully');
          }
        }
      } else if (query && query.id && query.topic) {
        id = query.id;
        topic = query.topic;
      }

      if (topic === 'payment' && id) {
        const paymentData = await mercadopago.payment.findById(id);
        const payment = paymentData.body;
        const { external_reference, status } = payment;

        console.log('Payment notification received:', payment);

        if (external_reference) {
          let orderStatus = 'pending';
          if (status === 'approved') {
            orderStatus = 'paid';
          } else if (status === 'rejected' || status === 'cancelled') {
            orderStatus = 'failed';
          }

          await serverClient
            .patch(external_reference)
            .set({
              status: orderStatus,
              transactionId: String(id),
            })
            .commit()
            .catch((err) => console.error('Sanity update error', err));
        }
      }

      res.status(200).json({ message: 'Notification processed' });
    } catch (err) {
      console.error('Error processing notification:', err);
      res.status(500).json({ error: 'Error processing notification' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
