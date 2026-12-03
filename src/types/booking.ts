export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'ongoing'
  | 'completed'
  | 'cancelled';

export type PriceUnit = 'visit' | 'day' | 'hour';

export type Quotation = {
  workerId: string;
  amount: number;
  unit: PriceUnit;
  note: string;
  /** ISO timestamp. */
  sentAt: string;
};

export type Booking = {
  id: string;
  title: string;
  category: string;
  location: string;
  /** Local calendar date the job is scheduled for, `YYYY-MM-DD`. */
  date: string;
  status: BookingStatus;
  /** Quotations received while the job is pending. */
  quotes: Quotation[];
  /** The hired worker, set once a quotation is accepted. */
  workerId?: string;
  amount?: number;
  unit?: PriceUnit;
  /** Short progress note for ongoing jobs. */
  progress?: string;
  /** 1–5 stars the customer left after completion. */
  rating?: number;
  cancelReason?: string;
};
