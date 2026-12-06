import type { Skin } from '../types/skin';

function rangeText(skin: Skin): string {
  if (skin.minFloat === null || skin.maxFloat === null) return 'Float n/a';
  return `${skin.minFloat.toFixed(2)}–${skin.maxFloat.toFixed(2)} float`;
}

function collectionText(skin: Skin): string {
  if (skin.collections.length === 0) return 'No collection';
  const first = skin.collections[0];
  return skin.collections.length > 1 ? `${first} +${skin.collections.length - 1}` : first;
}

export function createCard(skin: Skin, onSelect: (skin: Skin) => void): HTMLElement {
  const card = document.createElement('article');
  card.className = 'skin-card';
  card.dataset.id = skin.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', `Open details for ${skin.name}`);
  card.style.setProperty('--rarity', skin.rarityColor);

  const media = document.createElement('div');
  media.className = 'skin-card__media';

  const weapon = document.createElement('span');
  weapon.className = 'skin-card__weapon';
  weapon.textContent = skin.weapon;

  const flags = document.createElement('div');
  flags.className = 'skin-card__flags';
  if (skin.stattrak) {
    const st = document.createElement('span');
    st.className = 'badge badge--st';
    st.textContent = 'StatTrak';
    flags.append(st);
  }
  if (skin.souvenir) {
    const sv = document.createElement('span');
    sv.className = 'badge badge--sv';
    sv.textContent = 'Souvenir';
    flags.append(sv);
  }

  const image = document.createElement('img');
  image.className = 'skin-card__image';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.referrerPolicy = 'no-referrer';
  image.alt = `${skin.name} finish`;
  image.src = skin.image;
  image.addEventListener('error', () => {
    card.classList.add('is-broken');
  });

  const fallback = document.createElement('span');
  fallback.className = 'skin-card__fallback';
  fallback.textContent = 'IMAGE UNAVAILABLE';

  media.append(weapon, flags, image, fallback);

  const body = document.createElement('div');
  body.className = 'skin-card__body';

  const rarity = document.createElement('div');
  rarity.className = 'skin-card__rarity';
  const dot = document.createElement('span');
  dot.className = 'rarity-dot';
  dot.style.background = skin.rarityColor;
  const rarityText = document.createElement('span');
  rarityText.textContent = skin.rarity;
  rarity.append(dot, rarityText);

  const name = document.createElement('h3');
  name.className = 'skin-card__name';
  name.textContent = skin.finish;
  name.title = skin.name;

  const meta = document.createElement('div');
  meta.className = 'skin-card__meta';
  const collection = document.createElement('span');
  collection.className = 'skin-card__collection';
  collection.textContent = collectionText(skin);
  const range = document.createElement('span');
  range.className = 'skin-card__range';
  range.textContent = rangeText(skin);
  meta.append(collection, range);

  const float = document.createElement('div');
  float.className = 'skin-card__float';
  float.setAttribute('aria-hidden', 'true');
  const bar = document.createElement('span');
  if (skin.minFloat !== null && skin.maxFloat !== null) {
    const min = Math.max(0, Math.min(1, skin.minFloat));
    const max = Math.max(0, Math.min(1, skin.maxFloat));
    bar.style.left = `${min * 100}%`;
    bar.style.width = `${Math.max(0, max - min) * 100}%`;
  } else {
    float.classList.add('is-unknown');
  }
  float.append(bar);

  body.append(rarity, name, meta, float);
  card.append(media, body);

  const open = (): void => onSelect(skin);
  card.addEventListener('click', open);
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  });

  return card;
}
