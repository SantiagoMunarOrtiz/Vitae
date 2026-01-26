import { createClient } from '@sanity/client';

export const serverClient = createClient({
  projectId: 'n3pl9993',
  dataset: 'production',
  apiVersion: '2022-03-10',
  useCdn: false, // Generally false for server-side/write operations to ensure fresh data
  token: process.env.SANITY_API_TOKEN // Server-side only token
});
