export const FREE_SHIPPING_THRESHOLD = 1500;

export function formatPrice(amount: number): string {
  const formatted = amount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${formatted} ₴`;
}
