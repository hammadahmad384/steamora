import { PageRoute } from '../types';
import { MELBOURNE_SUBURBS } from '../data/suburbsData';

export const mapPathToRoute = (rawPath: string): { route: PageRoute; param: string } => {
  const path = (rawPath || '/').split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';

  if (path === '/') return { route: 'home', param: '' };
  if (path === '/about') return { route: 'about', param: '' };
  if (path === '/services') return { route: 'services', param: '' };
  if (path === '/faq') return { route: 'faq', param: '' };
  if (path === '/book-online') return { route: 'book-online', param: '' };
  if (path === '/contact') return { route: 'contact', param: '' };
  if (path === '/privacy-policy') return { route: 'privacy-policy', param: '' };
  if (path === '/terms') return { route: 'terms', param: '' };
  if (path === '/inquiry') return { route: 'inquiry', param: '' };
  if (path === '/service-areas') return { route: 'service-areas', param: '' };
  if (path === '/special-offer') return { route: 'google-ads-landing', param: '' };
  if (path === '/sofa-cleaning' || path === '/couch-cleaning' || path === '/services/sofa-cleaning' || path === '/services/couch-cleaning') {
    return { route: 'service-sofa', param: 'sofa-cleaning' };
  }
  if (path === '/carpet-cleaning' || path === '/services/carpet-cleaning') {
    return { route: 'service-carpet', param: 'carpet-cleaning' };
  }
  if (path === '/upholstery-cleaning' || path === '/services/upholstery-cleaning') {
    return { route: 'service-upholstery', param: 'upholstery-cleaning' };
  }
  if (path === '/mattress-cleaning' || path === '/services/mattress-cleaning') {
    return { route: 'service-mattress', param: 'mattress-cleaning' };
  }
  if (path === '/blind-cleaning' || path === '/services/blind-cleaning') {
    return { route: 'service-blind', param: 'blind-cleaning' };
  }
  if (path === '/rug-cleaning' || path === '/services/rug-cleaning') {
    return { route: 'service-rug', param: 'rug-cleaning' };
  }
  if (path === '/office-cleaning' || path === '/commercial-cleaning' || path === '/services/office-cleaning') {
    return { route: 'service-office', param: 'office-cleaning' };
  }
  if (path.startsWith('/suburbs/')) {
    const slug = path.replace('/suburbs/', '');
    const exists = MELBOURNE_SUBURBS.some((s) => s.slug === slug);
    if (exists) {
      return { route: 'suburb-detail', param: slug };
    }
    return { route: 'not-found', param: '' };
  }
  return { route: 'not-found', param: '' };
};

export const mapRouteToPath = (route: PageRoute, param?: string): string => {
  switch (route) {
    case 'home':
      return '/';
    case 'service-sofa':
      return '/sofa-cleaning';
    case 'service-carpet':
      return '/carpet-cleaning';
    case 'service-upholstery':
      return '/upholstery-cleaning';
    case 'service-mattress':
      return '/mattress-cleaning';
    case 'service-blind':
      return '/blind-cleaning';
    case 'service-rug':
      return '/rug-cleaning';
    case 'service-office':
      return '/office-cleaning';
    case 'suburb-detail':
      return param ? `/suburbs/${param}` : '/service-areas';
    case 'google-ads-landing':
      return '/special-offer';
    case 'not-found':
      return '/404';
    default:
      return `/${route}`;
  }
};

export const getServiceRouteFromId = (serviceId: string): PageRoute => {
  const key = serviceId.split('-')[0];
  switch (key) {
    case 'carpet':
      return 'service-carpet';
    case 'sofa':
    case 'couch':
      return 'service-sofa';
    case 'upholstery':
      return 'service-upholstery';
    case 'mattress':
      return 'service-mattress';
    case 'blind':
      return 'service-blind';
    case 'rug':
      return 'service-rug';
    case 'office':
      return 'service-office';
    default:
      return 'services';
  }
};

export interface PrerenderRouteEntry {
  path: string;
  outFile: string;
  route: PageRoute;
  param: string;
  inSitemap: boolean;
}

/**
 * Canonical list of routes prerendered into static HTML at build time.
 * Includes the 13 existing sitemap URLs, the new /office-cleaning page,
 * existing supporting pages (/service-areas, /inquiry, existing 12 /suburbs/*),
 * and /404.html for proper HTTP 404 responses on Vercel.
 */
export const PRERENDER_ROUTES: PrerenderRouteEntry[] = [
  { path: '/', outFile: 'index.html', route: 'home', param: '', inSitemap: true },
  { path: '/sofa-cleaning', outFile: 'sofa-cleaning/index.html', route: 'service-sofa', param: 'sofa-cleaning', inSitemap: true },
  { path: '/carpet-cleaning', outFile: 'carpet-cleaning/index.html', route: 'service-carpet', param: 'carpet-cleaning', inSitemap: true },
  { path: '/upholstery-cleaning', outFile: 'upholstery-cleaning/index.html', route: 'service-upholstery', param: 'upholstery-cleaning', inSitemap: true },
  { path: '/mattress-cleaning', outFile: 'mattress-cleaning/index.html', route: 'service-mattress', param: 'mattress-cleaning', inSitemap: true },
  { path: '/blind-cleaning', outFile: 'blind-cleaning/index.html', route: 'service-blind', param: 'blind-cleaning', inSitemap: true },
  { path: '/rug-cleaning', outFile: 'rug-cleaning/index.html', route: 'service-rug', param: 'rug-cleaning', inSitemap: true },
  { path: '/office-cleaning', outFile: 'office-cleaning/index.html', route: 'service-office', param: 'office-cleaning', inSitemap: true },
  { path: '/services', outFile: 'services/index.html', route: 'services', param: '', inSitemap: true },
  { path: '/about', outFile: 'about/index.html', route: 'about', param: '', inSitemap: true },
  { path: '/contact', outFile: 'contact/index.html', route: 'contact', param: '', inSitemap: true },
  { path: '/privacy-policy', outFile: 'privacy-policy/index.html', route: 'privacy-policy', param: '', inSitemap: true },
  { path: '/terms', outFile: 'terms/index.html', route: 'terms', param: '', inSitemap: true },
  { path: '/book-online', outFile: 'book-online/index.html', route: 'book-online', param: '', inSitemap: true },
  { path: '/faq', outFile: 'faq/index.html', route: 'faq', param: '', inSitemap: true },
  { path: '/service-areas', outFile: 'service-areas/index.html', route: 'service-areas', param: '', inSitemap: false },
  { path: '/inquiry', outFile: 'inquiry/index.html', route: 'inquiry', param: '', inSitemap: false },
  { path: '/special-offer', outFile: 'special-offer/index.html', route: 'google-ads-landing', param: '', inSitemap: false },
  ...MELBOURNE_SUBURBS.map((sub) => ({
    path: `/suburbs/${sub.slug}`,
    outFile: `suburbs/${sub.slug}/index.html`,
    route: 'suburb-detail' as PageRoute,
    param: sub.slug,
    inSitemap: false,
  })),
  { path: '/404', outFile: '404.html', route: 'not-found', param: '', inSitemap: false },
];
