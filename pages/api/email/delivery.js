import { sendEmail } from '../../../lib/email';

const deliveryTemplate = (orderId, items, total) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; color: #324d67; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #0c9008; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { padding: 20px; border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 10px 10px; }
    .item { display: flex; justify-content: space-between; border-bottom: 1px solid #eee; padding: 10px 0; }
    .total { font-size: 1.2rem; font-weight: bold; margin-top: 20px; text-align: right; }
    .footer { text-align: center; font-size: 0.8rem; color: #999; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>¡Gracias por tu compra!</h1>
    </div>
    <div class="content">
      <p>Hola,</p>
      <p>Tu pedido <strong>#${orderId}</strong> ha sido confirmado y pronto será enviado.</p>
      
      <h3>Resumen del Pedido:</h3>
      ${items.map(item => `
        <div class="item">
          <span>${item.quantity}x ${item.name}</span>
          <span>$${item.price}</span>
        </div>
      `).join('')}
      
      <div class="total">
        Total: $${total}
      </div>

      <p>Te notificaremos cuando tu pedido esté en camino.</p>
    </div>
    <div class="footer">
      <p>VIDECOL - Productos Ecológicos</p>
    </div>
  </div>
</body>
</html>
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, orderId, items, total } = req.body;

  if (!email || !orderId) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const result = await sendEmail({
    to: email,
    subject: `Confirmación de Pedido #${orderId} - VIDECOL`,
    html: deliveryTemplate(orderId, items, total),
  });

  if (result.success) {
    res.status(200).json({ message: 'Email sent successfully' });
  } else {
    res.status(500).json({ message: 'Error sending email' });
  }
}
