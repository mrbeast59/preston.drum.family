/** One contained finish in a weapon case. Keys are shortened in the JSON file. */
export interface CaseItem {
  n: string;
  r: string;
  c: string;
  img: string;
}

/** A weapon case and its deduped contents. */
export interface WeaponCase {
  id: string;
  name: string;
  date: string;
  img: string;
  items: CaseItem[];
  rare: CaseItem[];
}

/** Main drop tiers, rarest first for display. */
export const CASE_RARITY_ORDER = [
  'Covert',
  'Classified',
  'Restricted',
  'Mil-Spec Grade',
] as const;

export const RARE_SPECIAL_LABEL = 'Rare special';
