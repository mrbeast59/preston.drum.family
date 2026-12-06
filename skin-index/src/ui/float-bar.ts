import type { Skin } from '../types/skin';

const WEAR_ZONES = [
  { label: 'FN', from: 0, to: 0.07, title: 'Factory New' },
  { label: 'MW', from: 0.07, to: 0.15, title: 'Minimal Wear' },
  { label: 'FT', from: 0.15, to: 0.38, title: 'Field-Tested' },
  { label: 'WW', from: 0.38, to: 0.45, title: 'Well-Worn' },
  { label: 'BS', from: 0.45, to: 1, title: 'Battle-Scarred' },
] as const;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

function formatFloat(value: number): string {
  return value.toFixed(4);
}

/**
 * Visualise a finish's allowed float window across the five wear zones.
 * Vanilla finishes with no float data get a readable unavailable state.
 */
export function createFloatBar(skin: Skin): HTMLElement {
  const wrapper = document.createElement('div');
  wrapper.className = 'float-visual';

  if (skin.minFloat === null || skin.maxFloat === null) {
    wrapper.classList.add('float-visual--unavailable');
    const message = document.createElement('p');
    message.className = 'float-unavailable';
    message.textContent = 'Float data unavailable for this finish.';
    wrapper.append(message);
    return wrapper;
  }

  const min = clamp01(Math.min(skin.minFloat, skin.maxFloat));
  const max = clamp01(Math.max(skin.minFloat, skin.maxFloat));

  const bar = document.createElement('div');
  bar.className = 'float-bar';
  bar.setAttribute('role', 'img');
  bar.setAttribute(
    'aria-label',
    `Float window ${formatFloat(min)} to ${formatFloat(max)} across Factory New to Battle-Scarred`,
  );

  for (const zone of WEAR_ZONES) {
    const segment = document.createElement('span');
    segment.className = `float-zone float-zone--${zone.label.toLowerCase()}`;
    segment.style.flex = `0 0 ${(zone.to - zone.from) * 100}%`;
    segment.title = zone.title;
    const label = document.createElement('span');
    label.className = 'float-zone-label';
    label.textContent = zone.label;
    segment.append(label);
    bar.append(segment);
  }

  const allowed = document.createElement('span');
  allowed.className = 'float-allowed';
  allowed.style.left = `${min * 100}%`;
  allowed.style.width = `${Math.max(0, max - min) * 100}%`;
  bar.append(allowed);

  if (min > 0) {
    const leftMask = document.createElement('span');
    leftMask.className = 'float-mask float-mask--left';
    leftMask.style.width = `${min * 100}%`;
    bar.append(leftMask);
  }
  if (max < 1) {
    const rightMask = document.createElement('span');
    rightMask.className = 'float-mask float-mask--right';
    rightMask.style.width = `${(1 - max) * 100}%`;
    bar.append(rightMask);
  }

  const minMarker = document.createElement('span');
  minMarker.className = 'float-marker float-marker--min';
  minMarker.style.left = `${min * 100}%`;
  minMarker.textContent = 'min';
  minMarker.title = `Minimum float ${formatFloat(min)}`;
  bar.append(minMarker);

  const maxMarker = document.createElement('span');
  maxMarker.className = 'float-marker float-marker--max';
  maxMarker.style.left = `${max * 100}%`;
  maxMarker.textContent = 'max';
  maxMarker.title = `Maximum float ${formatFloat(max)}`;
  bar.append(maxMarker);

  const labels = document.createElement('div');
  labels.className = 'float-labels';

  const start = document.createElement('span');
  start.textContent = '0.00';

  const range = document.createElement('span');
  range.className = 'float-range';
  range.textContent = `Window ${formatFloat(min)} – ${formatFloat(max)}`;

  const end = document.createElement('span');
  end.textContent = '1.00';

  labels.append(start, range, end);
  wrapper.append(bar, labels);
  return wrapper;
}
