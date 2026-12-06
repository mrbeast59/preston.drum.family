/**
 * A small responsive virtual grid. The viewport owns scrolling; only rows in
 * and around the visible window are mounted. Item count is never truncated.
 */
export interface VirtualRowRenderer {
  (rowIndex: number, columns: number): HTMLElement;
}

export interface VirtualListOptions {
  viewport: HTMLElement;
  rowHeight: number;
  minColumnWidth: number;
  gap: number;
  renderRow: VirtualRowRenderer;
}

export interface VirtualListHandle {
  setItemCount(count: number): void;
  refresh(): void;
  scrollToTop(): void;
  destroy(): void;
}

const BUFFER_ROWS = 3;

export function createVirtualList(options: VirtualListOptions): VirtualListHandle {
  const { viewport, rowHeight, minColumnWidth, gap, renderRow } = options;

  const canvas = document.createElement('div');
  canvas.className = 'grid-canvas';
  canvas.style.position = 'relative';
  viewport.append(canvas);

  let itemCount = 0;
  let columns = 1;
  let rows = 0;
  let frame = 0;
  let destroyed = false;

  function measure(): number {
    const style = window.getComputedStyle(viewport);
    const padding =
      (Number.parseFloat(style.paddingLeft) || 0) +
      (Number.parseFloat(style.paddingRight) || 0);
    return Math.max(0, viewport.clientWidth - padding);
  }

  function computeColumns(): number {
    const width = measure();
    return Math.max(1, Math.floor((width + gap) / (minColumnWidth + gap)));
  }

  function layout(): void {
    rows = columns > 0 ? Math.ceil(itemCount / columns) : 0;
    canvas.style.height = `${rows * rowHeight}px`;
  }

  function render(): void {
    if (destroyed) return;
    const scrollTop = viewport.scrollTop;
    const viewportHeight = viewport.clientHeight;
    const visibleStart = Math.max(0, Math.floor(scrollTop / rowHeight) - BUFFER_ROWS);
    const visibleEnd = Math.min(
      rows,
      Math.ceil((scrollTop + viewportHeight) / rowHeight) + BUFFER_ROWS,
    );

    canvas.replaceChildren();
    if (rows === 0 || visibleEnd <= visibleStart) return;

    const fragment = document.createDocumentFragment();
    for (let rowIndex = visibleStart; rowIndex < visibleEnd; rowIndex += 1) {
      const row = renderRow(rowIndex, columns);
      row.classList.add('grid-row');
      row.style.position = 'absolute';
      row.style.top = `${rowIndex * rowHeight}px`;
      row.style.left = '0';
      row.style.right = '0';
      row.style.display = 'grid';
      row.style.gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
      row.style.gap = `${gap}px`;
      fragment.append(row);
    }
    canvas.append(fragment);
  }

  function scheduleRender(): void {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      render();
    });
  }

  function onScroll(): void {
    scheduleRender();
  }

  function onResize(): void {
    const next = computeColumns();
    if (next !== columns) {
      columns = next;
      layout();
    }
    render();
  }

  viewport.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);

  let observer: ResizeObserver | null = null;
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(onResize);
    observer.observe(viewport);
  }

  columns = computeColumns();
  layout();

  return {
    setItemCount(count: number): void {
      itemCount = Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
      columns = computeColumns();
      layout();
      if (viewport.scrollTop > Math.max(0, rows * rowHeight - viewport.clientHeight)) {
        viewport.scrollTop = 0;
      }
      render();
    },
    refresh(): void {
      columns = computeColumns();
      layout();
      render();
    },
    scrollToTop(): void {
      viewport.scrollTop = 0;
      render();
    },
    destroy(): void {
      destroyed = true;
      if (frame) window.cancelAnimationFrame(frame);
      viewport.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
      canvas.remove();
    },
  };
}
