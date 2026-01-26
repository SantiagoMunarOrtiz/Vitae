import { createClient } from '@sanity/client';

const client = createClient({
  projectId: 'n3pl9993',
  dataset: 'production',
  apiVersion: '2022-03-10',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN, // Ensure this env var is set in Vercel/Locally
});

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    try {
      await client.create({
        _type: 'contact',
        name,
        email,
        message,
        submittedAt: new Date().toISOString(),
      });

      res.status(200).json({ message: 'Submission successful' });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Could not submit form', error });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
