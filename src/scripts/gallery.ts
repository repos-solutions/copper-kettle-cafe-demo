/**
 * Gallery enhancements: category filters and opening photos in the lightbox.
 * Without JavaScript, every photo is shown and each one links to the full-size
 * image, so nothing is lost.
 */
import { createLightbox, type LightboxItem } from '@/scripts/lightbox';

export function initGallery(root: HTMLElement): void {
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-gallery-link]'));
  const filters = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-gallery-filter]'));
  const status = root.querySelector<HTMLElement>('[data-gallery-status]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-lightbox]');
  const lightbox = dialog ? createLightbox(dialog) : null;

  const itemOf = (link: HTMLAnchorElement): HTMLElement | null => link.closest('li');
  const visibleLinks = (): HTMLAnchorElement[] => links.filter((link) => !itemOf(link)?.hidden);

  // ---- Filtering ----
  for (const button of filters) {
    button.addEventListener('click', () => {
      const category = button.dataset['galleryFilter'] ?? 'all';

      for (const other of filters) {
        other.setAttribute('aria-pressed', String(other === button));
      }
      for (const link of links) {
        const item = itemOf(link);
        if (item) item.hidden = category !== 'all' && item.dataset['category'] !== category;
      }

      // Tell screen-reader users what changed (the region is aria-live).
      const count = visibleLinks().length;
      if (status) status.textContent = `Showing ${count} ${count === 1 ? 'photo' : 'photos'}`;
    });
  }

  // ---- Lightbox ----
  if (!lightbox) return;

  for (const link of links) {
    link.addEventListener('click', (event) => {
      // Let Ctrl/Cmd/Shift-click open the image in a new tab as usual.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();

      const visible = visibleLinks();
      const items: LightboxItem[] = visible.map((visibleLink) => ({
        src: visibleLink.href,
        alt: visibleLink.querySelector('img')?.alt ?? '',
        caption: visibleLink.dataset['caption'] ?? '',
      }));
      lightbox.open(items, Math.max(0, visible.indexOf(link)));
    });
  }
}
