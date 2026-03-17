import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: 'n3pl9993',
  dataset: 'production',
  apiVersion: '2022-03-10',
  useCdn: false,
  token: undefined // No token for public client
});

const builder = imageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);