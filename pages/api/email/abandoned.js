import { sendEmail } from '../../../lib/email';

const abandonedTemplate = (cartUrl, items) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; color: #324d67; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #F37021; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { padding: 20px; border: 1px solid #e0e0e0; border-top: none; border-radius: 0 0 10px 10px; }
    .btn { display: inline-block; background-color: #0c9008; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold; margin-top: 20px; }
    .item-list { margin: 20px 0; border-left: 3px solid #F37021; padding-left: 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>¡No te vayas sin tus productos!</h1>
    </div>
    <div class="content">
      <p>Hola,</p>
      <p>Notamos que dejaste algunos artículos increíbles en tu carrito. ¡Están esperando por ti!</p>
      
      <div class="item-list">
        <p><strong>En tu carrito:</strong></p>
        <ul>
          ${items.map(item => `<li>${item.name} (${item.quantity})</li>`).join('')}
        </ul>
      </div>

      <p>Haz clic abajo para completar tu compra antes de que se agoten.</p>
      
      <div style="text-align: center;">
        <a href="${cartUrl}" class="btn">Recuperar mi Carrito</a>
      </div>
    </div>
  </div>
</body>
</html>
`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email, items, cartUrl } = req.body;

  if (!email || !items || items.length === 0) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const result = await sendEmail({
    to: email,
    subject: `¡Tus productos te esperan! - VIDECOL`,
    html: abandonedTemplate(cartUrl || 'https://videcol.com', items),
  });

  if (result.success) {
    res.status(200).json({ message: 'Reminder sent successfully' });
  } else {
    res.status(500).json({ message: 'Error sending reminder' });
  }
}
