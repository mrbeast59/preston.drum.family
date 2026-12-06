import { caseTotals, caseYear, cases } from '../data/cases';
import type { WeaponCase } from '../types/case';

interface CasesViewOptions {
  root: HTMLElement;
  grid: HTMLElement;
  search: HTMLInputElement;
  count: HTMLElement;
  total: HTMLElement;
  onOpen: (entry: WeaponCase) => void;
}

export interface CasesViewHandle {
  setVisible(visible: boolean): void;
  focusSearch(): void;
  isVisible(): boolean;
}

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function createCaseCard(
  entry: WeaponCase,
  onOpen: (entry: WeaponCase) => void,
): HTMLElement {
  const card = element('article', 'case-card');
  card.dataset.caseId = entry.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Open ${entry.name}`);

  const media = element('div', 'case-card__media');
  const image = document.createElement('img');
  image.className = 'case-card__image';
  image.loading = 'eager';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  image.alt = `${entry.name} case`;
  image.src = entry.img;
  image.addEventListener('error', () => card.classList.add('is-broken'));

  const fallback = element('span', 'case-card__fallback', 'IMAGE UNAVAILABLE');
  media.append(image, fallback);

  const body = element('div', 'case-card__body');
  const name = element('h3', 'case-card__name', entry.name);
  name.title = entry.name;

  const meta = element('div', 'case-card__meta');
  meta.append(
    element('span', 'case-card__year', caseYear(entry)),
    element('span', 'case-card__count', `${entry.items.length} items`),
  );

  body.append(name, meta);
  card.append(media, body);

  const open = (): void => onOpen(entry);
  card.addEventListener('click', open);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });

  return card;
}

export function createCasesView(options: CasesViewOptions): CasesViewHandle {
  const { root, grid, search, count, total, onOpen } = options;

  const statValues: Record<string, string> = {
    cases: caseTotals.cases.toLocaleString('en-US'),
    items: caseTotals.items.toLocaleString('en-US'),
    oldest: caseTotals.oldestYear || '—',
    newest: caseTotals.newestYear || '—',
  };
  for (const node of root.querySelectorAll<HTMLElement>('[data-case-stat]')) {
    const key = node.dataset.caseStat ?? '';
    if (statValues[key]) node.textContent = statValues[key];
  }

  total.textContent = cases.length.toLocaleString('en-US');
  count.textContent = cases.length.toLocaleString('en-US');

  const cardCache = new Map<string, HTMLElement>();
  let built = false;
  let visible = false;

  function cardFor(entry: WeaponCase): HTMLElement {
    let card = cardCache.get(entry.id);
    if (!card) {
      card = createCaseCard(entry, onOpen);
      cardCache.set(entry.id, card);
    }
    return card;
  }

  function render(): void {
    built = true;
    const query = search.value.trim().toLocaleLowerCase();
    const matches = query
      ? cases.filter((entry) => entry.name.toLocaleLowerCase().includes(query))
      : cases;

    count.textContent = matches.length.toLocaleString('en-US');
    grid.replaceChildren();

    if (matches.length === 0) {
      const empty = element('div', 'empty-state');
      empty.append(
        element('span', 'empty-kicker', 'NO CASES'),
        element('h3', '', 'No cases match that search.'),
        element('p', '', 'Try a different name, or clear the search to see all 42 cases.'),
      );
      const clear = element('button', 'empty-clear', 'Clear search');
      clear.type = 'button';
      clear.addEventListener('click', () => {
        search.value = '';
        render();
        search.focus();
      });
      empty.append(clear);
      grid.append(empty);
      return;
    }

    const canvas = element('div', 'grid-canvas case-canvas');
    const fragment = document.createDocumentFragment();
    for (const entry of matches) fragment.append(cardFor(entry));
    canvas.append(fragment);
    grid.append(canvas);
  }

  search.addEventListener('input', render);

  return {
    setVisible(next: boolean): void {
      visible = next;
      root.hidden = !next;
      if (next && !built) render();
    },
    focusSearch(): void {
      if (!visible) return;
      search.focus();
      search.select();
    },
    isVisible: () => visible,
  };
}
