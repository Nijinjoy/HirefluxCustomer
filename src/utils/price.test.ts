import { formatPrice } from './price';

describe('formatPrice', () => {
  it('formats rupees without a unit', () => {
    expect(formatPrice(499)).toBe('₹499');
  });

  it('appends the unit', () => {
    expect(formatPrice(799, 'day')).toBe('₹799/day');
    expect(formatPrice(250, 'hour')).toBe('₹250/hr');
  });
});
