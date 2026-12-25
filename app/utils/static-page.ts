import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ASSET_BASE } from '@/utils/seo';

const STATIC_PAGE_ROOT = path.join(
  process.cwd(),
  'app',
  'content',
  'lyra-v6.0.6',
);

const ASSET_DIR = 'lyrawork-homepage-v6-assets/';
const ASSET_PREFIX = `${ASSET_BASE}/`;

/**
 * Reads a delivered static page fragment and adapts only its deployment-facing links.
 */
export async function readStaticPage(fileName: string): Promise<string> {
  const html = await readFile(path.join(STATIC_PAGE_ROOT, fileName), 'utf8');

  return html
    .replaceAll(`"${ASSET_DIR}`, `"${ASSET_PREFIX}`)
    .replaceAll('href="index.html#', 'href="/#')
    .replaceAll('href="index.html"', 'href="/"')
    .replaceAll('href="privacy-policy.html"', 'href="/privacy-policy"')
    .replaceAll('href="service-terms.html"', 'href="/service-terms"');
}
