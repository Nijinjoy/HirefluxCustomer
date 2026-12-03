import type { JobPostDraft, JobPostErrors } from '../types/job';
import type { ServiceCategory } from '../types/service';

export const JOB_DESCRIPTION_MIN = 15;
export const JOB_DESCRIPTION_MAX = 500;
export const JOB_PHOTOS_MAX = 5;
export const JOB_DATE_RANGE_DAYS = 14;
export const CUSTOM_CATEGORY_MIN = 2;
export const CUSTOM_CATEGORY_MAX = 40;

export const OTHER_CATEGORY_ID = 'other';
export const OTHER_CATEGORY: ServiceCategory = {
  id: OTHER_CATEGORY_ID,
  label: 'Other',
  emoji: '✏️',
};

export const EMPTY_JOB_POST: JobPostDraft = {
  categoryId: null,
  customCategory: '',
  description: '',
  photos: [],
  location: '',
  preferredDate: null,
};

export function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** The selectable preferred dates: today plus the following days. */
export function upcomingDates(
  from: Date = new Date(),
  days: number = JOB_DATE_RANGE_DAYS,
): Date[] {
  return Array.from(
    { length: days },
    (_, i) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + i),
  );
}

export function validateJobPost(draft: JobPostDraft): JobPostErrors {
  const errors: JobPostErrors = {};

  if (!draft.categoryId) {
    errors.categoryId = 'Pick the kind of work you need.';
  } else if (
    draft.categoryId === OTHER_CATEGORY_ID &&
    draft.customCategory.trim().length < CUSTOM_CATEGORY_MIN
  ) {
    errors.categoryId = 'Type the kind of work you need.';
  }
  if (draft.description.trim().length < JOB_DESCRIPTION_MIN) {
    errors.description = `Describe the issue in at least ${JOB_DESCRIPTION_MIN} characters.`;
  }
  if (draft.photos.length > JOB_PHOTOS_MAX) {
    errors.photos = `Add up to ${JOB_PHOTOS_MAX} photos.`;
  }
  if (!draft.location.trim()) {
    errors.location = 'Tell workers where the job is.';
  }
  if (!draft.preferredDate) {
    errors.preferredDate = 'Choose when you want it done.';
  }

  return errors;
}

/** Display label for the chosen category, or null when none is chosen. */
export function jobCategoryLabel(
  draft: Pick<JobPostDraft, 'categoryId' | 'customCategory'>,
  categories: readonly ServiceCategory[],
): string | null {
  if (draft.categoryId === OTHER_CATEGORY_ID) {
    return draft.customCategory.trim() || null;
  }
  return categories.find(c => c.id === draft.categoryId)?.label ?? null;
}

export type JobPostStep = {
  key: 'category' | 'details' | 'whereWhen' | 'review';
  title: string;
  subtitle: string;
  /** Draft fields checked before leaving this step. */
  fields: readonly (keyof JobPostDraft)[];
};

export const JOB_POST_STEPS: readonly JobPostStep[] = [
  {
    key: 'category',
    title: 'What do you need?',
    subtitle: 'Pick the kind of worker for the job.',
    fields: ['categoryId'],
  },
  {
    key: 'details',
    title: 'Describe the job',
    subtitle: 'A clear description and photos help workers quote accurately.',
    fields: ['description', 'photos'],
  },
  {
    key: 'whereWhen',
    title: 'Where and when?',
    subtitle: 'Tell workers where to come and your preferred day.',
    fields: ['location', 'preferredDate'],
  },
  {
    key: 'review',
    title: 'Review your job',
    subtitle: 'Check everything looks right, then post it.',
    fields: [],
  },
];

/** Validation errors limited to the given fields. */
export function validateJobPostFields(
  draft: JobPostDraft,
  fields: readonly (keyof JobPostDraft)[],
): JobPostErrors {
  const all = validateJobPost(draft);
  const errors: JobPostErrors = {};
  for (const field of fields) {
    if (all[field]) {
      errors[field] = all[field];
    }
  }
  return errors;
}
