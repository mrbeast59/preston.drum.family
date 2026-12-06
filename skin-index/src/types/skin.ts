/** One row per weapon finish. Every field is derived from the source dataset. */
export interface Skin {
  id: string;
  name: string;
  weapon: string;
  category: string;
  finish: string;
  rarity: string;
  rarityColor: string;
  minFloat: number | null;
  maxFloat: number | null;
  wears: string[];
  collections: string[];
  stattrak: boolean;
  souvenir: boolean;
  image: string;
}

export const RARITY_ORDER = [
  'Consumer Grade',
  'Industrial Grade',
  'Mil-Spec Grade',
  'Restricted',
  'Classified',
  'Covert',
  'Contraband',
  'Extraordinary',
] as const;

export const RARITY_LABELS: Record<string, string> = {
  'Consumer Grade': 'Consumer',
  'Industrial Grade': 'Industrial',
  'Mil-Spec Grade': 'Mil-Spec',
  Restricted: 'Restricted',
  Classified: 'Classified',
  Covert: 'Covert',
  Contraband: 'Contraband',
  Extraordinary: '★ Extraordinary',
};

export const CATEGORY_ORDER = [
  'Rifles',
  'Pistols',
  'SMGs',
  'Heavy',
  'Knives',
  'Gloves',
  'Equipment',
] as const;

export const WEAR_ORDER = [
  'Factory New',
  'Minimal Wear',
  'Field-Tested',
  'Well-Worn',
  'Battle-Scarred',
] as const;

export type SortKey = 'name' | 'weapon' | 'rarity' | 'float';

export interface FilterState {
  q: string;
  category: string;
  weapons: string[];
  rarities: string[];
  collections: string[];
  stattrak: boolean;
  souvenir: boolean;
  wear: string;
  sort: SortKey;
}

export interface FilterCounts {
  categories: Record<string, number>;
  weapons: Record<string, number>;
  rarities: Record<string, number>;
  collections: Record<string, number>;
  wears: Record<string, number>;
}

export type StoreReason = 'init' | 'query' | 'filters' | 'sort' | 'reset' | 'url';

export interface StoreChange {
  state: FilterState;
  results: readonly Skin[];
  counts: FilterCounts;
  reason: StoreReason;
}

export interface FilterStore {
  getState(): FilterState;
  getResults(): readonly Skin[];
  getCounts(): FilterCounts;
  setQuery(query: string): void;
  setCategory(category: string): void;
  setSort(sort: SortKey): void;
  setCollection(collection: string): void;
  toggleWeapon(weapon: string): void;
  toggleRarity(rarity: string): void;
  toggleCollection(collection: string): void;
  setWear(wear: string): void;
  setFlag(flag: 'stattrak' | 'souvenir', on: boolean): void;
  clear(): void;
  subscribe(listener: (change: StoreChange) => void): () => void;
}

export interface GridHandle {
  refresh(): void;
  scrollToTop(): void;
}

export interface DetailHandle {
  open(skin: Skin): void;
  close(): void;
  isOpen(): boolean;
}
