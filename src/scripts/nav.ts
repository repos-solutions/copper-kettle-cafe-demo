/**
 * Progressive enhancement for the main navigation.
 * Without JavaScript the links are simply always visible; with it, small
 * screens get a toggle button that opens and closes the menu panel.
 */

/** Must match the breakpoint used in SiteNav.astro's CSS. */
const DESKTOP_QUERY = '(min-width: 48em)';

export function initNav(): void {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const toggle = nav?.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const panel = nav?.querySelector<HTMLElement>('[data-nav-panel]');
  if (!nav || !toggle || !panel) return;

  const isOpen = (): boolean => toggle.getAttribute('aria-expanded') === 'true';

  const setOpen = (open: boolean): void => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.toggleAttribute('data-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(!isOpen());
  });

  // Close with Escape and return focus to the button.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Close when clicking outside the navigation.
  document.addEventListener('click', (event) => {
    if (isOpen() && event.target instanceof Node && !nav.contains(event.target)) {
      setOpen(false);
    }
  });

  // Close after choosing a link (matters for same-page links like #booking).
  panel.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setOpen(false);
    }
  });

  // Reset when the screen grows to desktop size.
  window.matchMedia(DESKTOP_QUERY).addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
