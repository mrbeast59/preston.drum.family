import type { DetailHandle, Skin } from '../types/skin';
import { createFloatBar } from './float-bar';

let detailSequence = 0;

interface DetailOptions {
  onCollection?: (collection: string) => void;
}

function formatFloat(value: number): string {
  return value.toFixed(4);
}

function floatRange(skin: Skin): string {
  if (skin.minFloat === null || skin.maxFloat === null) return 'Not applicable';
  return `${formatFloat(skin.minFloat)} – ${formatFloat(skin.maxFloat)}`;
}

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (typeof text === 'string') node.textContent = text;
  return node;
}

function addStat(list: HTMLElement, label: string, value: string): void {
  const item = element('div', 'detail-stat');
  const term = element('dt', 'detail-stat-label', label);
  const detail = element('dd', 'detail-stat-value', value);
  item.append(term, detail);
  list.append(item);
}

function addSection(body: HTMLElement, title: string): HTMLElement {
  const section = element('section', 'detail-section');
  const heading = element('h3', 'detail-section-title', title);
  section.append(heading);
  body.append(section);
  return section;
}

/**
 * Full-screen finish detail overlay. One instance is created per page.
 * All data is written with textContent; no dataset strings become markup.
 */
export function createDetail(
  root: HTMLElement = document.body,
  options: DetailOptions = {},
): DetailHandle {
  detailSequence += 1;
  const titleId = `detail-title-${detailSequence}`;

  const overlay = element('div', 'detail-overlay');
  overlay.hidden = true;

  const dialog = element('div', 'detail-dialog');
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', titleId);

  const closeButton = element('button', 'detail-close', '×');
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Close details');

  const layout = element('div', 'detail-layout');
  const media = element('div', 'detail-media');
  const image = element('img', 'detail-image');
  image.loading = 'eager';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';

  const fallback = element('p', 'detail-image-fallback', 'Image unavailable');
  fallback.hidden = true;

  const body = element('div', 'detail-body');

  media.append(image, fallback);
  layout.append(media, body);
  dialog.append(closeButton, layout);
  overlay.append(dialog);
  root.append(overlay);

  let openFlag = false;
  let previousFocus: HTMLElement | null = null;

  const close = (): void => {
    if (!openFlag) return;
    openFlag = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('detail-open');
    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus({ preventScroll: true });
    }
    previousFocus = null;
  };

  const render = (skin: Skin): void => {
    body.replaceChildren();

    const eyebrow = element('p', 'detail-eyebrow', `${skin.weapon} · ${skin.category}`);

    const title = element('h2', 'detail-title', skin.finish);
    title.id = titleId;
    title.title = skin.name;

    const subline = element('div', 'detail-subline');

    const rarity = element('p', 'detail-rarity');
    const rarityDot = element('span', 'rarity-dot');
    rarityDot.style.background = skin.rarityColor;
    rarity.append(rarityDot, element('span', 'detail-rarity-label', skin.rarity));

    const flags = element('div', 'detail-flags');
    if (skin.stattrak) {
      flags.append(element('span', 'detail-flag detail-flag--stattrak', 'StatTrak'));
    }
    if (skin.souvenir) {
      flags.append(element('span', 'detail-flag detail-flag--souvenir', 'Souvenir'));
    }
    subline.append(rarity);
    if (flags.childElementCount > 0) subline.append(flags);

    const stats = element('dl', 'detail-stats');
    addStat(stats, 'Float range', floatRange(skin));
    addStat(stats, 'Finish', skin.finish);
    addStat(stats, 'Weapon', skin.weapon);
    addStat(stats, 'Category', skin.category);
    addStat(stats, 'Collections', String(skin.collections.length));

    body.append(eyebrow, title, subline, stats);

    const floatSection = addSection(body, 'Float window');
    floatSection.append(createFloatBar(skin));

    const wearSection = addSection(body, 'Wear variants');
    if (skin.wears.length === 0) {
      wearSection.append(
        element('p', 'detail-muted', 'No wear variants — vanilla finish.'),
      );
    } else {
      const wearList = element('ul', 'wear-list');
      for (const wear of skin.wears) {
        const chip = element('li', 'wear-chip', wear);
        wearList.append(chip);
      }
      wearSection.append(wearList);
    }

    const collectionSection = addSection(body, 'Source collections');
    if (skin.collections.length === 0) {
      collectionSection.append(
        element(
          'p',
          'detail-muted',
          'No collection — this item is not tied to a case collection.',
        ),
      );
    } else {
      const collectionList = element('ul', 'collection-list');
      for (const collection of skin.collections) {
        const item = element('li');
        const link = element('button', 'collection-tag', collection) as HTMLButtonElement;
        link.type = 'button';
        link.title = `Filter by ${collection}`;
        link.addEventListener('click', () => {
          close();
          options.onCollection?.(collection);
        });
        item.append(link);
        collectionList.append(item);
      }
      collectionSection.append(collectionList);
    }

    body.append(
      element(
        'p',
        'detail-note',
        'Fan-made reference. Names and imagery belong to their respective owners.',
      ),
    );

    media.style.setProperty('--rarity', skin.rarityColor);
    image.hidden = false;
    fallback.hidden = true;
    image.onerror = () => {
      image.hidden = true;
      fallback.hidden = false;
    };
    image.alt = `${skin.name} finish`;
    image.src = skin.image;

    body.scrollTop = 0;
  };

  const open = (skin: Skin): void => {
    if (!openFlag) {
      previousFocus =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    openFlag = true;
    render(skin);
    overlay.hidden = false;
    overlay.classList.add('is-open');
    document.body.classList.add('detail-open');
    closeButton.focus({ preventScroll: true });
  };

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
