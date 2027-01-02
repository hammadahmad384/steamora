import { useEffect } from 'react';
import { PageRoute } from '../types';
import { MELBOURNE_SUBURBS } from '../data/suburbsData';
import { COMPANY_INFO } from '../data/config';
import { FAQS } from '../data/faqsData';

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalPath?: string;
  robots?: string;
  serviceData?: {
    name: string;
    price?: number;
    priceFormatted?: string;
    image: string;
  };
}

export const BASE_URL = 'https://steamoracleaning.com';
const BRAND_SUFFIX = ' | STEAMORA Cleaning';

/**
 * Resolves SEO metadata (title, description, canonical, OG tags) dynamically
 * for both build-time SSR prerendering and client-side SPA navigation.
 */
export function getPageSeo(route: PageRoute, param?: string): PageSeoConfig {
  switch (route) {
    case 'home':
      return {
        title: `STEAMORA Cleaning | Steam Cleaning Services Melbourne`,
        description: `Professional carpet, couch, upholstery, mattress, rug, blind and office steam cleaning across Melbourne. Transparent rates and fast free quotes from STEAMORA Cleaning.`,
        keywords: 'steam cleaning melbourne, carpet cleaning melbourne, couch cleaning melbourne, sofa cleaning melbourne, upholstery cleaning melbourne, mattress cleaning melbourne, rug cleaning melbourne, office cleaning melbourne',
        ogTitle: `STEAMORA Cleaning | Steam Cleaning Services Melbourne`,
        ogDescription: `Professional carpet, couch, upholstery, mattress, rug, blind and office steam cleaning across Melbourne. Request a free quote or book online today.`,
        ogImage: '/images/carpet-cleaning.webp',
        canonicalPath: '/',
        robots: 'index, follow'
      };

    case 'about':
      return {
        title: `About Us${BRAND_SUFFIX}`,
        description: `Learn about STEAMORA Cleaning in Melbourne — our hot-water extraction approach, fabric-safe mindset, and residential & commercial service standards across Greater Melbourne.`,
        keywords: 'about steamora cleaning, melbourne steam cleaners, local cleaning company melbourne',
        ogTitle: `About Us${BRAND_SUFFIX}`,
        ogDescription: `Learn about STEAMORA Cleaning and our commitment to reliable residential and commercial steam cleaning in Melbourne.`,
        ogImage: '/images/carpet-cleaning.webp',
        canonicalPath: '/about',
        robots: 'index, follow'
      };

    case 'services': {
      if (param) {
        const cleanParam = param.toLowerCase().trim();
        if (cleanParam === 'carpet-cleaning' || cleanParam === 'carpet') return getPageSeo('service-carpet');
        if (cleanParam === 'sofa-cleaning' || cleanParam === 'sofa' || cleanParam === 'couch-cleaning') return getPageSeo('service-sofa');
        if (cleanParam === 'upholstery-cleaning' || cleanParam === 'upholstery') return getPageSeo('service-upholstery');
        if (cleanParam === 'mattress-cleaning' || cleanParam === 'mattress') return getPageSeo('service-mattress');
        if (cleanParam === 'blind-cleaning' || cleanParam === 'blind') return getPageSeo('service-blind');
        if (cleanParam === 'rug-cleaning' || cleanParam === 'rug') return getPageSeo('service-rug');
        if (cleanParam === 'office-cleaning' || cleanParam === 'office' || cleanParam === 'commercial-cleaning') return getPageSeo('service-office');
      }
      return {
        title: `Steam Cleaning Services & Rates${BRAND_SUFFIX}`,
        description: `Explore STEAMORA Cleaning services in Melbourne: carpet ($30–$35/room), couch & upholstery ($25–$35/seat), mattress ($80–$100), rugs ($80–$100), blinds ($25–$35) and office cleaning.`,
        keywords: 'steam cleaning services melbourne, carpet cleaning prices melbourne, couch cleaning cost, office carpet cleaning melbourne',
        ogTitle: `Steam Cleaning Services & Rates${BRAND_SUFFIX}`,
        ogDescription: `Compare all residential and commercial steam cleaning services available across Greater Melbourne from STEAMORA Cleaning.`,
        ogImage: '/images/carpet-cleaning.webp',
        canonicalPath: '/services',
        robots: 'index, follow'
      };
    }

    case 'service-carpet':
      return {
        title: 'Carpet Cleaning Melbourne | Steam Extraction | STEAMORA',
        description: 'Professional carpet steam cleaning in Melbourne ($30–$35/room indicative). Deep hot-water extraction, spot pre-treatment, and end-of-lease receipts. Request a free quote.',
        keywords: 'carpet cleaning melbourne, carpet steam cleaning melbourne, end of lease carpet cleaning melbourne, hot water extraction carpet clean',
        canonicalPath: '/carpet-cleaning',
        robots: 'index, follow',
        ogTitle: 'Carpet Cleaning Melbourne | Steam Extraction | STEAMORA',
        ogDescription: 'Deep carpet steam cleaning across Melbourne for homes, apartments and rentals. Request a free quote or book online with STEAMORA Cleaning.',
        ogImage: '/images/carpet-cleaning.webp',
        serviceData: {
          name: 'Carpet Steam Cleaning',
          price: 30,
          priceFormatted: '$30 - $35 Per Room',
          image: '/images/carpet-cleaning.webp'
        }
      };

    case 'service-sofa':
      return {
        title: 'Couch & Sofa Cleaning Melbourne | STEAMORA Cleaning',
        description: 'Fabric-safe couch and sofa steam cleaning in Melbourne ($25–$35/seat indicative). Low-moisture extraction for lounges, modulars and fabric sofas. Get a free quote.',
        keywords: 'couch cleaning melbourne, sofa cleaning melbourne, lounge steam cleaning melbourne, fabric sofa cleaner melbourne',
        canonicalPath: '/sofa-cleaning',
        robots: 'index, follow',
        ogTitle: 'Couch & Sofa Cleaning Melbourne | STEAMORA Cleaning',
        ogDescription: 'Gentle, low-moisture couch and sofa cleaning across Melbourne. Refresh lounges and remove everyday spills. Request a free quote.',
        ogImage: '/images/couch-cleaning.webp',
        serviceData: {
          name: 'Couch & Sofa Cleaning',
          price: 25,
          priceFormatted: '$25 - $35 Per Seat',
          image: '/images/couch-cleaning.webp'
        }
      };

    case 'service-upholstery':
      return {
        title: 'Upholstery & Chair Cleaning Melbourne | STEAMORA',
        description: 'Professional upholstery cleaning in Melbourne for dining chairs, armchairs, bedheads and office seating ($25–$35/seat indicative). Colourfastness testing and careful extraction. Request a quote.',
        keywords: 'upholstery cleaning melbourne, furniture cleaning melbourne, dining chair cleaning, armchair steam clean melbourne',
        canonicalPath: '/upholstery-cleaning',
        robots: 'index, follow',
        ogTitle: 'Upholstery Cleaning Melbourne | STEAMORA Cleaning',
        ogDescription: 'Careful upholstery cleaning for home dining suites, armchairs and commercial seating across Melbourne.',
        ogImage: '/images/upholstery-cleaning.webp',
        serviceData: {
          name: 'Upholstery Cleaning',
          price: 25,
          priceFormatted: '$25 - $35 Per Seat',
          image: '/images/upholstery-cleaning.webp'
        }
      };

    case 'service-mattress':
      return {
        title: 'Mattress Cleaning Melbourne | STEAMORA Cleaning',
        description: 'Deep mattress steam cleaning and sanitisation in Melbourne ($80–$100 indicative). Removes trapped dust, sweat residue and odours for a fresher bed. Book online or call today.',
        keywords: 'mattress cleaning melbourne, mattress sanitisation melbourne, steam clean mattress melbourne, dust removal mattress',
        canonicalPath: '/mattress-cleaning',
        robots: 'index, follow',
        ogTitle: 'Mattress Cleaning Melbourne | STEAMORA Cleaning',
        ogDescription: 'Refresh single, queen and king mattresses across Melbourne with deep extraction and sanitisation.',
        ogImage: '/images/mattress-cleaning.webp',
        serviceData: {
          name: 'Mattress Cleaning & Sanitisation',
          price: 80,
          priceFormatted: '$80 - $100',
          image: '/images/mattress-cleaning.webp'
        }
      };

    case 'service-blind':
      return {
        title: 'Blind Cleaning Melbourne | On-Site Service | STEAMORA',
        description: 'On-site blind cleaning in Melbourne ($25–$35/unit indicative). Careful dust and spot removal for roller, venetian and vertical blinds without removal. Get a free quote.',
        keywords: 'blind cleaning melbourne, roller blind cleaning, venetian blind cleaning, vertical blind cleaning melbourne',
        canonicalPath: '/blind-cleaning',
        robots: 'index, follow',
        ogTitle: 'Blind Cleaning Melbourne | On-Site Service | STEAMORA',
        ogDescription: 'Spotless on-site blind cleaning for roller, venetian and vertical window blinds across Melbourne.',
        ogImage: '/images/blind-cleaning.webp',
        serviceData: {
          name: 'Blind Cleaning',
          price: 25,
          priceFormatted: '$25 - $35 Per Blind',
          image: '/images/blind-cleaning.webp'
        }
      };

    case 'service-rug':
      return {
        title: 'Rug Cleaning Melbourne | Area & Wool Rugs | STEAMORA',
        description: 'Careful rug cleaning in Melbourne ($80–$100 indicative) for wool, synthetic and patterned area rugs. Dye stability checks and deep grit extraction. Request a free quote.',
        keywords: 'rug cleaning melbourne, area rug cleaning melbourne, wool rug cleaning, persian rug cleaning melbourne',
        canonicalPath: '/rug-cleaning',
        robots: 'index, follow',
        ogTitle: 'Rug Cleaning Melbourne | Area & Wool Rugs | STEAMORA',
        ogDescription: 'Thoughtful on-site rug cleaning for area, wool and decorative rugs across Greater Melbourne.',
        ogImage: '/images/rug-cleaning.webp',
        serviceData: {
          name: 'Rug Cleaning',
          price: 80,
          priceFormatted: '$80 - $100',
          image: '/images/rug-cleaning.webp'
        }
      };

    case 'service-office':
      return {
        title: 'Office Carpet Cleaning Melbourne | STEAMORA Cleaning',
        description: 'Office carpet, carpet tile and seating steam cleaning in Melbourne. After-hours and weekend appointments by arrangement. Request a free commercial quote.',
        keywords: 'office cleaning melbourne, commercial carpet cleaning melbourne, office carpet steam cleaning, commercial upholstery cleaning melbourne',
        canonicalPath: '/office-cleaning',
        robots: 'index, follow',
        ogTitle: 'Office Carpet Cleaning Melbourne | STEAMORA Cleaning',
        ogDescription: 'Keep Melbourne offices, boardrooms and commercial lounges fresh with flexible after-hours steam cleaning.',
        ogImage: '/images/office-cleaning.webp',
        serviceData: {
          name: 'Office & Commercial Carpet Cleaning',
          priceFormatted: 'Custom Commercial Quote',
          image: '/images/office-cleaning.webp'
        }
      };

    case 'service-areas':
      return {
        title: `Melbourne Service Areas${BRAND_SUFFIX}`,
        description: `STEAMORA Cleaning services Melbourne CBD, Southbank, Docklands, Richmond, South Yarra, St Kilda, Carlton, Brunswick, Hawthorn, Toorak, Fitzroy, Brighton and surrounding suburbs.`,
        keywords: 'steam cleaning service areas melbourne, carpet cleaning suburbs melbourne, local steam cleaner melbourne',
        canonicalPath: '/service-areas',
        robots: 'index, follow'
      };

    case 'suburb-detail': {
      const targetSlug = (param || '').toLowerCase().trim();
      const suburb = MELBOURNE_SUBURBS.find(s =>
        s.slug === targetSlug ||
        s.slug.endsWith(`-${targetSlug}`) ||
        s.slug.replace('carpet-cleaning-', '') === targetSlug ||
        s.name.toLowerCase() === targetSlug.replace(/-/g, ' ')
      ) || MELBOURNE_SUBURBS[0];

      return {
        title: suburb.seoTitle || `Steam Cleaning ${suburb.name} (VIC ${suburb.postcode})${BRAND_SUFFIX}`,
        description: suburb.seoDescription || `Carpet, couch, mattress, rug and office steam cleaning in ${suburb.name} (${suburb.postcode}). ${suburb.shortDescription}`,
        keywords: `carpet cleaning ${suburb.name.toLowerCase()}, steam cleaning ${suburb.name.toLowerCase()}, couch cleaning ${suburb.name.toLowerCase()}`,
        canonicalPath: `/suburbs/${suburb.slug}`,
        robots: 'index, follow'
      };
    }

    case 'faq':
      return {
        title: `Frequently Asked Questions${BRAND_SUFFIX}`,
        description: `Answers to common questions about steam cleaning rates, drying times, stain treatment, end-of-lease receipts, furniture preparation and office cleaning in Melbourne.`,
        keywords: 'steam cleaning faq, carpet drying time, couch cleaning faq, office carpet cleaning questions',
        canonicalPath: '/faq',
        robots: 'index, follow'
      };

    case 'book-online':
      return {
        title: `Book Steam Cleaning Online${BRAND_SUFFIX}`,
        description: `Schedule your Melbourne carpet, couch, mattress, rug, blind or office steam cleaning appointment online with STEAMORA Cleaning. Request your preferred time window.`,
        keywords: 'book steam cleaning melbourne, schedule carpet cleaning online',
        canonicalPath: '/book-online',
        robots: 'index, follow'
      };

    case 'privacy-policy':
      return {
        title: `Privacy Policy${BRAND_SUFFIX}`,
        description: `Read the STEAMORA Cleaning privacy policy to understand how enquiry details, website analytics and third-party services are handled.`,
        canonicalPath: '/privacy-policy',
        robots: 'index, follow'
      };

    case 'terms':
      return {
        title: `Terms & Conditions${BRAND_SUFFIX}`,
        description: `Read the terms governing use of the STEAMORA Cleaning website, quote requests and booking enquiries in Melbourne, Australia.`,
        canonicalPath: '/terms',
        robots: 'index, follow'
      };

    case 'contact':
      return {
        title: `Contact Us | ${COMPANY_INFO.phone}${BRAND_SUFFIX}`,
        description: `Contact STEAMORA Cleaning in Melbourne. Call ${COMPANY_INFO.phone}, message on WhatsApp, or send an online enquiry for residential or commercial steam cleaning.`,
        keywords: 'contact steamora cleaning, steam cleaning phone melbourne, request cleaning quote melbourne',
        canonicalPath: '/contact',
        robots: 'index, follow'
      };

    case 'quote':
      return {
        title: `Free Steam Cleaning Quote${BRAND_SUFFIX}`,
        description: `Request a free steam cleaning estimate for your Melbourne home, apartment or commercial office from STEAMORA Cleaning.`,
        keywords: 'steam cleaning quote melbourne, carpet cleaning estimate',
        canonicalPath: '/quote',
        robots: 'index, follow'
      };

    case 'inquiry':
      return {
        title: `Customer Inquiry${BRAND_SUFFIX}`,
        description: `Send a direct cleaning inquiry to STEAMORA Cleaning in Melbourne via online form, WhatsApp or email.`,
        keywords: 'steam cleaning inquiry melbourne, whatsapp carpet cleaning quote',
        canonicalPath: '/inquiry',
        robots: 'index, follow'
      };

    case 'google-ads-landing':
      return {
        title: `Melbourne Steam Cleaning Quotes${BRAND_SUFFIX}`,
        description: `Fast quotes for carpet, couch, mattress, rug and office steam cleaning across Greater Melbourne. Call ${COMPANY_INFO.phone} or submit an online request.`,
        keywords: 'carpet cleaning melbourne quote, steam cleaning melbourne',
        canonicalPath: '/special-offer',
        robots: 'noindex, follow'
      };

    case 'not-found':
      return {
        title: `Page Not Found (404)${BRAND_SUFFIX}`,
        description: `The page you requested could not be found. Browse carpet, couch, mattress, rug, upholstery, blind and office cleaning services in Melbourne.`,
        robots: 'noindex, follow'
      };

    default:
      return {
        title: `STEAMORA Cleaning | Steam Cleaning Services Melbourne`,
        description: `Professional steam cleaning services in Melbourne for carpets, couches, mattresses, rugs, blinds and offices.`,
        canonicalPath: '/',
        robots: 'index, follow'
      };
  }
}

/**
 * Generates Schema.org FAQPage JSON-LD structured data for search engine visibility.
 */
export const generateFaqSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

export const generateBaseSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "CleaningService",
    "@id": `${BASE_URL}/#cleaningservice`,
    "name": "STEAMORA Cleaning",
    "image": `${BASE_URL}/images/carpet-cleaning.webp`,
    "url": BASE_URL,
    "telephone": COMPANY_INFO.phoneDisplay,
    "email": COMPANY_INFO.email,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "120 Collins Street",
      "addressLocality": "Melbourne",
      "addressRegion": "VIC",
      "postalCode": "3000",
      "addressCountry": "AU"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -37.8136,
      "longitude": 144.9631
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday"],
        "opens": "08:00",
        "closes": "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "08:30",
        "closes": "17:00"
      }
    ],
    "areaServed": [
      "Melbourne CBD",
      "Richmond",
      "South Yarra",
      "Docklands",
      "Southbank",
      "St Kilda",
      "Carlton",
      "Brunswick",
      "Hawthorn",
      "Toorak",
      "Fitzroy",
      "Brighton",
      "Bundoora"
    ],
    "sameAs": [
      COMPANY_INFO.social.facebook,
      COMPANY_INFO.social.instagram,
      COMPANY_INFO.social.linkedin
    ]
  };
};

export const generateServiceSchema = (
  serviceName: string,
  serviceUrl: string,
  description: string,
  image?: string,
  price?: number,
  priceFormatted?: string
) => {
  const imageUrl = image
    ? (image.startsWith('http') ? image : `${BASE_URL}${image}`)
    : `${BASE_URL}/images/carpet-cleaning.webp`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `${serviceName} Melbourne`,
    "serviceType": serviceName,
    "url": serviceUrl,
    "description": description,
    "image": imageUrl,
    "provider": {
      "@type": "CleaningService",
      "@id": `${BASE_URL}/#cleaningservice`,
      "name": "STEAMORA Cleaning",
      "url": BASE_URL,
      "telephone": COMPANY_INFO.phoneDisplay,
      "email": COMPANY_INFO.email,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "120 Collins Street",
        "addressLocality": "Melbourne",
        "addressRegion": "VIC",
        "postalCode": "3000",
        "addressCountry": "AU"
      }
    },
    "areaServed": {
      "@type": "City",
      "name": "Melbourne"
    },
    ...(price ? {
      "offers": {
        "@type": "Offer",
        "price": price.toString(),
        "priceCurrency": "AUD",
        "description": priceFormatted || `From $${price}`,
        "availability": "https://schema.org/InStock",
        "url": serviceUrl
      }
    } : {})
  };
};

export const generateBreadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, idx) => ({
    "@type": "ListItem",
    "position": idx + 1,
    "name": item.name,
    "item": item.path.startsWith('http') ? item.path : `${BASE_URL}${item.path}`
  }))
});

/**
 * Computes route-specific structured data (excluding the global CleaningService schema
 * so there are never duplicate entities). Returns null on 404 or home (static base schema).
 */
export function getRouteStructuredData(route: PageRoute, param?: string): object | null {
  const seo = getPageSeo(route, param);
  if (route === 'not-found' || route === 'home') {
    return null;
  }
  if (route === 'faq') {
    return generateFaqSchema();
  }
  if (seo.serviceData && seo.canonicalPath) {
    return generateServiceSchema(
      seo.serviceData.name,
      `${BASE_URL}${seo.canonicalPath}`,
      seo.description,
      seo.serviceData.image,
      seo.serviceData.price,
      seo.serviceData.priceFormatted
    );
  }
  if (seo.canonicalPath && seo.canonicalPath !== '/') {
    return generateBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: seo.title.split('|')[0].trim(), path: seo.canonicalPath }
    ]);
  }
  return null;
}

/**
 * Helper to update or create a <meta> element in <head>.
 */
function setMetaTag(attributeName: 'name' | 'property', attributeValue: string, content: string) {
  if (typeof document === 'undefined') return;

  let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Helper to update, create, or remove the canonical <link> element in <head>.
 */
function setCanonicalUrl(canonicalPath?: string) {
  if (typeof document === 'undefined') return;

  const existing = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalPath) {
    if (existing) existing.remove();
    return;
  }

  const url = canonicalPath.startsWith('http') ? canonicalPath : `${BASE_URL}${canonicalPath}`;
  let link = existing;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

export function setStructuredData(schema: object, id: string = 'schema-dynamic-jsonld') {
  if (typeof document === 'undefined') return;
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema, null, 2);
}

export function removeStructuredData(id: string) {
  if (typeof document === 'undefined') return;
  const script = document.getElementById(id);
  if (script) {
    script.remove();
  }
}

/**
 * Dynamically updates the document title, meta tags, canonical link, robots tag,
 * and structured data during client-side navigation.
 */
export function updatePageSeo(
  route: PageRoute,
  param?: string,
  overrides?: Partial<PageSeoConfig>
): PageSeoConfig {
  const baseSeo = getPageSeo(route, param);
  const resolvedSeo: PageSeoConfig = {
    ...baseSeo,
    ...overrides
  };

  if (typeof document === 'undefined') {
    return resolvedSeo;
  }

  document.title = resolvedSeo.title;
  setMetaTag('name', 'description', resolvedSeo.description);
  setMetaTag('name', 'robots', resolvedSeo.robots || 'index, follow');

  if (resolvedSeo.keywords) {
    setMetaTag('name', 'keywords', resolvedSeo.keywords);
  }

  setMetaTag('property', 'og:site_name', 'STEAMORA Cleaning');
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:locale', 'en_AU');
  setMetaTag('property', 'og:title', resolvedSeo.ogTitle || resolvedSeo.title);
  setMetaTag('property', 'og:description', resolvedSeo.ogDescription || resolvedSeo.description);

  setCanonicalUrl(resolvedSeo.canonicalPath);

  if (resolvedSeo.canonicalPath) {
    const fullUrl = resolvedSeo.canonicalPath.startsWith('http')
      ? resolvedSeo.canonicalPath
      : `${BASE_URL}${resolvedSeo.canonicalPath}`;
    setMetaTag('property', 'og:url', fullUrl);
  }

  const socialImage = resolvedSeo.ogImage
    ? (resolvedSeo.ogImage.startsWith('http') ? resolvedSeo.ogImage : `${BASE_URL}${resolvedSeo.ogImage}`)
    : `${BASE_URL}/images/carpet-cleaning.webp`;
  setMetaTag('property', 'og:image', socialImage);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', resolvedSeo.ogTitle || resolvedSeo.title);
  setMetaTag('name', 'twitter:description', resolvedSeo.ogDescription || resolvedSeo.description);
  setMetaTag('name', 'twitter:image', socialImage);

  removeStructuredData('faq-schema-jsonld');
  removeStructuredData('schema-faq-jsonld');

  const routeSchema = getRouteStructuredData(route, param);
  if (routeSchema) {
    setStructuredData(routeSchema, 'schema-dynamic-jsonld');
  } else {
    removeStructuredData('schema-dynamic-jsonld');
  }

  return resolvedSeo;
}

export function usePageSeo(
  route: PageRoute,
  param?: string,
  overrides?: Partial<PageSeoConfig>
) {
  useEffect(() => {
    updatePageSeo(route, param, overrides);
  }, [route, param, overrides?.title, overrides?.description]);
}
