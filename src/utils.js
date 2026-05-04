// Replaces Base44's createPageUrl utility
// Maps page names to their routes
const pageRoutes = {
  'Home': '/',
  'Inicio': '/',
  'Servicios': '/servicios',
  'Contacto': '/contacto',
  'Modelo': '/modelo',
  'Nosotros': '/nosotros',
};

export function createPageUrl(pageName) {
  return pageRoutes[pageName] || `/${pageName.toLowerCase()}`;
}

export function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}
