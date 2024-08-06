export default async function handler(req, res) {
    if (req.method === 'POST') {
      try {
        const payment = req.body;
  
        // Aquí puedes manejar la lógica para procesar la notificación
        // Guardar el estado del pago en tu base de datos, actualizar la orden, etc.
        console.log('Notificación de Mercado Pago recibida:', payment);
  
        // Responder a Mercado Pago con un 200 para confirmar que se recibió la notificación
        res.status(200).json({ message: 'Notificación recibida y procesada correctamente' });
      } catch (err) {
        console.error('Error procesando la notificación:', err);
        res.status(500).json({ error: 'Error procesando la notificación' });
      }
    } else {
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  }