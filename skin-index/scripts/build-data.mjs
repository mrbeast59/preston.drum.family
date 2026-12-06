import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The scheduled refresh workflow opts into accepting new upstream totals;
// manual and strict runs keep the exact expectation checks below.
const REFRESH = process.env.SKIN_INDEX_REFRESH === '1';
const SOURCE =
  'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/skins.json';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = resolve(ROOT, 'data/skins.json');
const FALLBACK_RARITY_COLOR = '#8b8b8b';

const EXPECTED = {
  finishes: 2246,
  weapons: 63,
  collections: 94,
  categories: {
    Rifles: 489,
    Pistols: 440,
    SMGs: 304,
    Heavy: 216,
    Knives: 696,
    Gloves: 94,
    Equipment: 7,
  },
  rarities: {
    'Consumer Grade': 200,
    'Industrial Grade': 204,
    'Mil-Spec Grade': 446,
    Restricted: 311,
    Classified: 183,
    Covert: 807,
    Contraband: 1,
    Extraordinary: 94,
  },
  topWeapons: {
    'AK-47': 61,
    'Glock-18': 59,
    P250: 58,
    'MAC-10': 57,
    AWP: 52,
    M4A4: 52,
  },
};

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

function httpsImageUrl(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  if (/^http:\/\//i.test(trimmed)) return trimmed.replace(/^http:\/\//i, 'https://');
  if (/^https:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed.replace(/^\/+/, '')}`;
}

function uniqueNames(values) {
  if (!Array.isArray(values)) return [];
  const seen = new Set();
  const names = [];
  for (const value of values) {
    const name = typeof value?.name === 'string' ? value.name.trim() : '';
    if (name && !seen.has(name)) {
      seen.add(name);
      names.push(name);
    }
  }
  return names;
}

function finishFor(raw, name) {
  const pattern = typeof raw.pattern?.name === 'string' ? raw.pattern.name.trim() : '';
  if (pattern) return pattern;
  const pipe = name.lastIndexOf('|');
  if (pipe !== -1) {
    const suffix = name.slice(pipe + 1).trim();
    if (suffix) return suffix;
  }
  return 'Vanilla';
}

function finiteOrNull(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function normalise(rawRows) {
  const rows = new Map();

  for (const raw of rawRows) {
    const id = typeof raw?.id === 'string' ? raw.id.trim() : '';
    const name = typeof raw?.name === 'string' ? raw.name.trim() : '';
    if (!id || !name) continue;

    const collections = uniqueNames(raw.collections);
    const wears = uniqueNames(raw.wears);
    const existing = rows.get(id);

    if (existing) {
      existing.collections = [...new Set([...existing.collections, ...collections])];
      existing.wears = [...new Set([...existing.wears, ...wears])];
      existing.stattrak = existing.stattrak || Boolean(raw.stattrak);
      existing.souvenir = existing.souvenir || Boolean(raw.souvenir);
      if (!existing.image) existing.image = httpsImageUrl(raw.image);
      continue;
    }

    const rarity =
      typeof raw.rarity?.name === 'string' ? raw.rarity.name.trim() : 'Unknown';
    const rarityColorRaw =
      typeof raw.rarity?.color === 'string' ? raw.rarity.color.trim() : '';

    rows.set(id, {
      id,
      name,
      weapon: typeof raw.weapon?.name === 'string' ? raw.weapon.name.trim() : 'Unknown',
      category:
        typeof raw.category?.name === 'string' ? raw.category.name.trim() : 'Unknown',
      finish: finishFor(raw, name),
      rarity,
      rarityColor: HEX_COLOR.test(rarityColorRaw)
        ? rarityColorRaw.toLowerCase()
        : FALLBACK_RARITY_COLOR,
      minFloat: finiteOrNull(raw.min_float),
      maxFloat: finiteOrNull(raw.max_float),
      wears,
      collections,
      stattrak: Boolean(raw.stattrak),
      souvenir: Boolean(raw.souvenir),
      image: httpsImageUrl(raw.image),
    });
  }

  return [...rows.values()];
}

function countBy(values) {
  const counts = {};
  for (const value of values) counts[value] = (counts[value] ?? 0) + 1;
  return counts;
}

function assertEqual(label, actual, expected) {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

function main() {
  return (async () => {
    console.log(`[build-data] source: ${SOURCE}`);
    const response = await fetch(SOURCE, {
      headers: { 'user-agent': 'skin-index-data-pipeline' },
    });
    if (!response.ok) {
      throw new Error(`source request failed: HTTP ${response.status}`);
    }
    const raw = await response.json();
    if (!Array.isArray(raw) || raw.length === 0) {
      throw new Error('source did not contain a non-empty array');
    }

    const skins = normalise(raw);
    if (skins.length === 0) throw new Error('normalisation produced zero rows');

    const ids = skins.map((skin) => skin.id);
    const categoryCounts = countBy(skins.map((skin) => skin.category));
    const rarityCounts = countBy(skins.map((skin) => skin.rarity));
    const weaponCounts = countBy(skins.map((skin) => skin.weapon));
    const collectionNames = new Set(skins.flatMap((skin) => skin.collections));
    const weaponNames = Object.keys(weaponCounts);

    if (REFRESH) {
      console.log(
        '[build-data] refresh mode: exact totals may change; structural checks still enforced',
      );
    } else {
      assertEqual('finish count', skins.length, EXPECTED.finishes);
      assertEqual('weapon count', weaponNames.length, EXPECTED.weapons);
      assertEqual('collection count', collectionNames.size, EXPECTED.collections);
      for (const [category, count] of Object.entries(EXPECTED.categories)) {
        assertEqual(`category ${category}`, categoryCounts[category] ?? 0, count);
      }
      for (const [rarity, count] of Object.entries(EXPECTED.rarities)) {
        assertEqual(`rarity ${rarity}`, rarityCounts[rarity] ?? 0, count);
      }
      for (const [weapon, count] of Object.entries(EXPECTED.topWeapons)) {
        assertEqual(`weapon ${weapon}`, weaponCounts[weapon] ?? 0, count);
      }
    }
    assertEqual('unique id count', new Set(ids).size, skins.length);
    const badImages = skins.filter((skin) => !/^https:\/\/\S+$/.test(skin.image));
    assertEqual('images without https', badImages.length, 0);
    const incomplete = skins.filter((skin) => !skin.id || !skin.name || !skin.weapon);
    assertEqual('incomplete rows', incomplete.length, 0);

    await mkdir(dirname(OUTPUT), { recursive: true });
    await writeFile(OUTPUT, `${JSON.stringify(skins)}\n`, 'utf8');

    console.log(`[build-data] source rows: ${raw.length}`);
    console.log(`[build-data] finishes: ${skins.length}`);
    console.log(`[build-data] weapons: ${weaponNames.length}`);
    console.log(`[build-data] collections: ${collectionNames.size}`);
    console.log('[build-data] categories:');
    const categoryEntries = Object.entries(categoryCounts).sort(([a], [b]) =>
      a.localeCompare(b),
    );
    for (const [category, count] of categoryEntries) {
      console.log(`  ${category.padEnd(12)} ${count}`);
    }
    console.log('[build-data] rarities:');
    const rarityEntries = Object.entries(rarityCounts).sort(([a], [b]) =>
      a.localeCompare(b),
    );
    for (const [rarity, count] of rarityEntries) {
      console.log(`  ${rarity.padEnd(20)} ${count}`);
    }
    console.log('[build-data] top weapons:');
    const topWeaponEntries = Object.entries(weaponCounts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6);
    for (const [weapon, count] of topWeaponEntries) {
      console.log(`  ${weapon.padEnd(12)} ${count}`);
    }
    console.log(
      `[build-data] null finishes/floats/wears: ${
        skins.filter((skin) => skin.finish === 'Vanilla').length
      } / ${skins.filter((skin) => skin.minFloat === null || skin.maxFloat === null).length} / ${
        skins.filter((skin) => skin.wears.length === 0).length
      }`,
    );
    console.log(`[build-data] wrote ${OUTPUT}`);
  })();
}

main().catch((error) => {
  console.error('[build-data] FAILED:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
