import './styles/app.css';
import { cases } from './data/cases';
import { skins, totals } from './data/skins';
import { pickCaseItem } from './state/case-odds';
import { createFilterStore } from './state/filters';
import type { Skin, StoreChange } from './types/skin';
import { createCasePanel } from './ui/case-panel';
import { createCasesView } from './ui/cases';
import { createDetail } from './ui/detail';
import { createGrid } from './ui/grid';
import { createSidebar } from './ui/sidebar';

function requireElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Skin Index: missing ${selector}`);
  return element;
}

const sidebar = requireElement<HTMLElement>('#sidebar');
const gridContainer = requireElement<HTMLElement>('#grid');
const resultCount = requireElement<HTMLElement>('#resultCount');
const activeFilters = requireElement<HTMLElement>('#activeFilters');
const filtersToggle = requireElement<HTMLButtonElement>('#filtersToggle');
const scrim = requireElement<HTMLButtonElement>('#sidebarScrim');
const skinsHead = requireElement<HTMLElement>('#skinsHead');
const skinsBar = requireElement<HTMLElement>('#skinsBar');
const casesRoot = requireElement<HTMLElement>('#casesView');
const caseGrid = requireElement<HTMLElement>('#caseGrid');
const caseSearch = requireElement<HTMLInputElement>('#case-search');
const caseCount = requireElement<HTMLElement>('#caseCount');
const caseTotal = requireElement<HTMLElement>('#caseTotal');
const viewButtons = [
  ...document.querySelectorAll<HTMLButtonElement>('[data-view]'),
];

const store = createFilterStore(skins);
const detail = createDetail(document.body, {
  onCollection: (collection) => store.setCollection(collection),
});
createGrid({
  container: gridContainer,
  store,
  onSelect: (skin: Skin) => {
    setSidebarOpen(false);
    detail.open(skin);
  },
});

createSidebar(sidebar, store);

const casePanel = createCasePanel(document.body);
const casesView = createCasesView({
  root: casesRoot,
  grid: caseGrid,
  search: caseSearch,
  count: caseCount,
  total: caseTotal,
  onOpen: (entry) => casePanel.open(entry),
});

const mobileHead = document.createElement('div');
mobileHead.className = 'sidebar-mobile-head';
const mobileTitle = document.createElement('span');
mobileTitle.textContent = 'Filters';
const mobileClose = document.createElement('button');
mobileClose.type = 'button';
mobileClose.className = 'sidebar-close';
mobileClose.setAttribute('aria-label', 'Close filters');
mobileClose.textContent = '×';
mobileHead.append(mobileTitle, mobileClose);
sidebar.prepend(mobileHead);
mobileClose.addEventListener('click', () => {
  setSidebarOpen(false);
  filtersToggle.focus();
});

const totalLabel = totals.skins.toLocaleString('en-US');
for (const element of document.querySelectorAll<HTMLElement>('[data-total]')) {
  element.textContent = totalLabel;
}
const statValues: Record<string, number> = {
  skins: totals.skins,
  weapons: totals.weapons,
  collections: totals.collections,
  knives: totals.knives,
};
for (const element of document.querySelectorAll<HTMLElement>('[data-stat]')) {
  const key = element.dataset.stat ?? '';
  const value = statValues[key];
  if (typeof value === 'number') element.textContent = value.toLocaleString('en-US');
}

/* --- Active filter chips -------------------------------------------------- */
interface Chip {
  label: string;
  remove: () => void;
}

function activeChips(change: StoreChange): Chip[] {
  const state = change.state;
  const chips: Chip[] = [];
  if (state.q) {
    chips.push({ label: `“${state.q}”`, remove: () => store.setQuery('') });
  }
  if (state.category) {
    chips.push({ label: state.category, remove: () => store.setCategory('') });
  }
  for (const weapon of state.weapons) {
    chips.push({ label: weapon, remove: () => store.toggleWeapon(weapon) });
  }
  for (const rarity of state.rarities) {
    chips.push({ label: rarity, remove: () => store.toggleRarity(rarity) });
  }
  for (const collection of state.collections) {
    chips.push({ label: collection, remove: () => store.toggleCollection(collection) });
  }
  if (state.wear) {
    const wear = state.wear;
    chips.push({ label: wear, remove: () => store.setWear('') });
  }
  if (state.stattrak) {
    chips.push({ label: 'StatTrak', remove: () => store.setFlag('stattrak', false) });
  }
  if (state.souvenir) {
    chips.push({ label: 'Souvenir', remove: () => store.setFlag('souvenir', false) });
  }
  return chips;
}

function renderFilters(change: StoreChange): void {
  resultCount.textContent = change.results.length.toLocaleString('en-US');
  activeFilters.replaceChildren();
  const chips = activeChips(change);
  if (chips.length === 0) {
    activeFilters.hidden = true;
    return;
  }
  activeFilters.hidden = false;
  for (const chip of chips) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-chip';
    button.title = `Remove filter: ${chip.label}`;
    const text = document.createElement('span');
    text.textContent = chip.label;
    const close = document.createElement('span');
    close.className = 'filter-chip__x';
    close.setAttribute('aria-hidden', 'true');
    close.textContent = '×';
    button.append(text, close);
    button.addEventListener('click', chip.remove);
    activeFilters.append(button);
  }
  if (chips.length > 1) {
    const clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'filter-chip filter-chip--clear';
    clear.textContent = 'Clear all';
    clear.addEventListener('click', () => store.clear());
    activeFilters.append(clear);
  }
}

store.subscribe(renderFilters);

/* --- Mobile sidebar ------------------------------------------------------- */
function setSidebarOpen(open: boolean): void {
  sidebar.classList.toggle('is-open', open);
  scrim.hidden = !open;
  filtersToggle.setAttribute('aria-expanded', String(open));
  const mobile = !desktop.matches;
  sidebar.inert = mobile && !open;
}
filtersToggle.addEventListener('click', () => {
  setSidebarOpen(!sidebar.classList.contains('is-open'));
});
scrim.addEventListener('click', () => setSidebarOpen(false));

const desktop = window.matchMedia('(min-width: 901px)');
const handleDesktop = (): void => {
  setSidebarOpen(false);
};
desktop.addEventListener('change', handleDesktop);
setSidebarOpen(false);

/* --- Skins / cases view --------------------------------------------------- */
type View = 'skins' | 'cases';
let activeView: View =
  new URLSearchParams(window.location.search).get('view') === 'cases'
    ? 'cases'
    : 'skins';

function setView(view: View, updateUrl = true): void {
  activeView = view;
  const casesMode = view === 'cases';

  skinsHead.hidden = casesMode;
  skinsBar.hidden = casesMode;
  gridContainer.hidden = casesMode;
  sidebar.hidden = casesMode;
  filtersToggle.hidden = casesMode;
  casesView.setVisible(casesMode);

  if (casesMode) {
    setSidebarOpen(false);
    detail.close();
  } else {
    casePanel.close();
  }

  for (const button of viewButtons) {
    const active = button.dataset.view === view;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  }

  if (updateUrl) {
    const url = new URL(window.location.href);
    if (casesMode) url.searchParams.set('view', 'cases');
    else url.searchParams.delete('view');
    window.history.replaceState(null, '', url);
  }
}

for (const button of viewButtons) {
  button.addEventListener('click', () => {
    setView(button.dataset.view === 'cases' ? 'cases' : 'skins');
  });
}

setView(activeView, false);

/* --- Keyboard ------------------------------------------------------------- */
document.addEventListener('keydown', (event) => {
  const target = event.target;
  const typing =
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    (target instanceof HTMLElement && target.isContentEditable);

  if (
    event.key === '/' &&
    !typing &&
    !detail.isOpen() &&
    !casePanel.isOpen()
  ) {
    event.preventDefault();
    if (activeView === 'cases') {
      casesView.focusSearch();
    } else {
      if (!desktop.matches) setSidebarOpen(true);
      const search = document.querySelector<HTMLInputElement>('#skin-search');
      search?.focus();
      search?.select();
    }
  }
  if (
    event.key === 'Escape' &&
    sidebar.classList.contains('is-open') &&
    !detail.isOpen() &&
    !casePanel.isOpen()
  ) {
    setSidebarOpen(false);
    filtersToggle.focus();
  }
});

const sidebarFootnote = document.createElement('p');
sidebarFootnote.className = 'sidebar-footnote';
sidebarFootnote.textContent =
  'Fan-made reference. No affiliation with Valve. Imagery is loaded from the public dataset.';
sidebar.append(sidebarFootnote);

// Read-only debug handle used by the odds verification snippet in the console.
Object.assign(window, { skinIndex: { cases, pickCaseItem } });
