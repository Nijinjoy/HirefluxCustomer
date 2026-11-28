import {
  digitsOnly,
  formatPhone,
  getPhoneError,
  isValidIndianMobile,
} from './phone';

describe('digitsOnly', () => {
  it('strips non-digits and limits to 10 digits', () => {
    expect(digitsOnly('98765-43210')).toBe('9876543210');
    expect(digitsOnly('+91 98765 432109')).toBe('9198765432');
  });
});

describe('formatPhone', () => {
  it('groups digits as 5 + 5', () => {
    expect(formatPhone('98765')).toBe('98765');
    expect(formatPhone('9876543210')).toBe('98765 43210');
  });
});

describe('isValidIndianMobile', () => {
  it('accepts 10-digit numbers starting with 6-9', () => {
    expect(isValidIndianMobile('9876543210')).toBe(true);
    expect(isValidIndianMobile('6000000000')).toBe(true);
  });

  it('rejects numbers starting with 0-5 or with the wrong length', () => {
    expect(isValidIndianMobile('5876543210')).toBe(false);
    expect(isValidIndianMobile('987654321')).toBe(false);
  });
});

describe('getPhoneError', () => {
  it('explains what is wrong', () => {
    expect(getPhoneError('')).toBe('Enter your mobile number');
    expect(getPhoneError('98765')).toBe('Mobile number must be 10 digits');
    expect(getPhoneError('1234567890')).toBe(
      'Enter a valid Indian mobile number',
    );
    expect(getPhoneError('9876543210')).toBeNull();
  });
});
