import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The scheduled refresh workflow opts into accepting new upstream totals;
// manual and strict runs keep the exact expectation checks below.
const REFRESH = process.env.SKIN_INDEX_REFRESH === '1';
const SOURCE =
  'https://raw.githubusercontent.com/ByMykel/CSGO-API/main/public/api/en/crates.json';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT = resolve(ROOT, 'data/cases.json');
const FALLBACK_RARITY_COLOR = '#8b8b8b';

const EXPECTED = {
  cases: 42,
  items: 657,
  emptyCases: 0,
  mainRarities: ['Classified', 'Covert', 'Mil-Spec Grade', 'Restricted'],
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

function normaliseDate(value) {
  const text = typeof value === 'string' ? value.trim() : '';
  const match = /^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/.exec(text);
  if (!match) return '';
  const [, year, month, day] = match;
  const monthNumber = Number(month);
  const dayNumber = Number(day);
  if (monthNumber < 1 || monthNumber > 12 || dayNumber < 1 || dayNumber > 31) {
    return '';
  }
  return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
}

function mapItem(raw) {
  const name = typeof raw?.name === 'string' ? raw.name.trim() : '';
  if (!name) return null;
  const rarity =
    typeof raw.rarity?.name === 'string' ? raw.rarity.name.trim() : 'Unknown';
  const colour =
    typeof raw.rarity?.color === 'string' ? raw.rarity.color.trim() : '';
  return {
    n: name,
    r: rarity,
    c: HEX_COLOR.test(colour) ? colour.toLowerCase() : FALLBACK_RARITY_COLOR,
    img: httpsImageUrl(raw.image),
  };
}

/** The API lists the same rare finish more than once across cases. Keep the first. */
function uniqueByName(rows) {
  const seen = new Set();
  const unique = [];
  for (const row of rows) {
    if (!row || seen.has(row.n)) continue;
    seen.add(row.n);
    unique.push(row);
  }
  return unique;
}

function assertEqual(label, actual, expected) {
  if (actual !== expected) {
    throw new Error(`${label}: expected ${expected}, got ${actual}`);
  }
}

function main() {
  return (async () => {
    console.log(`[build-cases] source: ${SOURCE}`);
    const response = await fetch(SOURCE, {
      headers: { 'user-agent': 'skin-index-case-pipeline' },
    });
    if (!response.ok) {
      throw new Error(`source request failed: HTTP ${response.status}`);
    }
    const raw = await response.json();
    if (!Array.isArray(raw) || raw.length === 0) {
      throw new Error('source did not contain a non-empty array');
    }

    const sourceCases = raw.filter((entry) => entry?.type === 'Case');
    let rawItems = 0;
    let rawRare = 0;
    let duplicateItems = 0;
    let duplicateRare = 0;

    const cases = sourceCases.map((entry) => {
      const itemsRaw = (entry.contains ?? []).map(mapItem).filter(Boolean);
      const rareRaw = (entry.contains_rare ?? []).map(mapItem).filter(Boolean);
      const items = uniqueByName(itemsRaw);
      const rare = uniqueByName(rareRaw);
      rawItems += itemsRaw.length;
      rawRare += rareRaw.length;
      duplicateItems += itemsRaw.length - items.length;
      duplicateRare += rareRaw.length - rare.length;
      return {
        id: typeof entry.id === 'string' ? entry.id : String(entry.id ?? ''),
        name: typeof entry.name === 'string' ? entry.name.trim() : '',
        date: normaliseDate(entry.first_sale_date),
        img: httpsImageUrl(entry.image),
        items,
        rare,
      };
    });

    cases.sort((a, b) => {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return b.date.localeCompare(a.date);
    });

    const totalItems = cases.reduce((sum, entry) => sum + entry.items.length, 0);
    const totalRare = cases.reduce((sum, entry) => sum + entry.rare.length, 0);
    const emptyCases = cases.filter((entry) => entry.items.length === 0).length;
    const sizes = cases.map((entry) => entry.items.length);
    const maxRareCase = cases.reduce(
      (best, entry) => (entry.rare.length > best.rare.length ? entry : best),
      cases[0],
    );
    const mainRarities = [
      ...new Set(cases.flatMap((entry) => entry.items.map((item) => item.r))),
    ].sort();
    const rareRarities = [
      ...new Set(cases.flatMap((entry) => entry.rare.map((item) => item.r))),
    ].sort();
    const allImages = [
      ...cases.map((entry) => entry.img),
      ...cases.flatMap((entry) => entry.items.map((item) => item.img)),
      ...cases.flatMap((entry) => entry.rare.map((item) => item.img)),
    ];
    const missingImages = allImages.filter((url) => !url).length;
    const insecureImages = allImages.filter(
      (url) => url && !/^https:\/\/\S+$/.test(url),
    ).length;

    if (cases.length === 0) throw new Error('normalisation produced zero cases');

    if (REFRESH) {
      console.log(
        '[build-cases] refresh mode: exact totals may change; structural checks still enforced',
      );
      for (const rarity of EXPECTED.mainRarities) {
        if (!mainRarities.includes(rarity)) {
          throw new Error(
            `main rarity tier missing: ${rarity} (found: ${mainRarities.join(', ')})`,
          );
        }
      }
    } else {
      assertEqual('case count', cases.length, EXPECTED.cases);
      assertEqual('contained item count', totalItems, EXPECTED.items);
      assertEqual(
        'main rarity tiers',
        mainRarities.join(', '),
        EXPECTED.mainRarities.join(', '),
      );
    }
    assertEqual('cases with an empty item list', emptyCases, EXPECTED.emptyCases);
    if (!rareRarities.includes('Extraordinary')) {
      throw new Error(
        `rare list is missing Extraordinary (found: ${rareRarities.join(', ')})`,
      );
    }
    assertEqual('items/cases missing an image', missingImages, 0);
    assertEqual('non-https images', insecureImages, 0);

    await mkdir(dirname(OUTPUT), { recursive: true });
    await writeFile(OUTPUT, `${JSON.stringify(cases)}\n`, 'utf8');

    console.log(`[build-cases] source containers: ${raw.length}`);
    console.log(`[build-cases] weapon cases: ${cases.length}`);
    console.log(
      `[build-cases] contained items: ${totalItems} (${Math.min(...sizes)}-${Math.max(
        ...sizes,
      )} per case)`,
    );
    console.log(`[build-cases] cases with no items: ${emptyCases}`);
    console.log(`[build-cases] main rarity tiers: ${mainRarities.join(', ')}`);
    console.log(`[build-cases] rare rarity tiers: ${rareRarities.join(', ')}`);
    console.log(
      `[build-cases] deduped items: ${rawItems} -> ${totalItems} (${duplicateItems} removed)`,
    );
    console.log(
      `[build-cases] deduped rare: ${rawRare} -> ${totalRare} (${duplicateRare} removed)`,
    );
    console.log(
      `[build-cases] max rare list: ${maxRareCase.rare.length} (${maxRareCase.name})`,
    );
    console.log(
      `[build-cases] date range: ${cases[cases.length - 1].date} -> ${cases[0].date}`,
    );
    console.log(`[build-cases] images: ${missingImages} missing, ${insecureImages} non-https`);
    console.log(`[build-cases] wrote ${OUTPUT}`);
  })();
}

main().catch((error) => {
  console.error(
    '[build-cases] FAILED:',
    error instanceof Error ? error.message : error,
  );
  process.exitCode = 1;
});
