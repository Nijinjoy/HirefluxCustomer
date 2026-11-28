import { formatClockTime, formatCountdown } from './time';

describe('formatCountdown', () => {
  it('formats seconds as m:ss', () => {
    expect(formatCountdown(30)).toBe('0:30');
    expect(formatCountdown(5)).toBe('0:05');
    expect(formatCountdown(90)).toBe('1:30');
  });

  it('never goes below zero', () => {
    expect(formatCountdown(-3)).toBe('0:00');
  });
});

describe('formatClockTime', () => {
  it('formats as zero-padded 24-hour HH:MM', () => {
    expect(formatClockTime(new Date(2026, 0, 1, 9, 5))).toBe('09:05');
    expect(formatClockTime(new Date(2026, 0, 1, 16, 42))).toBe('16:42');
    expect(formatClockTime(new Date(2026, 0, 1, 0, 0))).toBe('00:00');
  });
});
