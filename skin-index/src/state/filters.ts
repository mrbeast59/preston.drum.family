import {
  RARITY_ORDER,
  WEAR_ORDER,
  type FilterCounts,
  type FilterState,
  type FilterStore,
  type Skin,
  type SortKey,
  type StoreChange,
  type StoreReason,
} from '../types/skin';

const SORT_KEYS: SortKey[] = ['name', 'weapon', 'rarity', 'float'];
const DEFAULT_SORT: SortKey = 'name';

function defaultState(): FilterState {
  return {
    q: '',
    category: '',
    weapons: [],
    rarities: [],
    collections: [],
    stattrak: false,
    souvenir: false,
    wear: '',
    sort: DEFAULT_SORT,
  };
}

function uniqueStrings(values: Iterable<string>): string[] {
  return [...new Set(values)];
}

function toggle(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((entry) => entry !== value) : [...list, value];
}

function readUrlState(skins: readonly Skin[]): FilterState {
  const state = defaultState();
  if (typeof window === 'undefined') return state;

  const params = new URLSearchParams(window.location.search);
  const weaponNames = new Set(skins.map((skin) => skin.weapon));
  const rarityNames = new Set(skins.map((skin) => skin.rarity));
  const collectionNames = new Set(skins.flatMap((skin) => skin.collections));
  const categoryNames = new Set(skins.map((skin) => skin.category));
  const weaponCategories = new Map(
    skins.map((skin) => [skin.weapon, skin.category] as const),
  );

  state.q = (params.get('q') ?? '').trim();
  const category = params.get('category') ?? '';
  state.category = categoryNames.has(category) ? category : '';
  state.weapons = uniqueStrings(params.getAll('weapon')).filter(
    (name) =>
      weaponNames.has(name) &&
      (!state.category || weaponCategories.get(name) === state.category),
  );
  state.rarities = uniqueStrings(params.getAll('rarity')).filter((name) =>
    rarityNames.has(name),
  );
  state.collections = uniqueStrings(params.getAll('collection')).filter((name) =>
    collectionNames.has(name),
  );
  state.stattrak = params.get('st') === '1';
  state.souvenir = params.get('sv') === '1';
  const wear = params.get('wear') ?? '';
  state.wear = (WEAR_ORDER as readonly string[]).includes(wear) ? wear : '';
  const sort = params.get('sort') ?? '';
  state.sort = (SORT_KEYS as string[]).includes(sort) ? (sort as SortKey) : DEFAULT_SORT;
  return state;
}

function sortResults(rows: Skin[], sort: SortKey): Skin[] {
  const sorted = [...rows];
  const byName = (a: Skin, b: Skin) => a.name.localeCompare(b.name);
  if (sort === 'weapon') {
    sorted.sort((a, b) => a.weapon.localeCompare(b.weapon) || byName(a, b));
  } else if (sort === 'rarity') {
    const rank = new Map<string, number>(
      RARITY_ORDER.map((name, index) => [name, index]),
    );
    sorted.sort((a, b) => {
      const ar = rank.get(a.rarity) ?? -1;
      const br = rank.get(b.rarity) ?? -1;
      return br - ar || byName(a, b);
    });
  } else if (sort === 'float') {
    sorted.sort((a, b) => {
      const aw =
        a.minFloat === null || a.maxFloat === null ? null : a.maxFloat - a.minFloat;
      const bw =
        b.minFloat === null || b.maxFloat === null ? null : b.maxFloat - b.minFloat;
      if (aw === null && bw === null) return byName(a, b);
      if (aw === null) return 1;
      if (bw === null) return -1;
      return bw - aw || byName(a, b);
    });
  } else {
    sorted.sort(byName);
  }
  return sorted;
}

type Facet = 'category' | 'weapons' | 'rarities' | 'collections' | 'wears' | null;

export function createFilterStore(skins: readonly Skin[]): FilterStore {
  const allSkins = [...skins];
  const state = readUrlState(allSkins);
  const listeners = new Set<(change: StoreChange) => void>();

  const searchText = new Map<string, string>();
  for (const skin of allSkins) {
    searchText.set(
      skin.id,
      `${skin.weapon} ${skin.finish} ${skin.name}`.toLocaleLowerCase(),
    );
  }

  let results: Skin[] = [];
  let counts: FilterCounts = {
    categories: {},
    weapons: {},
    rarities: {},
    collections: {},
    wears: {},
  };

  function matches(skin: Skin, skip: Facet): boolean {
    const query = state.q.toLocaleLowerCase();
    if (query && !(searchText.get(skin.id) ?? '').includes(query)) return false;
    if (skip !== 'category' && state.category && skin.category !== state.category) {
      return false;
    }
    if (skip !== 'weapons' && state.weapons.length > 0 && !state.weapons.includes(skin.weapon)) {
      return false;
    }
    if (skip !== 'rarities' && state.rarities.length > 0 && !state.rarities.includes(skin.rarity)) {
      return false;
    }
    if (
      skip !== 'collections' &&
      state.collections.length > 0 &&
      !skin.collections.some((collection) => state.collections.includes(collection))
    ) {
      return false;
    }
    if (skip !== 'wears' && state.wear && !skin.wears.includes(state.wear)) {
      return false;
    }
    if (state.stattrak && !skin.stattrak) return false;
    if (state.souvenir && !skin.souvenir) return false;
    return true;
  }

  function recompute(): void {
    results = sortResults(
      allSkins.filter((skin) => matches(skin, null)),
      state.sort,
    );

    const next: FilterCounts = {
      categories: {},
      weapons: {},
      rarities: {},
      collections: {},
      wears: {},
    };

    for (const skin of allSkins) {
      if (matches(skin, 'category')) {
        next.categories.All = (next.categories.All ?? 0) + 1;
        next.categories[skin.category] = (next.categories[skin.category] ?? 0) + 1;
      }
      if (matches(skin, 'weapons')) {
        next.weapons[skin.weapon] = (next.weapons[skin.weapon] ?? 0) + 1;
      }
      if (matches(skin, 'rarities')) {
        next.rarities[skin.rarity] = (next.rarities[skin.rarity] ?? 0) + 1;
      }
      if (matches(skin, 'collections')) {
        for (const collection of skin.collections) {
          next.collections[collection] = (next.collections[collection] ?? 0) + 1;
        }
      }
      if (matches(skin, 'wears')) {
        for (const wear of skin.wears) {
          next.wears[wear] = (next.wears[wear] ?? 0) + 1;
        }
      }
    }
    counts = next;
  }

  function writeUrl(): void {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    const params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.category) params.set('category', state.category);
    for (const weapon of state.weapons) params.append('weapon', weapon);
    for (const rarity of state.rarities) params.append('rarity', rarity);
    for (const collection of state.collections) params.append('collection', collection);
    if (state.stattrak) params.set('st', '1');
    if (state.souvenir) params.set('sv', '1');
    if (state.wear) params.set('wear', state.wear);
    if (state.sort !== DEFAULT_SORT) params.set('sort', state.sort);
    const search = params.toString();
    window.history.replaceState(
      null,
      '',
      `${url.pathname}${search ? `?${search}` : ''}${url.hash}`,
    );
  }

  function emit(reason: StoreReason): void {
    recompute();
    writeUrl();
    const change: StoreChange = { state, results, counts, reason };
    for (const listener of listeners) listener(change);
  }

  recompute();

  return {
    getState: () => state,
    getResults: () => results,
    getCounts: () => counts,
    setQuery(query: string): void {
      const next = query.trim();
      if (next === state.q) return;
      state.q = next;
      emit('query');
    },
    setCategory(category: string): void {
      const valid = category === '' || allSkins.some((skin) => skin.category === category);
      if (!valid || category === state.category) return;
      state.category = category;
      if (category) {
        const weaponsInCategory = new Set(
          allSkins
            .filter((skin) => skin.category === category)
            .map((skin) => skin.weapon),
        );
        state.weapons = state.weapons.filter((weapon) => weaponsInCategory.has(weapon));
      }
      emit('filters');
    },
    setSort(sort: SortKey): void {
      if (!SORT_KEYS.includes(sort) || sort === state.sort) return;
      state.sort = sort;
      emit('sort');
    },
    setCollection(collection: string): void {
      state.collections = collection ? [collection] : [];
      emit('filters');
    },
    toggleWeapon(weapon: string): void {
      state.weapons = toggle(state.weapons, weapon);
      emit('filters');
    },
    toggleRarity(rarity: string): void {
      state.rarities = toggle(state.rarities, rarity);
      emit('filters');
    },
    toggleCollection(collection: string): void {
      state.collections = toggle(state.collections, collection);
      emit('filters');
    },
    setWear(wear: string): void {
      if (wear !== '' && !(WEAR_ORDER as readonly string[]).includes(wear)) return;
      if (state.wear === wear) return;
      state.wear = wear;
      emit('filters');
    },
    setFlag(flag: 'stattrak' | 'souvenir', on: boolean): void {
      if (state[flag] === on) return;
      state[flag] = on;
      emit('filters');
    },
    clear(): void {
      Object.assign(state, defaultState());
      emit('reset');
    },
    subscribe(listener: (change: StoreChange) => void): () => void {
      listeners.add(listener);
      listener({ state, results, counts, reason: 'init' });
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
