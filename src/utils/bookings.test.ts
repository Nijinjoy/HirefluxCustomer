import type { Booking } from '../types/booking';
import {
  acceptQuote,
  bookingsWithStatus,
  cancelBooking,
  completeBooking,
  countByStatus,
  declineQuote,
  formatBookingDate,
  rateBooking,
} from './bookings';

const base = {
  title: 'Job',
  category: 'Plumber',
  location: 'Kochi',
  quotes: [],
} satisfies Partial<Booking>;

const PENDING: Booking = {
  ...base,
  id: 'p',
  date: '2026-12-02',
  status: 'pending',
  quotes: [
    { workerId: 'w1', amount: 450, unit: 'visit', note: '', sentAt: '' },
    { workerId: 'w2', amount: 600, unit: 'day', note: '', sentAt: '' },
  ],
};
const ONGOING: Booking = {
  ...base,
  id: 'o',
  date: '2026-11-30',
  status: 'ongoing',
};
const DONE_OLD: Booking = {
  ...base,
  id: 'c1',
  date: '2026-11-01',
  status: 'completed',
};
const DONE_NEW: Booking = {
  ...base,
  id: 'c2',
  date: '2026-11-20',
  status: 'completed',
};

const ALL = [PENDING, ONGOING, DONE_OLD, DONE_NEW];

describe('countByStatus', () => {
  it('counts every status, including empty ones', () => {
    expect(countByStatus(ALL)).toEqual({
      pending: 1,
      confirmed: 0,
      ongoing: 1,
      completed: 2,
      cancelled: 0,
    });
  });
});

describe('bookingsWithStatus', () => {
  it('lists history most recent first', () => {
    expect(bookingsWithStatus(ALL, 'completed').map(b => b.id)).toEqual([
      'c2',
      'c1',
    ]);
  });
});

describe('quotations', () => {
  it('accepting a quote confirms the booking with that price', () => {
    const [b] = acceptQuote([PENDING], 'p', 'w2');
    expect(b).toMatchObject({
      status: 'confirmed',
      workerId: 'w2',
      amount: 600,
      unit: 'day',
      quotes: [],
    });
  });

  it('ignores an unknown quote', () => {
    expect(acceptQuote([PENDING], 'p', 'nope')[0]).toBe(PENDING);
  });

  it('declining removes only that quote', () => {
    const [b] = declineQuote([PENDING], 'p', 'w1');
    expect(b.status).toBe('pending');
    expect(b.quotes.map(q => q.workerId)).toEqual(['w2']);
  });
});

describe('status changes', () => {
  it('cancels pending jobs but not ongoing ones', () => {
    expect(cancelBooking([PENDING], 'p')[0].status).toBe('cancelled');
    expect(cancelBooking([ONGOING], 'o')[0]).toBe(ONGOING);
  });

  it('completes only ongoing jobs', () => {
    expect(completeBooking([ONGOING], 'o')[0].status).toBe('completed');
    expect(completeBooking([PENDING], 'p')[0]).toBe(PENDING);
  });

  it('clamps ratings to 1–5 stars on completed jobs', () => {
    expect(rateBooking([DONE_OLD], 'c1', 9)[0].rating).toBe(5);
    expect(rateBooking([DONE_OLD], 'c1', 0)[0].rating).toBe(1);
    expect(rateBooking([ONGOING], 'o', 4)[0].rating).toBeUndefined();
  });
});

describe('formatBookingDate', () => {
  const now = new Date(2026, 10, 30, 21, 0);

  it('uses relative words for nearby days, across month ends', () => {
    expect(formatBookingDate('2026-11-30', now)).toBe('Today');
    expect(formatBookingDate('2026-12-01', now)).toBe('Tomorrow');
    expect(formatBookingDate('2026-11-29', now)).toBe('Yesterday');
  });

  it('falls back to a short date', () => {
    expect(formatBookingDate('2026-12-05', now)).not.toMatch(
      /Today|Tomorrow|Yesterday/,
    );
  });
});
