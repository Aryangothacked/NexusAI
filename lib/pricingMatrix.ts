export type Currency = 'INR' | 'USD' | 'EUR';
export type Cycle = 'monthly' | 'annual';
export type Tier = 'starter' | 'pro' | 'enterprise';

const BASE_RATES: Record<Tier, number> = {
  starter:    29,
  pro:        79,
  enterprise: 199,
};

const TARIFF: Record<Currency, number> = {
  USD: 1.00,
  INR: 83.5,
  EUR: 0.92,
};

export const CURRENCY_META: Record<Currency, { symbol: string; locale: string }> = {
  USD: { symbol: '$',  locale: 'en-US' },
  INR: { symbol: '₹', locale: 'en-IN' },
  EUR: { symbol: '€', locale: 'de-DE' },
};

const ANNUAL_DISCOUNT = 0.80;

export function computePrice(tier: Tier, currency: Currency, cycle: Cycle): string {
  const base = BASE_RATES[tier];
  const tariff = TARIFF[currency];
  const multiplier = cycle === 'annual' ? ANNUAL_DISCOUNT : 1;
  const raw = base * tariff * multiplier;
  const rounded = Math.round(raw);
  const { symbol, locale } = CURRENCY_META[currency];
  return `${symbol}${rounded.toLocaleString(locale)}`;
}
