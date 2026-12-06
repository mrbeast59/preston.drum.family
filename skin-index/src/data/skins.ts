import rawSkins from '../../data/skins.json';
import {
  CATEGORY_ORDER,
  RARITY_ORDER,
  type Skin,
} from '../types/skin';

export const skins = rawSkins as unknown as Skin[];

export interface WeaponMeta {
  name: string;
  category: string;
}

const weaponCategories = new Map<string, string>();
for (const skin of skins) {
  weaponCategories.set(skin.weapon, skin.category);
}

const weapons: WeaponMeta[] = [...weaponCategories.entries()]
  .map(([name, category]) => ({ name, category }))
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
};
