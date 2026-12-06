import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORY_ORDER, RARITY_ORDER, type Skin } from '../src/types/skin';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKINS_PATH = resolve(ROOT, 'data/skins.json');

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
  } as Record<string, number>,
  rarities: {
    'Consumer Grade': 200,
    'Industrial Grade': 204,
    'Mil-Spec Grade': 446,
    Restricted: 311,
    Classified: 183,
    Covert: 807,
    Contraband: 1,
    Extraordinary: 94,
  } as Record<string, number>,
  topWeapons: {
    'AK-47': 61,
    'Glock-18': 59,
    P250: 58,
    'MAC-10': 57,
    AWP: 52,
    M4A4: 52,
  } as Record<string, number>,
};

function countBy(values: string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}

function pad(value: string | number, width: number): string {
  return String(value).padEnd(width, ' ');
}

const failures: string[] = [];

function check(condition: boolean, message: string): void {
  if (!condition) failures.push(message);
}

function assertCount(label: string, actual: number, expected: number): void {
  console.log(`${actual === expected ? 'PASS' : 'FAIL'} ${label}: ${actual} (expected ${expected})`);
  check(actual === expected, `${label} is ${actual}, expected ${expected}`);
}

async function main(): Promise<void> {
  const skins = JSON.parse(await readFile(SKINS_PATH, 'utf8')) as Skin[];
  const ids = skins.map((skin) => skin.id);
  const uniqueIds = new Set(ids);
  const categories = countBy(skins.map((skin) => skin.category));
  const rarities = countBy(skins.map((skin) => skin.rarity));
  const weapons = countBy(skins.map((skin) => skin.weapon));
  const collections = new Set(skins.flatMap((skin) => skin.collections));
  const missingImages = skins.filter((skin) => !/^https:\/\/\S+$/.test(skin.image));
  const incomplete = skins.filter((skin) => !skin.id || !skin.name || !skin.weapon);
  const badFloats = skins.filter(
    (skin) =>
      (skin.minFloat !== null && !Number.isFinite(skin.minFloat)) ||
      (skin.maxFloat !== null && !Number.isFinite(skin.maxFloat)) ||
      (skin.minFloat !== null &&
        skin.maxFloat !== null &&
        skin.minFloat > skin.maxFloat),
  );
  const missingWears = skins.filter((skin) => !Array.isArray(skin.wears));
  const missingCollections = skins.filter((skin) => !Array.isArray(skin.collections));

  console.log('=== Skin Index data validation ===');
  console.log(`Source: data/skins.json (${skins.length} rows)`);
  console.log('\n--- Totals ---');
  assertCount('finishes', skins.length, EXPECTED.finishes);
  assertCount('weapons', weapons.size, EXPECTED.weapons);
  assertCount('collections', collections.size, EXPECTED.collections);
  assertCount('unique ids', uniqueIds.size, skins.length);

  console.log('\n--- Categories ---');
  for (const category of CATEGORY_ORDER) {
    const count = categories.get(category) ?? 0;
    console.log(`${pad(category, 12)} ${count}`);
    assertCount(`category ${category}`, count, EXPECTED.categories[category]);
  }
  console.log('\n--- Rarities ---');
  for (const rarity of RARITY_ORDER) {
    const count = rarities.get(rarity) ?? 0;
    console.log(`${pad(rarity, 20)} ${count}`);
    assertCount(`rarity ${rarity}`, count, EXPECTED.rarities[rarity]);
  }
  for (const [rarity, count] of rarities) {
    if (!(RARITY_ORDER as readonly string[]).includes(rarity)) {
      console.log(`${pad(rarity, 20)} ${count}`);
      check(false, `unexpected rarity ${rarity}`);
    }
  }

  console.log('\n--- Top weapons ---');
  for (const [weapon, expected] of Object.entries(EXPECTED.topWeapons)) {
    const actual = weapons.get(weapon) ?? 0;
    console.log(`${pad(weapon, 12)} ${actual}`);
    assertCount(`weapon ${weapon}`, actual, expected);
  }

  console.log('\n--- Integrity ---');
  assertCount('images without https', missingImages.length, 0);
  assertCount('incomplete id/name/weapon', incomplete.length, 0);
  assertCount('invalid float ranges', badFloats.length, 0);
  assertCount('non-array wears', missingWears.length, 0);
  assertCount('non-array collections', missingCollections.length, 0);
  const vanilla = skins.filter((skin) => skin.finish === 'Vanilla').length;
  const nullFloats = skins.filter(
    (skin) => skin.minFloat === null || skin.maxFloat === null,
  ).length;
  const emptyWears = skins.filter((skin) => skin.wears.length === 0).length;
  console.log(`Vanilla finishes: ${vanilla}`);
  console.log(`Null floats: ${nullFloats}`);
  console.log(`Empty wears: ${emptyWears}`);

  if (failures.length > 0) {
    console.error('\nVALIDATION FAILED:');
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
  }
  console.log('\nVALIDATION PASSED');
}

main().catch((error) => {
  console.error('\nVALIDATION FAILED TO RUN:', error instanceof Error ? error.message : error);
  process.exit(1);
});
