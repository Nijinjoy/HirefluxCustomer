import type { Worker } from '../types/worker';
import {
  ALL_CATEGORIES,
  filterWorkers,
  filterWorkersByCategory,
  getWorkerCategories,
} from './workers';

const make = (id: string, name: string, service: string, category: string) =>
  ({
    id,
    name,
    service,
    category,
    price: 100,
    rating: 4,
    reviews: 1,
    verified: true,
    location: '',
    about: '',
  } satisfies Worker);

const list = [
  make('1', 'Ramesh Kumar', 'Expert Plumbing', 'Plumber'),
  make('2', 'Anita Sharma', 'Deep Home Cleaning', 'Cleaner'),
];

describe('filterWorkers', () => {
  it('returns all for a blank query', () => {
    expect(filterWorkers(list, '  ')).toBe(list);
  });

  it('matches name, service or category, ignoring case', () => {
    expect(filterWorkers(list, 'anita').map(w => w.id)).toEqual(['2']);
    expect(filterWorkers(list, 'PLUMBING').map(w => w.id)).toEqual(['1']);
    expect(filterWorkers(list, 'cleaner').map(w => w.id)).toEqual(['2']);
  });
});

describe('filterWorkersByCategory', () => {
  it('returns all for the All category', () => {
    expect(filterWorkersByCategory(list, ALL_CATEGORIES)).toBe(list);
  });

  it('keeps only the matching category', () => {
    expect(filterWorkersByCategory(list, 'Plumber').map(w => w.id)).toEqual([
      '1',
    ]);
  });
});

describe('getWorkerCategories', () => {
  it('starts with All and lists each category once, in order', () => {
    const withDupe = [...list, make('3', 'X', 'Y', 'Plumber')];
    expect(getWorkerCategories(withDupe)).toEqual([
      'All',
      'Plumber',
      'Cleaner',
    ]);
  });
});
