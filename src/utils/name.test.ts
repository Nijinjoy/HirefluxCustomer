import { getInitials, getNameError, normalizeName } from './name';

describe('normalizeName', () => {
  it('trims and collapses spaces', () => {
    expect(normalizeName('  Ravi   Kumar ')).toBe('Ravi Kumar');
  });
});

describe('getNameError', () => {
  it('accepts English, Hindi and common name punctuation', () => {
    expect(getNameError('Ravi Kumar')).toBeNull();
    expect(getNameError("D'Souza")).toBeNull();
    expect(getNameError('R. K. Sharma')).toBeNull();
    expect(getNameError('रवि कुमार')).toBeNull();
  });

  it('explains what is wrong', () => {
    expect(getNameError('   ')).toBe('Enter your name');
    expect(getNameError('R')).toBe('Name is too short');
    expect(getNameError('Ravi123')).toBe('Use letters only');
    expect(getNameError('a'.repeat(51))).toBe(
      'Name must be under 50 characters',
    );
  });
});

describe('getInitials', () => {
  it('uses the first and last name', () => {
    expect(getInitials('ravi kumar')).toBe('RK');
    expect(getInitials('R. K. Sharma')).toBe('RS');
    expect(getInitials('Priya')).toBe('P');
    expect(getInitials('   ')).toBe('');
  });
});
