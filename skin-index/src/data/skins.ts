import rawSkins from '../../data/skins.json';
import rawCollections from '../../data/collections.json';
import {
  CATEGORY_ORDER,
  RARITY_ORDER,
  type Skin,
} from '../types/skin';

export const skins = rawSkins as unknown as Skin[];

export interface CollectionMeta {
  id: string;
  name: string;
  image: string;
}

export const collectionIndex = rawCollections as unknown as CollectionMeta[];

export interface WeaponMeta {
  name: string;
  category: string;
  count: number;
}

const weaponCounts = new Map<string, { category: string; count: number }>();
for (const skin of skins) {
  const entry = weaponCounts.get(skin.weapon) ?? { category: skin.category, count: 0 };
  entry.count += 1;
  weaponCounts.set(skin.weapon, entry);
}

export const weapons: WeaponMeta[] = [...weaponCounts.entries()]
  .map(([name, meta]) => ({ name, category: meta.category, count: meta.count }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const weaponGroups: { category: string; weapons: WeaponMeta[] }[] = CATEGORY_ORDER.map(
  (category) => ({
    category,
    weapons: weapons.filter((weapon) => weapon.category === category),
  }),
).filter((group) => group.weapons.length > 0);

const unknownCategories = [...new Set(weapons.map((weapon) => weapon.category))].filter(
  (category) => !(CATEGORY_ORDER as readonly string[]).includes(category),
);
for (const category of unknownCategories) {
  weaponGroups.push({
    category,
    weapons: weapons.filter((weapon) => weapon.category === category),
  });
}

export const rarityMeta = RARITY_ORDER.map((name) => {
  const skin = skins.find((entry) => entry.rarity === name);
  return {
    name,
    color: skin?.rarityColor ?? '#8b8b8b',
    count: skins.filter((entry) => entry.rarity === name).length,
  };
});

const referencedCollections = new Set(skins.flatMap((skin) => skin.collections));

export const collectionNames = [...referencedCollections].sort((a, b) =>
  a.localeCompare(b),
);

export const totals = {
  skins: skins.length,
  weapons: weapons.length,
  collections: referencedCollections.size,
  knives: skins.filter((skin) => skin.category === 'Knives').length,
  stattrak: skins.filter((skin) => skin.stattrak).length,
  souvenir: skins.filter((skin) => skin.souvenir).length,
};
