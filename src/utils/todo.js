export const IS_DEV = import.meta.env.DEV;

/**
 * Returns true when a field is empty or a [TODO...] placeholder.
 */
export function isTodo(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length === 0 || /^\[TODO/i.test(trimmed);
  }
  return false;
}

/**
 * In development, all values (including [TODO] markers) are shown.
 * In production builds, [TODO] and empty values are hidden.
 */
export function shouldRenderValue(value) {
  if (IS_DEV) return true;
  return !isTodo(value);
}

/**
 * Filters a list of items (e.g., skills) so [TODO] entries appear in dev
 * and are stripped cleanly in production builds.
 */
export function filterVisibleItems(items = []) {
  if (IS_DEV) return items;
  return items.filter((item) => !isTodo(item));
}
