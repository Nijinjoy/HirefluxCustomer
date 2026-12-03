import {
  addDefaultableItem,
  averageRating,
  getEmailError,
  removeDefaultableItem,
  setDefaultItem,
} from './account';

const A = { id: 'a', isDefault: true };
const B = { id: 'b', isDefault: false };
const C = { id: 'c', isDefault: false };

const defaults = (items: { id: string; isDefault: boolean }[]) =>
  items.filter(i => i.isDefault).map(i => i.id);

describe('default items', () => {
  it('keeps exactly one default when switching', () => {
    expect(defaults(setDefaultItem([A, B, C], 'c'))).toEqual(['c']);
  });

  it('ignores an unknown id', () => {
    expect(defaults(setDefaultItem([A, B], 'zzz'))).toEqual(['a']);
  });

  it('makes the first added item the default', () => {
    expect(defaults(addDefaultableItem([], B))).toEqual(['b']);
    expect(defaults(addDefaultableItem([A], B))).toEqual(['a']);
    expect(
      defaults(addDefaultableItem([A], { id: 'b', isDefault: true })),
    ).toEqual(['b']);
  });

  it('hands the default on when the default is removed', () => {
    expect(defaults(removeDefaultableItem([A, B, C], 'a'))).toEqual(['b']);
    expect(defaults(removeDefaultableItem([A, B], 'b'))).toEqual(['a']);
    expect(removeDefaultableItem([A], 'a')).toEqual([]);
  });
});

describe('validation', () => {
  it('treats email as optional', () => {
    expect(getEmailError('')).toBeNull();
    expect(getEmailError(' me@example.com ')).toBeNull();
    expect(getEmailError('me@example')).not.toBeNull();
  });
});

describe('averageRating', () => {
  it('rounds to one decimal and handles no ratings', () => {
    expect(averageRating([5, 4, 4])).toBe(4.3);
    expect(averageRating([])).toBeNull();
  });
});
