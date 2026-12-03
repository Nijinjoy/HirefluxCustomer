import type { Booking } from '../../types/booking';
import { toDateKey } from '../../utils/jobPost';

function daysFromToday(days: number): string {
  const now = new Date();
  return toDateKey(
    new Date(now.getFullYear(), now.getMonth(), now.getDate() + days),
  );
}

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 3_600_000).toISOString();
}

export function createMockBookings(): Booking[] {
  return [
    {
      id: 'b1',
      title: 'Kitchen tap leaking',
      category: 'Plumber',
      location: 'Kakkanad, Kochi',
      date: daysFromToday(1),
      status: 'pending',
      quotes: [
        {
          workerId: 'w1',
          amount: 450,
          unit: 'visit',
          note: 'Can replace the washer and cartridge, parts included.',
          sentAt: hoursAgo(1),
        },
        {
          workerId: 'w7',
          amount: 600,
          unit: 'visit',
          note: 'Will check the pipe joints as well.',
          sentAt: hoursAgo(3),
        },
      ],
    },
    {
      id: 'b2',
      title: 'Paint two bedrooms',
      category: 'Painter',
      location: 'Edappally, Kochi',
      date: daysFromToday(6),
      status: 'pending',
      quotes: [],
    },
    {
      id: 'b3',
      title: 'Install ceiling fans',
      category: 'Electrician',
      location: 'Indiranagar, Bengaluru',
      date: daysFromToday(2),
      status: 'confirmed',
      quotes: [],
      workerId: 'w2',
      amount: 799,
      unit: 'day',
    },
    {
      id: 'b4',
      title: 'Deep clean 2BHK',
      category: 'Cleaner',
      location: 'Vyttila, Kochi',
      date: daysFromToday(0),
      status: 'ongoing',
      quotes: [],
      workerId: 'w3',
      amount: 1200,
      unit: 'visit',
      progress: 'Kitchen and living room done',
    },
    {
      id: 'b5',
      title: 'Wardrobe hinge repair',
      category: 'Carpenter',
      location: 'Panampilly Nagar, Kochi',
      date: daysFromToday(-4),
      status: 'completed',
      quotes: [],
      workerId: 'w5',
      amount: 350,
      unit: 'visit',
      rating: 5,
    },
    {
      id: 'b6',
      title: 'Fix wiring in hall',
      category: 'Electrician',
      location: 'Kaloor, Kochi',
      date: daysFromToday(-9),
      status: 'completed',
      quotes: [],
      workerId: 'w8',
      amount: 250,
      unit: 'hour',
    },
    {
      id: 'b7',
      title: 'Cook for house party',
      category: 'Cook',
      location: 'Fort Kochi',
      date: daysFromToday(-2),
      status: 'cancelled',
      quotes: [],
      workerId: 'w6',
      amount: 1500,
      unit: 'day',
      cancelReason: 'Cancelled by you',
    },
  ];
}
