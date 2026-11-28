const UNIT_LABEL = {
  visit: '/visit',
  day: '/day',
  hour: '/hr',
  session: '/session',
} as const;

export function formatPrice(
  amount: number,
  unit?: keyof typeof UNIT_LABEL,
): string {
  const rupees = `₹${amount.toLocaleString('en-IN')}`;
  return unit ? `${rupees}${UNIT_LABEL[unit]}` : rupees;
}
