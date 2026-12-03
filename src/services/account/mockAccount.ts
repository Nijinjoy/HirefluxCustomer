import type { Address, GivenReview } from '../../types/account';

export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr1',
    label: 'Home',
    line: '12B, Palm Grove Apartments, Kakkanad, Kochi 682030',
    landmark: 'Near Infopark Gate 2',
    isDefault: true,
  },
  {
    id: 'addr2',
    label: 'Work',
    line: '4th Floor, Lulu Cyber Tower, Kakkanad, Kochi 682042',
    isDefault: false,
  },
];

export const MOCK_REVIEWS: GivenReview[] = [
  {
    id: 'r1',
    workerId: 'w5',
    job: 'Wardrobe hinge repair',
    rating: 5,
    text: 'Came on time, fixed both doors quickly and cleaned up after. Would hire again.',
    date: '2026-11-26',
  },
  {
    id: 'r2',
    workerId: 'w8',
    job: 'Fix wiring in hall',
    rating: 4,
    text: 'Good work and explained the problem clearly. Slightly late.',
    date: '2026-11-21',
  },
  {
    id: 'r3',
    workerId: 'w1',
    job: 'Bathroom tap replacement',
    rating: 5,
    text: 'Very professional. Brought the right parts first time.',
    date: '2026-10-30',
  },
];
