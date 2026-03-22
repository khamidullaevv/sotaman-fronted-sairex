export function formatPrice(price: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0,
  }).format(price);
}

export function formatArea(area: number): string {
  return `${area.toLocaleString('ru-RU')} м²`;
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat('ru-RU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + '...';
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function getPricePerSqm(price: number, area: number): number {
  return Math.round(price / area);
}

export function calculateROI(
  investmentAmount: number,
  annualReturn: number
): number {
  return (annualReturn / investmentAmount) * 100;
}

export function estimateRentalYield(
  monthlyRent: number,
  propertyPrice: number
): number {
  return (monthlyRent * 12 / propertyPrice) * 100;
}
