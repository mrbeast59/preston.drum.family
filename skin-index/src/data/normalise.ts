import type { Skin } from '../types/skin';

interface Named {
  name?: string | null;
}

export interface RawSkin {
  id?: string | null;
  name?: string | null;
  weapon?: Named | null;
  category?: Named | null;
  pattern?: Named | null;
  min_float?: number | null;
  max_float?: number | null;
  rarity?: { name?: string | null; color?: string | null } | null;
  stattrak?: boolean | null;
  souvenir?: boolean | null;
  wears?: Named[] | null;
  collections?: Named[] | null;
  image?: string | null;
}

const HEX_COLOR = /^#[0-9a-f]{6}$/i;
const FALLBACK_RARITY_COLOR = '#8b8b8b';

/** Normalise protocol-relative, bare-host and http image URLs to https. */
export function httpsImageUrl(value: string | null | undefined): string {
  if (!value) return '';
  const url = value.trim();
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  if (/^http:\/\//i.test(url)) return url.replace(/^http:\/\//i, 'https://');
  if (/^https:\/\//i.test(url)) return url;
  return `https://${url.replace(/^\/+/, '')}`;
}

function uniqueNames(values: Named[] | null | undefined): string[] {
  if (!Array.isArray(values)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const value of values) {
    const name = typeof value?.name === 'string' ? value.name.trim() : '';
    if (name && !seen.has(name)) {
      seen.add(name);
      out.push(name);
    }
  }
  return out;
}

function finishFor(raw: RawSkin, name: string): string {
  const pattern = typeof raw.pattern?.name === 'string' ? raw.pattern.name.trim() : '';
  if (pattern) return pattern;
  const pipe = name.lastIndexOf('|');
  if (pipe !== -1) {
    const suffix = name.slice(pipe + 1).trim();
    if (suffix) return suffix;
  }
  return 'Vanilla';
}

function finiteOrNull(value: number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

/**
 * Flatten the upstream dataset into one row per finish.
 * Rows are deduped strictly by id; collections and wears are merged.
 */
export function normaliseSkins(rawRows: RawSkin[]): Skin[] {
  const rows = new Map<string, Skin>();

  for (const raw of rawRows) {
    const id = typeof raw.id === 'string' ? raw.id.trim() : '';
    const name = typeof raw.name === 'string' ? raw.name.trim() : '';
    if (!id || !name) continue;

    const collections = uniqueNames(raw.collections);
    const wears = uniqueNames(raw.wears);
    const rarity = typeof raw.rarity?.name === 'string' ? raw.rarity.name.trim() : 'Unknown';
    const rarityColorRaw =
      typeof raw.rarity?.color === 'string' ? raw.rarity.color.trim() : '';
    const rarityColor = HEX_COLOR.test(rarityColorRaw)
      ? rarityColorRaw.toLowerCase()
      : FALLBACK_RARITY_COLOR;

    const existing = rows.get(id);
    if (existing) {
      existing.collections = [...new Set([...existing.collections, ...collections])];
      existing.wears = [...new Set([...existing.wears, ...wears])];
      existing.stattrak = existing.stattrak || Boolean(raw.stattrak);
      existing.souvenir = existing.souvenir || Boolean(raw.souvenir);
      continue;
    }

    rows.set(id, {
      id,
      name,
      weapon: typeof raw.weapon?.name === 'string' ? raw.weapon.name.trim() : 'Unknown',
      category:
        typeof raw.category?.name === 'string' ? raw.category.name.trim() : 'Unknown',
      finish: finishFor(raw, name),
      rarity,
      rarityColor,
      minFloat: finiteOrNull(raw.min_float),
      maxFloat: finiteOrNull(raw.max_float),
      wears,
      collections,
      stattrak: Boolean(raw.stattrak),
      souvenir: Boolean(raw.souvenir),
      imageUrl: httpsImageUrl(raw.image),
    });
  }

  return [...rows.values()];
}
