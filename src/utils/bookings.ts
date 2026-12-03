import type { Booking, BookingStatus } from '../types/booking';

export const BOOKING_STATUSES: readonly BookingStatus[] = [
  'pending',
  'confirmed',
  'ongoing',
  'completed',
  'cancelled',
];

export const BOOKING_STATUS_LABEL: Record<BookingStatus, string> = {
  pending: 'Pending quotes',
  confirmed: 'Confirmed',
  ongoing: 'Ongoing',
  completed: 'Completed',
  cancelled: 'Cancelled',
};

export function countByStatus(
  bookings: readonly Booking[],
): Record<BookingStatus, number> {
  const counts: Record<BookingStatus, number> = {
    pending: 0,
    confirmed: 0,
    ongoing: 0,
    completed: 0,
    cancelled: 0,
  };
  for (const b of bookings) {
    counts[b.status] += 1;
  }
  return counts;
}

/**
 * Bookings in one status. Upcoming work (pending, confirmed, ongoing) is
 * soonest first; history (completed, cancelled) is most recent first.
 */
export function bookingsWithStatus(
  bookings: readonly Booking[],
  status: BookingStatus,
): Booking[] {
  const history = status === 'completed' || status === 'cancelled';
  return bookings
    .filter(b => b.status === status)
    .sort((a, b) =>
      history ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date),
    );
}

function updateBooking(
  bookings: readonly Booking[],
  id: string,
  allowed: readonly BookingStatus[],
  change: (b: Booking) => Booking,
): Booking[] {
  return bookings.map(b =>
    b.id === id && allowed.includes(b.status) ? change(b) : b,
  );
}

export function acceptQuote(
  bookings: readonly Booking[],
  bookingId: string,
  workerId: string,
): Booking[] {
  return updateBooking(bookings, bookingId, ['pending'], b => {
    const quote = b.quotes.find(q => q.workerId === workerId);
    if (!quote) {
      return b;
    }
    return {
      ...b,
      status: 'confirmed',
      workerId,
      amount: quote.amount,
      unit: quote.unit,
      quotes: [],
    };
  });
}

export function declineQuote(
  bookings: readonly Booking[],
  bookingId: string,
  workerId: string,
): Booking[] {
  return updateBooking(bookings, bookingId, ['pending'], b => ({
    ...b,
    quotes: b.quotes.filter(q => q.workerId !== workerId),
  }));
}

export function cancelBooking(
  bookings: readonly Booking[],
  bookingId: string,
): Booking[] {
  return updateBooking(bookings, bookingId, ['pending', 'confirmed'], b => ({
    ...b,
    status: 'cancelled',
    quotes: [],
    cancelReason: 'Cancelled by you',
  }));
}

export function completeBooking(
  bookings: readonly Booking[],
  bookingId: string,
): Booking[] {
  return updateBooking(bookings, bookingId, ['ongoing'], b => ({
    ...b,
    status: 'completed',
    progress: undefined,
  }));
}

export function rateBooking(
  bookings: readonly Booking[],
  bookingId: string,
  rating: number,
): Booking[] {
  const stars = Math.min(5, Math.max(1, Math.round(rating)));
  return updateBooking(bookings, bookingId, ['completed'], b => ({
    ...b,
    rating: stars,
  }));
}

/** "Today" / "Tomorrow" / "Yesterday", otherwise e.g. "Tue, 2 Dec". */
export function formatBookingDate(dateKey: string, now: Date = new Date()) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((date.getTime() - today.getTime()) / 86_400_000);
  if (diff === 0) {
    return 'Today';
  }
  if (diff === 1) {
    return 'Tomorrow';
  }
  if (diff === -1) {
    return 'Yesterday';
  }
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}
