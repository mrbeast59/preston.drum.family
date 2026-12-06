import type { CaseItem, WeaponCase } from '../types/case';
import { RARE_SPECIAL_LABEL } from '../types/case';

/** Published CS:GO/CS2 case odds. They sum to 1. */
export const CASE_WEIGHTS = {
  'Mil-Spec Grade': 0.7992,
  Restricted: 0.1598,
  Classified: 0.032,
  Covert: 0.0064,
  rare: 0.0026,
} as const;

export type CaseTierKey = keyof typeof CASE_WEIGHTS;

export const RARE_SPECIAL_COLOR = '#ffd700';

const MAIN_TIERS = [
  'Mil-Spec Grade',
  'Restricted',
  'Classified',
  'Covert',
] as const;

export interface CaseTier {
  key: CaseTierKey;
  label: string;
  color: string;
  /** Effective chance after any missing tiers are removed. */
  chance: number;
  items: CaseItem[];
}

export interface CasePick {
  tier: CaseTierKey;
  label: string;
  item: CaseItem;
  chance: number;
}

/**
 * Build the tiers a case can actually drop. A missing tier is skipped and the
 * remaining weights are renormalised, so no roll can fall through the list.
 */
export function caseTiers(entry: WeaponCase): CaseTier[] {
  const tiers: CaseTier[] = [];

  for (const tier of MAIN_TIERS) {
    const items = entry.items.filter((item) => item.r === tier);
    if (items.length > 0) {
      tiers.push({
        key: tier,
        label: tier,
        color: items[0].c,
        chance: CASE_WEIGHTS[tier],
        items,
      });
    }
  }

  if (entry.rare.length > 0) {
    tiers.push({
      key: 'rare',
      label: RARE_SPECIAL_LABEL,
      color: RARE_SPECIAL_COLOR,
      chance: CASE_WEIGHTS.rare,
      items: entry.rare,
    });
  }

  const total = tiers.reduce((sum, tier) => sum + tier.chance, 0);
  return tiers.map((tier) => ({
    ...tier,
    chance: total > 0 ? tier.chance / total : 0,
  }));
}

/**
 * One random roll picks the tier; a second random pick chooses uniformly inside
 * it. The roll is normalised first so cases without a tier keep working.
 */
export function pickCaseItem(
  entry: WeaponCase,
  roll: number = Math.random(),
): CasePick {
  const tiers = caseTiers(entry);
  if (tiers.length === 0) {
    throw new Error(`Case ${entry.name} has no contents to open`);
  }

  const bounded = Math.min(
    Math.max(Number.isFinite(roll) ? roll : 0, 0),
    0.999999999,
  );

  let cumulative = 0;
  let chosen = tiers[tiers.length - 1];
  for (const tier of tiers) {
    cumulative += tier.chance;
    if (bounded < cumulative) {
      chosen = tier;
      break;
    }
  }

  const item =
    chosen.items[Math.floor(Math.random() * chosen.items.length)] ??
    chosen.items[0];

  return {
    tier: chosen.key,
    label: chosen.label,
    item,
    chance: chosen.chance,
  };
}
