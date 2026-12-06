import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { httpsImageUrl, normaliseSkins, type RawSkin } from '../src/data/normalise';

const SKINS_URL =
  'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json';
const COLLECTIONS_URL =
  'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/collections.json';
const BASE_WEAPONS_URL =
  'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/base_weapons.json';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKINS_PATH = resolve(ROOT, 'data/skins.json');
const COLLECTIONS_PATH = resolve(ROOT, 'data/collections.json');
const BASE_WEAPONS_PATH = resolve(ROOT, 'data/base-weapons.json');

interface RawCollection {
  id?: string | null;
  name?: string | null;
  image?: string | null;
}

interface RawBaseWeapon {
  id?: string | null;
  name?: string | null;
  category?: { name?: string | null } | null;
}

async function getJson<T>(url: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, { headers: { 'user-agent': 'skin-index-data-pipeline' } });
  } catch (error) {
    throw new Error(`network request failed for ${url}: ${String(error)}`);
  }
  if (!response.ok) {
    throw new Error(`request failed for ${url}: HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

async function main(): Promise<void> {
  console.log(`[fetch-skins] source: ${SKINS_URL}`);
  const raw = await getJson<unknown>(SKINS_URL);
  if (!Array.isArray(raw) || raw.length === 0) {
    throw new Error('skins.json did not contain a non-empty array; refusing to write data');
  }

  const skins = normaliseSkins(raw as RawSkin[]);
  if (skins.length === 0) {
    throw new Error('normalisation produced zero rows; refusing to write data');
  }

  console.log(`[fetch-skins] source rows: ${raw.length}`);
  console.log(`[fetch-skins] normalised unique finishes: ${skins.length}`);

  const rawCollections = await getJson<unknown>(COLLECTIONS_URL);
  if (!Array.isArray(rawCollections) || rawCollections.length === 0) {
    throw new Error('collections.json did not contain a non-empty array');
  }
  const collections = (rawCollections as RawCollection[])
    .map((entry) => ({
      id: typeof entry.id === 'string' ? entry.id : '',
      name: typeof entry.name === 'string' ? entry.name : '',
      image: httpsImageUrl(entry.image),
    }))
    .filter((entry) => entry.id && entry.name);

  const rawBaseWeapons = await getJson<unknown>(BASE_WEAPONS_URL);
  if (!Array.isArray(rawBaseWeapons) || rawBaseWeapons.length === 0) {
    throw new Error('base_weapons.json did not contain a non-empty array');
  }
  const baseWeapons = (rawBaseWeapons as RawBaseWeapon[])
    .map((entry) => ({
      id: typeof entry.id === 'string' ? entry.id : '',
      name: typeof entry.name === 'string' ? entry.name : '',
      category:
        typeof entry.category?.name === 'string' ? entry.category.name : '',
    }))
    .filter((entry) => entry.id && entry.name);

  await mkdir(dirname(SKINS_PATH), { recursive: true });
  await writeFile(SKINS_PATH, `${JSON.stringify(skins, null, 0)}\n`, 'utf8');
  await writeFile(COLLECTIONS_PATH, `${JSON.stringify(collections, null, 0)}\n`, 'utf8');
  await writeFile(BASE_WEAPONS_PATH, `${JSON.stringify(baseWeapons, null, 0)}\n`, 'utf8');

  const weapons = new Set(skins.map((skin) => skin.weapon)).size;
  console.log(`[fetch-skins] weapons with finishes: ${weapons}`);
  console.log(`[fetch-skins] base weapon roster: ${baseWeapons.length}`);
  console.log(`[fetch-skins] collections index: ${collections.length}`);
  console.log(`[fetch-skins] wrote ${SKINS_PATH}`);
  console.log(`[fetch-skins] wrote ${COLLECTIONS_PATH}`);
  console.log(`[fetch-skins] wrote ${BASE_WEAPONS_PATH}`);
}

main().catch((error) => {
  console.error('[fetch-skins] FAILED:', error instanceof Error ? error.message : error);
  console.error('[fetch-skins] No data file was substituted or invented.');
  process.exit(1);
});
