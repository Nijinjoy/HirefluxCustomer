export const NAME_MIN_LENGTH = 2;
export const NAME_MAX_LENGTH = 50;

const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;

export function normalizeName(value: string): string {
  return value.trim().replace(/\s+/g, ' ');
}

export function getNameError(value: string): string | null {
  const name = normalizeName(value);
  if (name.length === 0) {
    return 'Enter your name';
  }
  if (name.length < NAME_MIN_LENGTH) {
    return 'Name is too short';
  }
  if (name.length > NAME_MAX_LENGTH) {
    return `Name must be under ${NAME_MAX_LENGTH} characters`;
  }
  if (!NAME_PATTERN.test(name)) {
    return 'Use letters only';
  }
  return null;
}

export function getInitials(value: string): string {
  const parts = normalizeName(value).split(' ').filter(Boolean);
  if (parts.length === 0) {
    return '';
  }
  const first = Array.from(parts[0])[0] ?? '';
  const last = parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : '';
  return (first + last).toUpperCase();
}
