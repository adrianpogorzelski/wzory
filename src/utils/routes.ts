// Prefiksy adresów. Muszą odpowiadać folderom w src/pages/ (dokumenty, kategorie).
export const ROUTES = {
  documents: '/dokumenty',
  categories: '/kategorie',
};

export const documentUrl = (id: string) => `${ROUTES.documents}/${id}`;
export const categoryUrl = (slug: string) => `${ROUTES.categories}/${slug}`;