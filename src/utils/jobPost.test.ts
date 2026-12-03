import {
  EMPTY_JOB_POST,
  JOB_PHOTOS_MAX,
  OTHER_CATEGORY_ID,
  fromDateKey,
  jobCategoryLabel,
  toDateKey,
  upcomingDates,
  JOB_POST_STEPS,
  validateJobPost,
  validateJobPostFields,
} from './jobPost';

const VALID = {
  ...EMPTY_JOB_POST,
  categoryId: 'plumber',
  description: 'Kitchen tap has been dripping for two days.',
  location: 'Indiranagar, Bengaluru',
  preferredDate: '2026-12-02',
};

describe('validateJobPost', () => {
  it('accepts a complete draft without photos', () => {
    expect(validateJobPost(VALID)).toEqual({});
  });

  it('flags every required field on an empty draft', () => {
    expect(Object.keys(validateJobPost(EMPTY_JOB_POST)).sort()).toEqual(
      ['categoryId', 'description', 'location', 'preferredDate'].sort(),
    );
  });

  it('ignores surrounding whitespace in the description', () => {
    const errors = validateJobPost({ ...VALID, description: '   short   ' });
    expect(errors.description).toBeDefined();
  });

  it('caps the number of photos', () => {
    const photos = Array.from({ length: JOB_PHOTOS_MAX + 1 }, (_, i) => ({
      uri: `file://${i}.jpg`,
    }));
    expect(validateJobPost({ ...VALID, photos }).photos).toBeDefined();
  });
});

describe('custom category', () => {
  const CATEGORIES = [{ id: 'plumber', label: 'Plumber', emoji: '🔧' }];

  it('requires a name when "Other" is chosen', () => {
    const other = { ...VALID, categoryId: OTHER_CATEGORY_ID };
    expect(validateJobPost(other).categoryId).toBeDefined();
    expect(
      validateJobPost({ ...other, customCategory: '  ' }).categoryId,
    ).toBeDefined();
    expect(validateJobPost({ ...other, customCategory: 'Tiler' })).toEqual({});
  });

  it('resolves the display label', () => {
    expect(jobCategoryLabel(VALID, CATEGORIES)).toBe('Plumber');
    expect(
      jobCategoryLabel(
        { categoryId: OTHER_CATEGORY_ID, customCategory: ' AC repair ' },
        CATEGORIES,
      ),
    ).toBe('AC repair');
    expect(jobCategoryLabel(EMPTY_JOB_POST, CATEGORIES)).toBeNull();
  });
});

describe('date keys', () => {
  it('round-trips a local date', () => {
    const date = new Date(2026, 0, 5);
    expect(toDateKey(date)).toBe('2026-01-05');
    expect(fromDateKey('2026-01-05').getTime()).toBe(date.getTime());
  });

  it('lists consecutive days starting today, across month ends', () => {
    const dates = upcomingDates(new Date(2026, 10, 29, 18, 30), 4).map(
      toDateKey,
    );
    expect(dates).toEqual([
      '2026-11-29',
      '2026-11-30',
      '2026-12-01',
      '2026-12-02',
    ]);
  });
});

describe('validateJobPostFields', () => {
  it('only reports errors for the requested fields', () => {
    expect(
      Object.keys(validateJobPostFields(EMPTY_JOB_POST, ['categoryId'])),
    ).toEqual(['categoryId']);
  });

  it('returns no errors when the requested fields are valid', () => {
    const draft = { ...EMPTY_JOB_POST, categoryId: 'plumber' };
    expect(validateJobPostFields(draft, ['categoryId'])).toEqual({});
  });
});

describe('JOB_POST_STEPS', () => {
  it('checks every validated field exactly once before review', () => {
    const fields = JOB_POST_STEPS.flatMap(step => step.fields).sort();
    expect(fields).toEqual(
      [
        'categoryId',
        'description',
        'location',
        'photos',
        'preferredDate',
      ].sort(),
    );
  });
});
