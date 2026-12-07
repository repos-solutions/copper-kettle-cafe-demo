/**
 * A photo viewer built on the native <dialog> element, which gives us focus
 * trapping, Escape to close and focus return for free.
 * Extra keys: ← / → for previous / next. Swipe left/right on touch screens.
 */

export interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
}

export interface Lightbox {
  open: (items: readonly LightboxItem[], startIndex: number) => void;
}

const SWIPE_THRESHOLD_PX = 50;

export function createLightbox(dialog: HTMLDialogElement): Lightbox | null {
  const image = dialog.querySelector<HTMLImageElement>('[data-lightbox-image]');
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const counter = dialog.querySelector<HTMLElement>('[data-lightbox-counter]');
  const prev = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const next = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const close = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  if (!image || !caption || !counter || !prev || !next || !close) return null;

  let items: readonly LightboxItem[] = [];
  let index = 0;

  const show = (newIndex: number): void => {
    if (items.length === 0) return;
    index = (newIndex + items.length) % items.length; // wrap around at both ends
    const item = items[index];
    if (!item) return;
    image.src = item.src;
    image.alt = item.alt;
    caption.textContent = item.caption;
    caption.hidden = item.caption === '';
    counter.textContent = `Photo ${index + 1} of ${items.length}`;
    const single = items.length < 2;
    prev.hidden = single;
    next.hidden = single;
  };

  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });

  // Clicking the dark backdrop (the dialog itself, not its contents) closes it.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  let touchStartX: number | null = null;
  dialog.addEventListener(
    'touchstart',
    (event) => {
      touchStartX = event.touches[0]?.clientX ?? null;
    },
    { passive: true },
  );
  dialog.addEventListener('touchend', (event) => {
    const endX = event.changedTouches[0]?.clientX;
    if (touchStartX === null || endX === undefined) return;
    const distance = endX - touchStartX;
    if (Math.abs(distance) > SWIPE_THRESHOLD_PX) show(distance < 0 ? index + 1 : index - 1);
    touchStartX = null;
  });

  return {
    open(newItems, startIndex) {
      items = newItems;
      show(startIndex);
      dialog.showModal();
    },
  };
}
