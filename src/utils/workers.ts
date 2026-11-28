import type { Worker } from '../types/worker';

export function filterWorkers(workers: Worker[], query: string): Worker[] {
  const needle = query.trim().toLowerCase();
  if (!needle) {
    return workers;
  }
  return workers.filter(
    w =>
      w.name.toLowerCase().includes(needle) ||
      w.service.toLowerCase().includes(needle) ||
      w.category.toLowerCase().includes(needle),
  );
}

export const ALL_CATEGORIES = 'All';

export function filterWorkersByCategory(
  workers: Worker[],
  category: string,
): Worker[] {
  if (category === ALL_CATEGORIES) {
    return workers;
  }
  return workers.filter(w => w.category === category);
}

export function getWorkerCategories(workers: Worker[]): string[] {
  return [ALL_CATEGORIES, ...new Set(workers.map(w => w.category))];
}
