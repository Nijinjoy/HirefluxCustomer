export type AddressLabel = 'Home' | 'Work' | 'Other';

export type Address = {
  id: string;
  label: AddressLabel;
  line: string;
  landmark?: string;
  isDefault: boolean;
};

export type GivenReview = {
  id: string;
  workerId: string;
  job: string;
  rating: number;
  text: string;
  /** `YYYY-MM-DD`. */
  date: string;
};

export type NotificationSettings = {
  quotes: boolean;
  bookingUpdates: boolean;
  messages: boolean;
  offers: boolean;
};
