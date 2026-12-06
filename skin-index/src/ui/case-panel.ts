import {
  caseTiers,
  pickCaseItem,
  type CasePick,
} from '../state/case-odds';
import {
  CASE_RARITY_ORDER,
  RARE_SPECIAL_LABEL,
  type CaseItem,
  type WeaponCase,
} from '../types/case';

const REEL_SIZE = 60;
const WINNER_SLOT = 52;
const REEL_ITEM_WIDTH = 132;
const SPIN_MS = 4200;
const SPIN_EASING = 'cubic-bezier(0.08, 0.82, 0.16, 1)';

interface CasePanelOptions {
  onClose?: () => void;
}

export interface CasePanelHandle {
  open(entry: WeaponCase): void;
  close(): void;
  isOpen(): boolean;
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

function formatDate(date: string): string {
  if (!date) return 'date unknown';
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

function addSection(body: HTMLElement, title: string): HTMLElement {
  const section = element('section', 'detail-section');
  section.append(element('h3', 'detail-section-title', title));
  body.append(section);
  return section;
}

function sortByRarity(items: readonly CaseItem[]): CaseItem[] {
  const rank = new Map<string, number>(
    CASE_RARITY_ORDER.map((rarity, index) => [rarity, index]),
  );
  return [...items].sort((a, b) => {
    const difference = (rank.get(a.r) ?? 99) - (rank.get(b.r) ?? 99);
    return difference || a.n.localeCompare(b.n);
  });
}

function createThumb(item: CaseItem): HTMLLIElement {
  const thumb = element('li', 'case-thumb');
  const plate = element('div', 'case-thumb__plate');
  plate.style.setProperty('--rarity', item.c);

  const image = document.createElement('img');
  image.loading = 'lazy';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  image.alt = item.n;
  image.src = item.img;
  image.addEventListener('error', () => thumb.classList.add('is-broken'));

  const fallback = element('span', 'case-thumb__fallback', '?');
  plate.append(image, fallback);

  const name = element('p', 'case-thumb__name', item.n);
  name.title = item.n;

  const rarity = element('p', 'case-thumb__rarity');
  const dot = element('span', 'rarity-dot');
  dot.style.background = item.c;
  rarity.append(dot, element('span', '', item.r));

  thumb.append(plate, name, rarity);
  return thumb;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function decodeImage(image: HTMLImageElement): Promise<void> {
  if (image.complete) {
    return image.naturalWidth > 0
      ? image.decode().catch(() => undefined)
      : Promise.resolve();
  }
  return new Promise((resolve) => {
    image.addEventListener(
      'load',
      () => {
        void image.decode().catch(() => undefined).finally(resolve);
      },
      { once: true },
    );
    image.addEventListener('error', () => resolve(), { once: true });
  });
}

/**
 * Case browser modal. One overlay is created per page; its body swaps between
 * contents, the spinning reel and the result. A run token invalidates every
 * timer or await when the panel is closed mid-spin.
 */
export function createCasePanel(
  root: HTMLElement = document.body,
  options: CasePanelOptions = {},
): CasePanelHandle {
  const overlay = element('div', 'detail-overlay case-overlay');
  overlay.hidden = true;

  const dialog = element('div', 'detail-dialog case-dialog');
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', 'Weapon case');

  const closeButton = element('button', 'detail-close', '×');
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Close case');

  const media = element('div', 'detail-media case-media');
  const image = element('img', 'detail-image case-image');
  image.loading = 'eager';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  const imageFallback = element('p', 'detail-image-fallback', 'Image unavailable');
  imageFallback.hidden = true;
  media.append(image, imageFallback);

  const body = element('div', 'detail-body case-body');
  dialog.append(closeButton, media, body);
  overlay.append(dialog);
  root.append(overlay);

  let current: WeaponCase | null = null;
  let openFlag = false;
  let previousFocus: HTMLElement | null = null;
  let sessionOpens = 0;

  let spinToken = 0;
  let spinTimer = 0;
  let activeStrip: HTMLElement | null = null;
  let transitionListener: ((event: TransitionEvent) => void) | null = null;

  function cancelSpin(): void {
    spinToken += 1;
    if (spinTimer) {
      window.clearTimeout(spinTimer);
      spinTimer = 0;
    }
    if (activeStrip && transitionListener) {
      activeStrip.removeEventListener('transitionend', transitionListener);
    }
    activeStrip = null;
    transitionListener = null;
  }

  function showCaseImage(entry: WeaponCase): void {
    media.style.removeProperty('--rarity');
    image.hidden = false;
    imageFallback.hidden = true;
    image.onerror = () => {
      image.hidden = true;
      imageFallback.hidden = false;
    };
    image.alt = `${entry.name} case`;
    image.src = entry.img;
  }

  function renderOdds(entry: WeaponCase): HTMLElement {
    const table = element('table', 'odds-table');
    const head = element('thead');
    const headRow = element('tr');
    headRow.append(element('th', '', 'Tier'), element('th', '', 'Chance'));
    head.append(headRow);

    const tableBody = element('tbody');
    for (const tier of [...caseTiers(entry)].reverse()) {
      const row = element('tr');
      const tierCell = element('td');
      const label = element('span', 'odds-tier');
      label.style.setProperty('--rarity', tier.color);
      label.append(element('span', 'rarity-dot'), element('span', '', tier.label));
      tierCell.append(label);

      const chanceCell = element('td');
      chanceCell.append(
        element('strong', '', `${(tier.chance * 100).toFixed(2)}%`),
      );

      row.append(tierCell, chanceCell);
      tableBody.append(row);
    }

    table.append(head, tableBody);
    return table;
  }

  function renderBrowse(): void {
    if (!current) return;
    const entry = current;
    showCaseImage(entry);

    dialog.setAttribute('aria-label', entry.name);
    body.replaceChildren();
    body.append(
      element('p', 'detail-eyebrow', 'WEAPON CASE · SIMULATED'),
      element('h2', 'detail-title', entry.name),
      element(
        'p',
        'case-sub',
        `Released ${formatDate(entry.date)} · ${entry.items.length} items · ${entry.rare.length} rare specials`,
      ),
    );

    const counts = new Map<string, number>();
    for (const item of entry.items) {
      counts.set(item.r, (counts.get(item.r) ?? 0) + 1);
    }
    const chips = element('div', 'case-tiers');
    for (const rarity of CASE_RARITY_ORDER) {
      const amount = counts.get(rarity) ?? 0;
      if (amount === 0) continue;
      const sample = entry.items.find((item) => item.r === rarity);
      const chip = element('span', 'case-tier');
      chip.style.setProperty('--rarity', sample?.c ?? '#8b8b8b');
      chip.append(
        element('span', 'rarity-dot'),
        element('span', '', rarity),
        element('b', '', `×${amount}`),
      );
      chips.append(chip);
    }
    body.append(chips);

    const contents = addSection(body, `Contents · ${entry.items.length}`);
    const itemList = element('ul', 'case-items');
    for (const item of sortByRarity(entry.items)) itemList.append(createThumb(item));
    contents.append(itemList);

    const rareSection = addSection(
      body,
      `Rare special items · ${entry.rare.length}`,
    );
    if (entry.rare.length === 0) {
      rareSection.append(
        element('p', 'detail-muted', 'This case has no rare special items.'),
      );
    } else {
      const rareRow = element('ul', 'case-rare-row');
      for (const item of sortByRarity(entry.rare)) {
        rareRow.append(createThumb(item));
      }
      rareSection.append(rareRow);
    }

    const oddsSection = addSection(body, 'Drop odds');
    oddsSection.append(renderOdds(entry));
    oddsSection.append(
      element(
        'p',
        'case-sim',
        'Rare special covers knives and gloves. Chances are per case and renormalised if a tier is missing.',
      ),
    );

    const openButton = element('button', 'case-open', 'Open case');
    openButton.type = 'button';
    openButton.addEventListener('click', startSpin);
    oddsSection.append(openButton);
    oddsSection.append(
      element(
        'p',
        'case-sim',
        'Simulation only — no money, no purchases, no real items, no trades.',
      ),
    );

    body.scrollTop = 0;
  }

  function renderResult(pick: CasePick): void {
    body.replaceChildren();
    const result = element('div', 'case-result');
    result.style.setProperty('--rarity', pick.item.c);

    const plate = element('div', 'case-result__plate');
    const resultImage = document.createElement('img');
    resultImage.loading = 'eager';
    resultImage.decoding = 'async';
    resultImage.referrerPolicy = 'no-referrer';
    resultImage.alt = pick.item.n;
    resultImage.src = pick.item.img;
    plate.append(resultImage);

    const rarity = element('p', 'case-result__rarity');
    const dot = element('span', 'rarity-dot');
    dot.style.background = pick.item.c;
    rarity.append(dot, element('span', '', pick.item.r));
    if (pick.tier === 'rare') {
      rarity.append(element('span', 'case-result__rare', RARE_SPECIAL_LABEL));
    }

    const actions = element('div', 'case-result__actions');
    const again = element('button', 'case-open', 'Open again');
    again.type = 'button';
    again.addEventListener('click', startSpin);
    const back = element('button', 'case-result__back', 'Back to case');
    back.type = 'button';
    back.addEventListener('click', renderBrowse);
    actions.append(again, back);

    result.append(
      element('p', 'case-result__kicker', 'SIMULATED UNBOXING'),
      element('h2', 'case-result__title', 'You unboxed'),
      plate,
      rarity,
      element('h3', 'case-result__name', pick.item.n),
      element(
        'p',
        'case-result__counter',
        `Case #${sessionOpens} opened this session`,
      ),
      actions,
      element(
        'p',
        'case-sim',
        'No real item was granted. Nothing is saved or tradeable.',
      ),
    );

    body.append(result);
    body.scrollTop = 0;
    again.focus({ preventScroll: true });
  }

  function renderSpin(entry: WeaponCase, pick: CasePick, token: number): void {
    body.replaceChildren();
    const stage = element('div', 'case-spin');
    const status = element(
      'p',
      'case-spin__status',
      `Preparing ${entry.name}…`,
    );
    const reel = element('div', 'case-reel');
    const strip = element('div', 'case-reel__strip');
    const marker = element('span', 'case-reel__marker');
    marker.setAttribute('aria-hidden', 'true');
    reel.append(strip, marker);
    stage.append(status, reel);
    body.append(stage);

    const filler = [...entry.items, ...entry.rare.slice(0, 3)];
    const slots: CaseItem[] = [];
    for (let index = 0; index < REEL_SIZE; index += 1) {
      slots.push(filler[Math.floor(Math.random() * filler.length)] ?? pick.item);
    }
    slots[WINNER_SLOT] = pick.item;

    const reelImages: HTMLImageElement[] = [];
    for (let index = 0; index < REEL_SIZE; index += 1) {
      const item = slots[index];
      const tile = element('div', 'case-reel__item');
      tile.dataset.slot = String(index);
      tile.dataset.name = item.n;

      const plate = element('span', 'case-reel__plate');
      plate.style.setProperty('--rarity', item.c);

      const reelImage = document.createElement('img');
      reelImage.loading = 'eager';
      reelImage.decoding = 'async';
      reelImage.referrerPolicy = 'no-referrer';
      reelImage.alt = index === WINNER_SLOT ? item.n : '';
      reelImage.src = item.img;
      reelImages.push(reelImage);

      plate.append(reelImage);
      tile.append(plate);
      strip.append(tile);
    }

    // Wait for the first visible tiles and the winner's neighbours before the
    // strip moves; Steam's CDN is slow and a blank reel looks broken.
    const visibleSlots = new Set<number>();
    for (let index = 0; index < 10; index += 1) visibleSlots.add(index);
    for (let index = WINNER_SLOT - 4; index <= WINNER_SLOT + 4; index += 1) {
      visibleSlots.add(index);
    }
    const visibleImages = [...visibleSlots]
      .map((index) => reelImages[index])
      .filter((reelImage): reelImage is HTMLImageElement => Boolean(reelImage));

    const animate = async (): Promise<void> => {
      await Promise.race([Promise.all(visibleImages.map(decodeImage)), delay(2000)]);
      if (token !== spinToken || !openFlag) return;

      status.textContent = `Opening ${entry.name}…`;
      strip.style.transition = 'none';
      strip.style.transform = 'translate3d(0, 0, 0)';
      void strip.offsetWidth;

      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => resolve());
        });
      });
      if (token !== spinToken || !openFlag) return;

      const offset = -(
        WINNER_SLOT * REEL_ITEM_WIDTH +
        REEL_ITEM_WIDTH / 2 -
        reel.clientWidth / 2
      );

      const finish = (): void => {
        if (token !== spinToken || !openFlag) return;
        if (spinTimer) {
          window.clearTimeout(spinTimer);
          spinTimer = 0;
        }
        if (activeStrip && transitionListener) {
          activeStrip.removeEventListener('transitionend', transitionListener);
        }
        activeStrip = null;
        transitionListener = null;
        sessionOpens += 1;
        renderResult(pick);
      };

      transitionListener = (event: TransitionEvent) => {
        if (event.target === strip && event.propertyName === 'transform') {
          finish();
        }
      };
      activeStrip = strip;
      strip.addEventListener('transitionend', transitionListener);
      strip.style.transition = `transform ${SPIN_MS}ms ${SPIN_EASING}`;
      strip.style.transform = `translate3d(${offset}px, 0, 0)`;
      spinTimer = window.setTimeout(finish, SPIN_MS + 250);
    };

    void animate();
  }

  function startSpin(): void {
    if (!current) return;
    const entry = current;
    cancelSpin();
    const token = ++spinToken;
    renderSpin(entry, pickCaseItem(entry), token);
  }

  function close(): void {
    if (!openFlag) return;
    openFlag = false;
    cancelSpin();
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('detail-open');
    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus({ preventScroll: true });
    }
    previousFocus = null;
    current = null;
    options.onClose?.();
  }

  function open(entry: WeaponCase): void {
    if (!openFlag) {
      previousFocus =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      openFlag = true;
    }
    cancelSpin();
    current = entry;
    renderBrowse();
    overlay.hidden = false;
    overlay.classList.add('is-open');
    document.body.classList.add('detail-open');
    closeButton.focus({ preventScroll: true });
  }

  closeButton.addEventListener('click', close);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openFlag) {
      event.preventDefault();
      close();
    }
  });

  return {
    open,
    close,
    isOpen: () => openFlag,
  };
}
