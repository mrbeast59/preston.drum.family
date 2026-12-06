import type { FilterStore, GridHandle, Skin } from '../types/skin';
import { createCard } from './card';

const BATCH_SIZE = 72;

export interface GridOptions {
  container: HTMLElement;
  store: FilterStore;
  onSelect: (skin: Skin) => void;
}

function describeFilters(store: FilterStore): string {
  const state = store.getState();
  const parts: string[] = [];
  if (state.q.trim()) parts.push(`search “${state.q.trim()}”`);
  if (state.category) parts.push(`category ${state.category}`);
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

  const canvas = document.createElement('div');
  canvas.className = 'grid-canvas';
  container.append(canvas);

  const sentinel = document.createElement('div');
  sentinel.className = 'grid-sentinel';
  sentinel.setAttribute('aria-hidden', 'true');
  sentinel.hidden = true;
  container.append(sentinel);

  const cardCache = new Map<string, HTMLElement>();
  let results: readonly Skin[] = [];
  let rendered = 0;
  let emptyState: HTMLElement | null = null;
  let loadingFrame = 0;
  let hasScrolled = false;

  container.addEventListener(
    'scroll',
    () => {
      hasScrolled = true;
    },
    { passive: true },
  );

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) appendBatch();
    },
    { root: container, rootMargin: '600px 0px' },
  );

  function cardFor(skin: Skin): HTMLElement {
    let card = cardCache.get(skin.id);
    if (!card) {
      card = createCard(skin, onSelect);
      cardCache.set(skin.id, card);
    }
    return card;
  }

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

  function updateCounter(): void {
    container.dataset.rendered = String(rendered);
    container.dataset.datasetTotal = String(results.length);
  }

  function sentinelNearViewport(): boolean {
    const containerRect = container.getBoundingClientRect();
    const sentinelRect = sentinel.getBoundingClientRect();
    return sentinelRect.top <= containerRect.bottom + 600;
  }

  function atBottom(): boolean {
    if (!hasScrolled || container.clientHeight <= 0) return false;
    const remaining =
      container.scrollHeight - container.scrollTop - container.clientHeight;
    return remaining <= 4;
  }

  function scheduleAppend(): void {
    if (loadingFrame) return;
    loadingFrame = window.requestAnimationFrame(() => {
      loadingFrame = 0;
      appendBatch();
    });
  }

  function appendBatch(): void {
    if (rendered >= results.length) {
      sentinel.hidden = true;
      observer.unobserve(sentinel);
      return;
    }

    const wasAtBottom = atBottom();
    const batch = results.slice(rendered, rendered + BATCH_SIZE);
    const fragment = document.createDocumentFragment();
    for (const skin of batch) fragment.append(cardFor(skin));
    canvas.append(fragment);
    rendered += batch.length;
    updateCounter();

    if (rendered >= results.length) {
      sentinel.hidden = true;
      observer.unobserve(sentinel);
      return;
    }

    sentinel.hidden = false;
    observer.observe(sentinel);
    // If the user reached the end, keep appending in 72-card batches and stay
    // pinned to the growing bottom. This prevents a single End/scroll gesture
    // from stopping after the first batch when the sentinel moves below view.
    if (wasAtBottom) {
      container.scrollTop = container.scrollHeight;
      scheduleAppend();
    } else if (sentinelNearViewport()) {
      scheduleAppend();
    }
  }

  function reset(resetScroll: boolean): void {
    results = store.getResults();
    if (loadingFrame) window.cancelAnimationFrame(loadingFrame);
    loadingFrame = 0;
    observer.disconnect();
    canvas.replaceChildren();
    rendered = 0;
    removeEmptyState();
    updateCounter();

    if (resetScroll) container.scrollTop = 0;
    hasScrolled = false;

    if (results.length === 0) {
      sentinel.hidden = true;
      showEmptyState();
      return;
    }

    sentinel.hidden = false;
    appendBatch();
    if (rendered < results.length) observer.observe(sentinel);
  }

  reset(false);
  store.subscribe(() => reset(true));

  return {
    refresh(): void {
      reset(true);
    },
    scrollToTop(): void {
      container.scrollTop = 0;
    },
  };
}
