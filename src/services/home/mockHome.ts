import { WORKER_PHOTOS } from '../../assets/images';
import type { ServiceCategory } from '../../types/service';
import type { Worker } from '../../types/worker';

export const MOST_BOOKED_SERVICES: ServiceCategory[] = [
  { id: 'plumber', label: 'Plumber', emoji: '🔧' },
  { id: 'electrician', label: 'Electrician', emoji: '💡' },
  { id: 'carpenter', label: 'Carpenter', emoji: '🪚' },
  { id: 'painter', label: 'Painter', emoji: '🖌️' },
  { id: 'mason', label: 'Mason', emoji: '🧱' },
  { id: 'cleaner', label: 'Cleaner', emoji: '🧹' },
  { id: 'cook', label: 'Cook', emoji: '🍳' },
];

const WORKERS: Omit<Worker, 'photo'>[] = [
  {
    id: 'w1',
    name: 'Ramesh Kumar',
    service: 'Expert Plumbing',
    category: 'Plumber',
    price: 499,
    priceUnit: 'visit',
    rating: 4.5,
    reviews: 120,
    verified: true,
    location: 'Kochi, Kerala',
    about:
      "Hi! I'm a certified plumber with 12 years of experience. I fix leaks, fit bathrooms and kitchens, and always leave the place clean. Fast, fair and dependable.",
  },
  {
    id: 'w2',
    name: 'Suresh Electricals',
    service: 'Electrical Services',
    category: 'Electrician',
    price: 799,
    priceUnit: 'day',
    rating: 4.9,
    reviews: 210,
    verified: true,
    location: 'Bengaluru, Karnataka',
    about:
      'Licensed electrician handling wiring, switchboards, fans and inverter setup. Safety first, and I explain every fix before I start.',
  },
  {
    id: 'w3',
    name: 'Anita Sharma',
    service: 'Deep Home Cleaning',
    category: 'Cleaner',
    price: 1299,
    priceUnit: 'session',
    rating: 4.5,
    reviews: 120,
    verified: false,
    location: 'Pune, Maharashtra',
    about:
      'I do deep cleaning for homes and offices, including kitchens, bathrooms and sofas. I bring my own eco-friendly supplies.',
  },
  {
    id: 'w4',
    name: 'Lakshmi Devi',
    service: 'Wall Painting',
    category: 'Painter',
    price: 650,
    priceUnit: 'day',
    rating: 4.7,
    reviews: 165,
    verified: true,
    location: 'Chennai, Tamil Nadu',
    about:
      'Interior and exterior painting with neat edges and no mess. I help you pick colours and finish on time.',
  },
  {
    id: 'w5',
    name: 'Mohammed Irfan',
    service: 'Custom Furniture',
    category: 'Carpenter',
    price: 900,
    priceUnit: 'day',
    rating: 4.8,
    reviews: 98,
    verified: true,
    location: 'Hyderabad, Telangana',
    about:
      'Carpenter making custom wardrobes, beds and kitchen cabinets. I also repair doors, hinges and old furniture.',
  },
  {
    id: 'w6',
    name: 'Priya Nair',
    service: 'Home-style Cooking',
    category: 'Cook',
    price: 350,
    priceUnit: 'visit',
    rating: 4.6,
    reviews: 74,
    verified: false,
    location: 'Thiruvananthapuram, Kerala',
    about:
      "Home cook for daily meals, North and South Indian. Hygienic, punctual, and happy to follow your family's recipes.",
  },
  {
    id: 'w7',
    name: 'Babu Rajan',
    service: 'Brick & Tile Work',
    category: 'Mason',
    price: 850,
    priceUnit: 'day',
    rating: 4.4,
    reviews: 56,
    verified: true,
    location: 'Mysuru, Karnataka',
    about:
      'Mason for brickwork, plastering and tiling. Over 15 years on homes, compound walls and bathroom renovations.',
  },
  {
    id: 'w8',
    name: 'Vikram Singh',
    service: 'Wiring & Repairs',
    category: 'Electrician',
    price: 300,
    priceUnit: 'hour',
    rating: 4.6,
    reviews: 142,
    verified: true,
    location: 'Delhi',
    about:
      'Electrician for quick repairs and new wiring. Available for same-day visits across the city.',
  },
];

export const ALL_WORKERS: Worker[] = WORKERS.map(worker => ({
  ...worker,
  photo: WORKER_PHOTOS[worker.id],
}));

export const POPULAR_WORKERS = ALL_WORKERS.slice(0, 4);
