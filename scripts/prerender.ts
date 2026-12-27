import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PRERENDER_ROUTES } from '../src/utils/routes';
import { BASE_URL } from '../src/utils/seo';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_DIR = path.resolve(ROOT_DIR, 'dist-ssr');
const SSR_ENTRY = path.resolve(SSR_DIR, 'entry-server.js');
const TEMPLATE_PATH = path.resolve(DIST_DIR, 'index.html');

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function upsertMeta(html: string, attr: 'name' | 'property', key: string, content: string): string {
  const escaped = escapeAttr(content);
  const regex = new RegExp(`<meta\\s+[^>]*${attr}="${key}"[^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function removeMeta(html: string, attr: 'name' | 'property', key: string): string {
  const regex = new RegExp(`\\s*<meta\\s+[^>]*${attr}="${key}"[^>]*>\\s*`, 'gi');
  return html.replace(regex, '\n');
}

function setCanonical(html: string, canonicalUrl: string | null): string {
  const regex = /\s*<link\s+[^>]*rel="canonical"[^>]*>\s*/gi;
  if (!canonicalUrl) {
    return html.replace(regex, '\n');
  }
  const tag = `<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`;
  if (regex.test(html)) {
    return html.replace(regex, `\n    ${tag}\n`);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function removeJsonLdById(html: string, id: string): string {
  const regex = new RegExp(`\\s*<script[^>]*id="${id}"[^>]*>[\\s\\S]*?<\\/script>\\s*`, 'gi');
  return html.replace(regex, '\n');
}

function safeJsonLd(data: object): string {
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

async function run() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing dist/index.html template at ${TEMPLATE_PATH}`);
  }
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error(`Missing SSR bundle at ${SSR_ENTRY}`);
  }

  // Inline the stylesheet so the first paint does not wait for a second request
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf-8').replace(
    /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/,
    (_tag, href: string) => `<style>${fs.readFileSync(path.join(DIST_DIR, href), 'utf-8')}</style>`
  );
  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const renderRoute = ssrModule.renderRoute as (urlPath: string) => {
    html: string;
    seo: {
      title: string;
      description: string;
      keywords?: string;
      ogTitle?: string;
      ogDescription?: string;
      ogImage?: string;
      canonicalPath?: string;
      robots?: string;
    };
    route: string;
    param: string;
    jsonLd: object | null;
    isNotFound: boolean;
  };

  for (const entry of PRERENDER_ROUTES) {
    const rendered = renderRoute(entry.path);
    const { seo, jsonLd, isNotFound } = rendered;

    let pageHtml = template;

    // Title
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);

    // Description, robots, keywords
    pageHtml = upsertMeta(pageHtml, 'name', 'description', seo.description);
    pageHtml = upsertMeta(pageHtml, 'name', 'robots', seo.robots || 'index, follow');
    if (seo.keywords) {
      pageHtml = upsertMeta(pageHtml, 'name', 'keywords', seo.keywords);
    } else {
      pageHtml = removeMeta(pageHtml, 'name', 'keywords');
    }

    // Canonical & OG URL (omitted on 404 page)
    const canonicalUrl = !isNotFound && seo.canonicalPath
      ? (seo.canonicalPath.startsWith('http') ? seo.canonicalPath : `${BASE_URL}${seo.canonicalPath}`)
      : null;
    pageHtml = setCanonical(pageHtml, canonicalUrl);
    if (canonicalUrl) {
      pageHtml = upsertMeta(pageHtml, 'property', 'og:url', canonicalUrl);
    } else {
      pageHtml = removeMeta(pageHtml, 'property', 'og:url');
    }

    // Open Graph & Twitter tags
    const socialTitle = seo.ogTitle || seo.title;
    const socialDescription = seo.ogDescription || seo.description;
    const socialImage = seo.ogImage
      ? (seo.ogImage.startsWith('http') ? seo.ogImage : `${BASE_URL}${seo.ogImage}`)
      : `${BASE_URL}/images/carpet-cleaning.webp`;

    pageHtml = upsertMeta(pageHtml, 'property', 'og:site_name', 'STEAMORA Cleaning');
    pageHtml = upsertMeta(pageHtml, 'property', 'og:type', 'website');
    pageHtml = upsertMeta(pageHtml, 'property', 'og:locale', 'en_AU');
    pageHtml = upsertMeta(pageHtml, 'property', 'og:title', socialTitle);
    pageHtml = upsertMeta(pageHtml, 'property', 'og:description', socialDescription);
    pageHtml = upsertMeta(pageHtml, 'property', 'og:image', socialImage);

    pageHtml = upsertMeta(pageHtml, 'name', 'twitter:card', 'summary_large_image');
    pageHtml = upsertMeta(pageHtml, 'name', 'twitter:title', socialTitle);
    pageHtml = upsertMeta(pageHtml, 'name', 'twitter:description', socialDescription);
    pageHtml = upsertMeta(pageHtml, 'name', 'twitter:image', socialImage);

    // Structured data: strip any duplicate FAQ tags & strip business schema from 404
    pageHtml = removeJsonLdById(pageHtml, 'faq-schema-jsonld');
    pageHtml = removeJsonLdById(pageHtml, 'schema-faq-jsonld');
    pageHtml = removeJsonLdById(pageHtml, 'schema-dynamic-jsonld');
    if (isNotFound) {
      pageHtml = removeJsonLdById(pageHtml, 'schema-business-jsonld');
    } else if (jsonLd) {
      const schemaScript = `<script id="schema-dynamic-jsonld" type="application/ld+json">\n${safeJsonLd(jsonLd)}\n    </script>`;
      pageHtml = pageHtml.replace('</head>', `    ${schemaScript}\n  </head>`);
    }

    // Inject prerendered HTML into #root
    pageHtml = pageHtml.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${rendered.html}</div>`
    );

    const outPath = path.resolve(DIST_DIR, entry.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
  }

  // Clean up temporary SSR build folder
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log(`[prerender] Generated ${PRERENDER_ROUTES.length} static HTML files in dist/`);
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
