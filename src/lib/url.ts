/** Removes a trailing slash (except for the home page "/"). */
export function normalisePath(path: string): string {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
}

/**
 * True when `href` is the page being viewed, or a parent section of it.
 * The home page only matches itself, otherwise it would match everything.
 */
export function isCurrentPage(href: string, currentPath: string): boolean {
  const target = normalisePath(href.split('#')[0] ?? href);
  const current = normalisePath(currentPath);
  if (target === '/') return current === '/';
  return current === target || current.startsWith(`${target}/`);
}
