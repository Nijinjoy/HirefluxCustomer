export const PHONE_LENGTH = 10;
export const COUNTRY_CODE = '+91';

const INDIAN_MOBILE = /^[6-9]\d{9}$/;

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '').slice(0, PHONE_LENGTH);
}

export function formatPhone(digits: string): string {
  return digits.length > 5
    ? `${digits.slice(0, 5)} ${digits.slice(5)}`
    : digits;
}

export function isValidIndianMobile(digits: string): boolean {
  return INDIAN_MOBILE.test(digits);
}

export function getPhoneError(digits: string): string | null {
  if (digits.length === 0) {
    return 'Enter your mobile number';
  }
  if (digits.length < PHONE_LENGTH) {
    return 'Mobile number must be 10 digits';
  }
  if (!isValidIndianMobile(digits)) {
    return 'Enter a valid Indian mobile number';
  }
  return null;
}
