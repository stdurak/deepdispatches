import type { IncomingMessage, ServerResponse } from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://www.deepdispatches.com';
const FALLBACK_IMAGE = `${SITE_URL}/orca-cover.jpg`;
const DISPATCHES_DIR = path.join(process.cwd(), 'src/content/dispatches');

interface DossierJson {
  id?: string;
  slug?: string;
  title?: string;
  subtitle?: string;
  summary?: string;
  hero?: {
    videoSrc?: string;
    posterSrc?: string;
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function toAbsoluteUrl(imagePath?: string): string {
  if (!imagePath) return FALLBACK_IMAGE;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  const normalized = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  return `${SITE_URL}${normalized}`;
}

function findDossierBySlugOrId(slug: string): DossierJson | null {
  const safeSlug = path.basename(slug);
  const directPath = path.join(DISPATCHES_DIR, `${safeSlug}.json`);

  if (fs.existsSync(directPath)) {
    return JSON.parse(fs.readFileSync(directPath, 'utf-8')) as DossierJson;
  }

  if (!fs.existsSync(DISPATCHES_DIR)) return null;

  const files = fs
    .readdirSync(DISPATCHES_DIR)
    .filter((file: string) => file.endsWith('.json'));

  for (const file of files) {
    const fullPath = path.join(DISPATCHES_DIR, file);
    const data = JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as DossierJson;
    if (data.slug === safeSlug || data.id === safeSlug) {
      return data;
    }
  }

  return null;
}

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const requestUrl = new URL(
    req.url || '/',
    `https://${req.headers.host || 'www.deepdispatches.com'}`
  );
  const slug = requestUrl.searchParams.get('slug') || '';
  const dossier = slug ? findDossierBySlugOrId(slug) : null;

  const distIndexPath = path.join(process.cwd(), 'dist/index.html');
  const rootIndexPath = path.join(process.cwd(), 'index.html');
  const indexPath = fs.existsSync(distIndexPath) ? distIndexPath : rootIndexPath;

  let html = fs.readFileSync(indexPath, 'utf-8');

  if (dossier) {
    const title = escapeHtml(dossier.title || 'Deep Dispatches');
    const description = escapeHtml(
      dossier.summary ||
        dossier.subtitle ||
        'Interactive, immersive, and deeply researched ecological investigations.'
    );
    const image = escapeHtml(toAbsoluteUrl(dossier.hero?.posterSrc));
    const url = escapeHtml(`${SITE_URL}/dispatch/${encodeURIComponent(slug)}`);

    html = html
      .replace(/<title>.*?<\/title>/i, `<title>${title} — Deep Dispatches</title>`)
      .replace(
        /<meta\s+property=["']og:title["'][^>]*>/i,
        `<meta property="og:title" content="${title}" />`
      )
      .replace(
        /<meta\s+property=["']og:description["'][^>]*>/i,
        `<meta property="og:description" content="${description}" />`
      )
      .replace(
        /<meta\s+property=["']og:image["'][^>]*>/i,
        `<meta property="og:image" content="${image}" />`
      )
      .replace(
        /<meta\s+property=["']og:url["'][^>]*>/i,
        `<meta property="og:url" content="${url}" />`
      )
      .replace(
        /<meta\s+name=["']twitter:title["'][^>]*>/i,
        `<meta name="twitter:title" content="${title}" />`
      )
      .replace(
        /<meta\s+name=["']twitter:description["'][^>]*>/i,
        `<meta name="twitter:description" content="${description}" />`
      )
      .replace(
        /<meta\s+name=["']twitter:image["'][^>]*>/i,
        `<meta name="twitter:image" content="${image}" />`
      );
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  res.end(html);
}