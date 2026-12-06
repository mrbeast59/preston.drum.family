import { collectionNames, rarityMeta, weaponGroups } from '../data/skins';
import {
  CATEGORY_ORDER,
  RARITY_LABELS,
  WEAR_ORDER,
  type FilterStore,
  type SortKey,
  type StoreChange,
} from '../types/skin';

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

interface OptionRef {
  name: string;
  input: HTMLInputElement;
  count: HTMLElement;
}

interface CollectionRef extends OptionRef {
  label: HTMLLabelElement;
  searchName: string;
}

function makeSection(title: string, extraClass = ''): { section: HTMLElement; body: HTMLElement } {
  const section = element('section', `filter-section${extraClass ? ` ${extraClass}` : ''}`);
  const heading = element('h2', 'filter-heading', title);
  const body = element('div', 'filter-body');
  section.append(heading, body);
  return { section, body };
}

function makeOption(
  value: string,
  label: string,
  count: number,
): OptionRef & { labelEl: HTMLLabelElement } {
  const row = element('label', 'filter-option');
  const input = element('input', 'filter-checkbox') as HTMLInputElement;
  input.type = 'checkbox';
  input.value = value;
  const text = element('span', 'option-label', label);
  const countEl = element('span', 'option-count', String(count));
  row.append(input, text, countEl);
  return { name: value, input, count: countEl, labelEl: row };
}

function isActive(state: ReturnType<FilterStore['getState']>): boolean {
  return Boolean(
    state.q ||
      state.category ||
      state.weapons.length ||
      state.rarities.length ||
      state.collections.length ||
      state.stattrak ||
      state.souvenir ||
      state.wear,
  );
}

export function createSidebar(root: HTMLElement, store: FilterStore): void {
  root.classList.add('sidebar-inner');
  root.replaceChildren();

  // --- Search ---------------------------------------------------------------
  const searchBox = element('div', 'search-box');
  const searchIcon = element('span', 'search-icon');
  searchIcon.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7"></circle><path d="m16.5 16.5 4.5 4.5"></path></svg>';
  const searchInput = element('input', 'search-input') as HTMLInputElement;
  searchInput.id = 'skin-search';
  searchInput.type = 'search';
  searchInput.placeholder = 'Search weapon or finish…';
  searchInput.setAttribute('aria-label', 'Search skins by weapon or finish');
  searchInput.autocomplete = 'off';
  const searchClear = element('button', 'search-clear', 'Clear') as HTMLButtonElement;
  searchClear.type = 'button';
  searchClear.setAttribute('aria-label', 'Clear search');
  searchBox.append(searchIcon, searchInput, searchClear);
  root.append(searchBox);

  let searchTimer = 0;
  const applySearchSoon = (): void => {
    window.clearTimeout(searchTimer);
    searchTimer = window.setTimeout(() => store.setQuery(searchInput.value), 140);
  };
  searchInput.addEventListener('input', () => {
    applySearchSoon();
    searchClear.hidden = searchInput.value.length === 0;
  });
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      window.clearTimeout(searchTimer);
      searchInput.value = '';
      store.setQuery('');
      searchClear.hidden = true;
    }
  });
  searchClear.addEventListener('click', () => {
    window.clearTimeout(searchTimer);
    searchInput.value = '';
    store.setQuery('');
    searchClear.hidden = true;
    searchInput.focus();
  });
  searchClear.hidden = true;

  // --- Categories -----------------------------------------------------------
  const initialCounts = store.getCounts();
  const categoryBar = element('div', 'category-chips');
  categoryBar.setAttribute('role', 'group');
  categoryBar.setAttribute('aria-label', 'Filter by category');
  const categoryRefs: Array<{
    key: string;
    button: HTMLButtonElement;
    count: HTMLElement;
  }> = [];
  const categoryEntries = [
    { key: '', label: 'All' },
    ...CATEGORY_ORDER.map((category) => ({ key: category, label: category })),
  ];
  for (const entry of categoryEntries) {
    const button = element('button', 'category-chip') as HTMLButtonElement;
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    const label = element('span', 'category-chip__label', entry.label);
    const count = element(
      'span',
      'category-chip__count',
      String(initialCounts.categories[entry.key || 'All'] ?? 0),
    );
    button.append(label, count);
    button.addEventListener('click', () => store.setCategory(entry.key));
    categoryBar.append(button);
    categoryRefs.push({ key: entry.key, button, count });
  }
  root.append(categoryBar);

  // --- Weapons --------------------------------------------------------------
  const weaponSection = makeSection('Weapons');
  const weaponRefs: OptionRef[] = [];
  const weaponGroupRefs: Array<{ category: string; element: HTMLElement }> = [];
  const weaponList = element('div', 'weapon-list');
  for (const group of weaponGroups) {
    const groupEl = element('div', 'weapon-group');
    groupEl.append(element('h3', 'weapon-group-title', group.category));
    for (const weapon of group.weapons) {
      const option = makeOption(
        weapon.name,
        weapon.name,
        initialCounts.weapons[weapon.name] ?? 0,
      );
      option.input.addEventListener('change', () => store.toggleWeapon(weapon.name));
      groupEl.append(option.labelEl);
      weaponRefs.push(option);
    }
    weaponList.append(groupEl);
    weaponGroupRefs.push({ category: group.category, element: groupEl });
  }
  weaponSection.body.append(weaponList);
  root.append(weaponSection.section);

  // --- Rarity ---------------------------------------------------------------
  const raritySection = makeSection('Rarity');
  const rarityRefs: OptionRef[] = [];
  for (const rarity of rarityMeta) {
    const row = element('label', 'filter-option filter-option--rarity');
    const input = element('input', 'filter-checkbox') as HTMLInputElement;
    input.type = 'checkbox';
    input.value = rarity.name;
    const dot = element('span', 'rarity-dot');
    dot.style.backgroundColor = rarity.color;
    const label = element('span', 'option-label', RARITY_LABELS[rarity.name] ?? rarity.name);
    const countEl = element(
      'span',
      'option-count',
      String(initialCounts.rarities[rarity.name] ?? 0),
    );
    row.append(input, dot, label, countEl);
    input.addEventListener('change', () => store.toggleRarity(rarity.name));
    raritySection.body.append(row);
    rarityRefs.push({ name: rarity.name, input, count: countEl });
  }
  root.append(raritySection.section);

  // --- Collections ----------------------------------------------------------
  const collectionSection = makeSection('Collections', 'filter-section--collections');
  const collectionSearch = element('input', 'collection-search') as HTMLInputElement;
  collectionSearch.type = 'search';
  collectionSearch.placeholder = 'Find a collection…';
  collectionSearch.setAttribute('aria-label', 'Filter collection list');
  const collectionList = element('div', 'collection-list');
  const collectionRefs: CollectionRef[] = [];
  for (const name of collectionNames) {
    const option = makeOption(
      name,
      name,
      initialCounts.collections[name] ?? 0,
    );
    option.labelEl.classList.add('filter-option--collection');
    option.input.addEventListener('change', () => store.toggleCollection(name));
    collectionList.append(option.labelEl);
    collectionRefs.push({
      name,
      input: option.input,
      count: option.count,
      label: option.labelEl,
      searchName: name.toLocaleLowerCase(),
    });
  }
  collectionSearch.addEventListener('input', () => {
    const query = collectionSearch.value.trim().toLocaleLowerCase();
    for (const ref of collectionRefs) {
      ref.label.hidden = query.length > 0 && !ref.searchName.includes(query);
    }
  });
  collectionSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      collectionSearch.value = '';
      for (const ref of collectionRefs) ref.label.hidden = false;
    }
  });
  const collectionGroup = element('div', 'collection-group');
  collectionGroup.append(collectionSearch, collectionList);
  const collectionDropdown = element('details', 'collection-dropdown') as HTMLDetailsElement;
  const collectionSummary = element('summary', 'collection-summary');
  const collectionSummaryLabel = element(
    'span',
    'collection-summary-label',
    'Collections',
  );
  const collectionSummaryCount = element(
    'span',
    'collection-summary-count',
    String(collectionNames.length),
  );
  collectionSummary.append(collectionSummaryLabel, collectionSummaryCount);
  collectionDropdown.append(collectionSummary, collectionGroup);
  collectionSection.body.append(collectionDropdown);
  root.append(collectionSection.section);

  // --- Flags and wear -------------------------------------------------------
  const refineSection = makeSection('Flags & wear');
  const flags: Array<{ key: 'stattrak' | 'souvenir'; label: string }> = [
    { key: 'stattrak', label: 'StatTrak' },
    { key: 'souvenir', label: 'Souvenir' },
  ];
  const flagInputs: Record<'stattrak' | 'souvenir', HTMLInputElement> = {
    stattrak: element('input', 'toggle-input') as HTMLInputElement,
    souvenir: element('input', 'toggle-input') as HTMLInputElement,
  };
  for (const flag of flags) {
    const row = element('label', 'toggle-row');
    const label = element('span', 'toggle-label', flag.label);
    const input = flagInputs[flag.key];
    input.type = 'checkbox';
    input.setAttribute('aria-label', flag.label);
    input.addEventListener('change', () => store.setFlag(flag.key, input.checked));
    row.append(label, input);
    refineSection.body.append(row);
  }

  const wearRow = element('label', 'select-row');
  const wearLabel = element('span', 'select-label', 'Wear');
  const wearSelect = element('select', 'wear-select') as HTMLSelectElement;
  wearSelect.setAttribute('aria-label', 'Filter by wear');
  const anyWear = element('option', '', 'Any wear') as HTMLOptionElement;
  anyWear.value = '';
  wearSelect.append(anyWear);
  for (const wear of WEAR_ORDER) {
    const option = element('option', '', wear) as HTMLOptionElement;
    option.value = wear;
    wearSelect.append(option);
  }
  wearSelect.addEventListener('change', () => store.setWear(wearSelect.value));
  wearRow.append(wearLabel, wearSelect);
  refineSection.body.append(wearRow);
  root.append(refineSection.section);

  // --- Sort -----------------------------------------------------------------
  const sortSection = makeSection('Sort by');
  const sortSelect = element('select', 'sort-select') as HTMLSelectElement;
  sortSelect.setAttribute('aria-label', 'Sort skins');
  const sortOptions: Array<[SortKey, string]> = [
    ['name', 'Name A–Z'],
    ['weapon', 'Weapon'],
    ['rarity', 'Rarest first'],
    ['float', 'Float range'],
  ];
  for (const [value, label] of sortOptions) {
    const option = element('option', '', label) as HTMLOptionElement;
    option.value = value;
    sortSelect.append(option);
  }
  sortSelect.addEventListener('change', () => {
    const value = sortSelect.value as SortKey;
    store.setSort(value);
  });
  sortSection.body.append(sortSelect);
  root.append(sortSection.section);

  // --- Clear ----------------------------------------------------------------
  const clearButton = element('button', 'clear-filters', 'Reset all filters') as HTMLButtonElement;
  clearButton.type = 'button';
  clearButton.addEventListener('click', () => {
    window.clearTimeout(searchTimer);
    store.clear();
  });
  root.append(clearButton);

  const patch = (change: StoreChange): void => {
    const { state, counts } = change;
    if (
      (change.reason === 'reset' || document.activeElement !== searchInput) &&
      searchInput.value !== state.q
    ) {
      searchInput.value = state.q;
    }
    searchClear.hidden = searchInput.value.length === 0;

    for (const ref of categoryRefs) {
      const active = state.category === ref.key;
      ref.button.classList.toggle('is-active', active);
      ref.button.setAttribute('aria-pressed', String(active));
      ref.count.textContent = String(counts.categories[ref.key || 'All'] ?? 0);
    }
    for (const ref of weaponGroupRefs) {
      ref.element.hidden = Boolean(state.category && state.category !== ref.category);
    }
    for (const ref of weaponRefs) {
      ref.input.checked = state.weapons.includes(ref.name);
      ref.count.textContent = String(counts.weapons[ref.name] ?? 0);
    }
    for (const ref of rarityRefs) {
      ref.input.checked = state.rarities.includes(ref.name);
      ref.count.textContent = String(counts.rarities[ref.name] ?? 0);
    }
    for (const ref of collectionRefs) {
      ref.input.checked = state.collections.includes(ref.name);
      ref.count.textContent = String(counts.collections[ref.name] ?? 0);
    }
    collectionSummaryLabel.textContent = state.collections.length
      ? state.collections.length === 1
        ? state.collections[0]
        : `${state.collections.length} collections`
      : 'Collections';
    collectionSummaryCount.textContent = String(collectionNames.length);

    flagInputs.stattrak.checked = state.stattrak;
    flagInputs.souvenir.checked = state.souvenir;
    wearSelect.value = state.wear;
    sortSelect.value = state.sort;
    root.classList.toggle('has-active', isActive(state));
  };

  store.subscribe(patch);
}
