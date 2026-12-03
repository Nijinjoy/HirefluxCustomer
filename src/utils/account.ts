type Defaultable = { id: string; isDefault: boolean };

/** Makes `id` the only default item. Unknown ids leave the list unchanged. */
export function setDefaultItem<T extends Defaultable>(
  items: readonly T[],
  id: string,
): T[] {
  if (!items.some(i => i.id === id)) {
    return [...items];
  }
  return items.map(i => ({ ...i, isDefault: i.id === id }));
}

/** Appends an item; the first item, or one flagged default, becomes default. */
export function addDefaultableItem<T extends Defaultable>(
  items: readonly T[],
  item: T,
): T[] {
  const next = [...items, item];
  return item.isDefault || items.length === 0
    ? setDefaultItem(next, item.id)
    : next;
}

/** Removes an item; if it was the default, the first remaining one takes over. */
export function removeDefaultableItem<T extends Defaultable>(
  items: readonly T[],
  id: string,
): T[] {
  const removed = items.find(i => i.id === id);
  const rest = items.filter(i => i.id !== id);
  if (removed?.isDefault && rest.length > 0 && !rest.some(i => i.isDefault)) {
    return setDefaultItem(rest, rest[0].id);
  }
  return rest;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Email is optional: empty is fine, anything else must look like an email. */
export function getEmailError(value: string): string | null {
  const email = value.trim();
  if (!email) {
    return null;
  }
  return EMAIL.test(email) ? null : 'Enter a valid email address';
}

export function getAddressError(line: string): string | null {
  return line.trim().length < 8 ? 'Add the full address' : null;
}

export function averageRating(ratings: readonly number[]): number | null {
  if (ratings.length === 0) {
    return null;
  }
  const sum = ratings.reduce((a, b) => a + b, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
}

export function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random()
    .toString(36)
    .slice(2, 6)}`;
}
