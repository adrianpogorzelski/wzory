import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { documentUrl } from '../utils/routes';

export const GET: APIRoute = async () => {
  const documents = await getCollection('documents');

  const items = documents.map((doc) => ({
    title: doc.data.title,
    description: doc.data.description,
    categories: doc.data.categories,
    url: documentUrl(doc.id),
  }));

  return new Response(JSON.stringify(items), {
    headers: { 'Content-Type': 'application/json' },
  });
};