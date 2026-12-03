export type JobPhoto = {
  uri: string;
  fileName?: string;
  type?: string;
};

export type JobPostDraft = {
  categoryId: string | null;
  /** Free-text category, used when `categoryId` is `OTHER_CATEGORY_ID`. */
  customCategory: string;
  description: string;
  photos: JobPhoto[];
  location: string;
  /** Local calendar date, `YYYY-MM-DD`. */
  preferredDate: string | null;
};

export type JobPostErrors = Partial<Record<keyof JobPostDraft, string>>;
