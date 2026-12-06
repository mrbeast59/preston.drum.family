import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RARITY_ORDER, type Skin } from '../src/types/skin';

interface CollectionIndexEntry {
  id: string;
  name: string;
  image: string;
}

interface BaseWeaponEntry {
  id: string;
  name: string;
  category: string;
}

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKINS_PATH = resolve(ROOT, 'data/skins.json');
const COLLECTIONS_PATH = resolve(ROOT, 'data/collections.json');
const BASE_WEAPONS_PATH = resolve(ROOT, 'data/base-weapons.json');

// Non-skin entities in the base weapon index: grenades, C4, default knives
// and gloves, and the Medi-Shot tool. The remaining entries are the 63
// weapons that must each have at least one finish.
const NON_SKIN_CATEGORIES = new Set(['Grenades', 'C4']);
const NON_SKIN_NAMES = new Set([
  'Knife',
  'Default T Gloves',
  'Default CT Gloves',
  'Medi-Shot',
]);

const failures: string[] = [];

function check(condition: boolean, message: string): void {
  if (!condition) failures.push(message);
}

function countBy(values: string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return counts;
}

function pad(value: string | number, width: number): string {
  return String(value).padEnd(width, ' ');
}

async function main(): Promise<void> {
  const skins = JSON.parse(await readFile(SKINS_PATH, 'utf8')) as Skin[];
  const collections = JSON.parse(
    await readFile(COLLECTIONS_PATH, 'utf8'),
  ) as CollectionIndexEntry[];
  const baseWeapons = JSON.parse(
    await readFile(BASE_WEAPONS_PATH, 'utf8'),
  ) as BaseWeaponEntry[];
  const roster = baseWeapons.filter(
    (weapon) =>
      !NON_SKIN_CATEGORIES.has(weapon.category) && !NON_SKIN_NAMES.has(weapon.name),
  );
  const rosterNames = new Set(roster.map((weapon) => weapon.name));

  console.log('=== Skin Index data validation ===');
  console.log(`Source: data/skins.json (${skins.length} rows)`);

  const ids = skins.map((skin) => skin.id);
  const uniqueIds = new Set(ids);
  const weapons = countBy(skins.map((skin) => skin.weapon));
  const rarities = countBy(skins.map((skin) => skin.rarity));
  const referencedCollections = countBy(skins.flatMap((skin) => skin.collections));
  const collectionNames = new Set(collections.map((entry) => entry.name));
  const knifeFinishes = skins.filter((skin) => skin.category === 'Knives').length;
  const nullFloats = skins.filter(
    (skin) => skin.minFloat === null || skin.maxFloat === null,
  ).length;

  console.log(`Total finishes: ${skins.length}`);
  console.log(`Weapons with finishes: ${weapons.size}`);
  console.log(`Skin-bearing weapon roster: ${roster.length}`);
  console.log(`Collections referenced: ${referencedCollections.size}`);
  console.log(`Collections in index: ${collections.length}`);
  console.log(`Knife finishes: ${knifeFinishes}`);
  console.log(`Null min/max float rows: ${nullFloats}`);

  console.log('\n--- Weapons ---');
  for (const [weapon, count] of [...weapons.entries()].sort((a, b) =>
    a[0].localeCompare(b[0]),
  )) {
    console.log(`${pad(weapon, 24)} ${count}`);
  }

  console.log('\n--- Rarities ---');
  for (const rarity of RARITY_ORDER) {
    console.log(`${pad(rarity, 20)} ${rarities.get(rarity) ?? 0}`);
  }
  for (const [rarity, count] of rarities) {
    if (!(RARITY_ORDER as readonly string[]).includes(rarity)) {
      console.log(`${pad(rarity, 20)} ${count}`);
    }
  }

  console.log('\n--- Collections (referenced) ---');
  for (const [collection, count] of [...referencedCollections.entries()].sort((a, b) =>
    a[0].localeCompare(b[0]),
  )) {
    console.log(`${pad(collection, 48)} ${count}`);
  }

  const unknownCollections = [...referencedCollections.keys()].filter(
    (name) => !collectionNames.has(name),
  );
  const missingImages = skins.filter((skin) => !/^https:\/\//.test(skin.imageUrl));
  const emptyIds = skins.filter((skin) => !skin.id || !skin.name || !skin.weapon);
  const emptyRosterWeapons = roster.filter((weapon) => (weapons.get(weapon.name) ?? 0) === 0);
  const weaponsOutsideRoster = [...weapons.keys()].filter(
    (weapon) => !rosterNames.has(weapon),
  );

  console.log('\n--- Checks ---');
  const totalOk = skins.length >= 2000;
  console.log(`${totalOk ? 'PASS' : 'FAIL'} total >= 2000 (${skins.length})`);
  const weaponsOk =
    roster.length >= 63 &&
    emptyRosterWeapons.length === 0 &&
    weaponsOutsideRoster.length === 0;
  console.log(
    `${weaponsOk ? 'PASS' : 'FAIL'} weapon coverage (${roster.length} roster weapons, ${
      emptyRosterWeapons.length
    } empty, ${weaponsOutsideRoster.length} outside roster)`,
  );
  const dedupeOk = uniqueIds.size === ids.length;
  console.log(
    `${dedupeOk ? 'PASS' : 'FAIL'} no duplicate ids (${ids.length} rows, ${
      uniqueIds.size
    } unique)`,
  );
  const collectionsOk = unknownCollections.length === 0;
  console.log(
    `${collectionsOk ? 'PASS' : 'FAIL'} collection index (${
      unknownCollections.length
    } unknown)`,
  );
  const imagesOk = missingImages.length === 0;
  console.log(
    `${imagesOk ? 'PASS' : 'FAIL'} all image URLs use https (${missingImages.length} bad)`,
  );
  const fieldsOk = emptyIds.length === 0;
  console.log(
    `${fieldsOk ? 'PASS' : 'FAIL'} id/name/weapon present (${emptyIds.length} incomplete)`,
  );

  check(totalOk, `total ${skins.length} is below 2000`);
  check(
    weaponsOk,
    `weapon coverage is incomplete (empty: ${emptyRosterWeapons
      .map((weapon) => weapon.name)
      .join(', ')}; outside roster: ${weaponsOutsideRoster.join(', ')})`,
  );
  check(dedupeOk, 'duplicate ids exist');
  check(collectionsOk, `unknown collections: ${unknownCollections.join(', ')}`);
  check(imagesOk, 'some image URLs are not https');
  check(fieldsOk, 'some rows are missing id/name/weapon');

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
