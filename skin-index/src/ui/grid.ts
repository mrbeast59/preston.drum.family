import type { FilterStore, GridHandle, Skin } from '../types/skin';
import { createCard } from './card';
import { createVirtualList } from './virtual-list';

const ROW_HEIGHT = 282; // 264px card + 18px row gap
const CARD_MIN_WIDTH = 208;
const GAP = 14;

export interface GridOptions {
  container: HTMLElement;
  store: FilterStore;
  onSelect: (skin: Skin) => void;
}

function describeFilters(store: FilterStore): string {
  const state = store.getState();
  const parts: string[] = [];
  if (state.q.trim()) parts.push(`search “${state.q.trim()}”`);
  if (state.weapons.length) parts.push(`weapon ${state.weapons.join(', ')}`);
  if (state.rarities.length) parts.push(`rarity ${state.rarities.join(', ')}`);
  if (state.collections.length) parts.push(`collection ${state.collections.join(', ')}`);
  if (state.wear) parts.push(`${state.wear}`);
  if (state.stattrak) parts.push('StatTrak only');
  if (state.souvenir) parts.push('Souvenir only');
  return parts.length
    ? `Active filters: ${parts.join(' · ')}.`
    : 'No filters are active — the dataset returned an empty result.';
}

export function createGrid(options: GridOptions): GridHandle {
  const { container, store, onSelect } = options;

  const cardCache = new Map<string, HTMLElement>();
  let results: readonly Skin[] = store.getResults();
  let emptyState: HTMLElement | null = null;

  function cardFor(skin: Skin): HTMLElement {
    let card = cardCache.get(skin.id);
    if (!card) {
      card = createCard(skin, onSelect);
      cardCache.set(skin.id, card);
    }
    return card;
  }

  const list = createVirtualList({
    viewport: container,
    rowHeight: ROW_HEIGHT,
    minColumnWidth: CARD_MIN_WIDTH,
    gap: GAP,
    renderRow: (rowIndex, columns) => {
      const row = document.createElement('div');
      row.className = 'grid-row';
      const rowStart = rowIndex * columns;
      for (let offset = 0; offset < columns; offset += 1) {
        const skin = results[rowStart + offset];
        if (!skin) break;
        row.append(cardFor(skin));
      }
      return row;
    },
  });

  function removeEmptyState(): void {
    emptyState?.remove();
    emptyState = null;
  }

  function showEmptyState(): void {
    removeEmptyState();
    const wrap = document.createElement('div');
    wrap.className = 'empty-state';

    const kicker = document.createElement('span');
    kicker.className = 'empty-kicker';
    kicker.textContent = 'NO MATCHES';

    const heading = document.createElement('h3');
    heading.textContent = 'No finishes match this view.';

    const copy = document.createElement('p');
    copy.textContent = describeFilters(store);

    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'empty-clear';
    clear.textContent = 'Clear all filters';
    clear.addEventListener('click', () => store.clear());

    wrap.append(kicker, heading, copy, clear);
    container.append(wrap);
    emptyState = wrap;
  }

  function sync(resetScroll: boolean): void {
    results = store.getResults();
    if (results.length === 0) {
      showEmptyState();
    } else {
      removeEmptyState();
    }
    list.setItemCount(results.length);
    if (resetScroll) list.scrollToTop();
  }

  sync(false);
  store.subscribe((change) => {
    sync(change.reason !== 'init');
  });

  return {
    refresh(): void {
      sync(true);
    },
    scrollToTop(): void {
      list.scrollToTop();
    },
  };
}
