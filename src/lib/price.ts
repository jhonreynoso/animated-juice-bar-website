const CURRENCY = 'RD$';

export function formatPrice(amount: number): string {
  return `${CURRENCY} ${amount}`;
}
