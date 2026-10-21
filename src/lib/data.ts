import type { Currency, RegionConfig, Transaction } from './types';

export const CURRENCIES: Record<string, Currency> = {
  USD: { code: 'USD', symbol: '$', flag: '🇺🇸', label: 'US Dollar' },
  EUR: { code: 'EUR', symbol: '€', flag: '🇪🇺', label: 'Euro' },
  GBP: { code: 'GBP', symbol: '£', flag: '🇬🇧', label: 'British Pound' },
  INR: { code: 'INR', symbol: '₹', flag: '🇮🇳', label: 'Indian Rupee' },
};

// Static FX rates relative to USD (1 unit = X USD)
export const FX_TO_USD: Record<string, number> = {
  USD: 1,
  EUR: 1.08,
  GBP: 1.27,
  INR: 0.012,
};

export const REGIONS: Record<string, RegionConfig> = {
  IN: {
    id: 'IN',
    name: 'India',
    currency: 'INR',
    taxLabel: 'GST',
    taxRateDefault: 18,
    taxRateMin: 5,
    taxRateMax: 28,
    color: '#fbbf24',
    flag: '🇮🇳',
    transparencyBase: 72,
  },
  UK: {
    id: 'UK',
    name: 'United Kingdom',
    currency: 'GBP',
    taxLabel: 'VAT',
    taxRateDefault: 20,
    taxRateMin: 0,
    taxRateMax: 25,
    color: '#22d3ee',
    flag: '🇬🇧',
    transparencyBase: 88,
  },
  EU: {
    id: 'EU',
    name: 'Europe',
    currency: 'EUR',
    taxLabel: 'VAT',
    taxRateDefault: 21,
    taxRateMin: 17,
    taxRateMax: 27,
    color: '#818cf8',
    flag: '🇪🇺',
    transparencyBase: 81,
  },
};

export const REGION_LIST = Object.values(REGIONS);

const CUSTOMERS = [
  'Northwind Labs',
  'Aurora Systems',
  'Pinnacle Health',
  'Vertex Cloud',
  'Quantum Forge',
  'Lumen AI',
  'Cobalt Dynamics',
  'Helix Robotics',
  'Sterling Group',
  'Meridian Pay',
  'Orbit Analytics',
  'Cascade Data',
];

const TXN_TYPES = ['subscription', 'one-time', 'usage'] as const;

let seed = 0;
export function generateTransactions(count = 8): Transaction[] {
  const out: Transaction[] = [];
  const now = Date.now();
  for (let i = 0; i < count; i++) {
    const region = REGION_LIST[(seed + i) % REGION_LIST.length];
    const cfg = REGIONS[region.id];
    const amount = Math.round((500 + Math.random() * 9500) * 100) / 100;
    const taxRate = cfg.taxRateDefault;
    out.push({
      id: `txn-${seed}-${i}`,
      customer: CUSTOMERS[(seed + i * 3) % CUSTOMERS.length],
      region: cfg.id,
      currency: cfg.currency,
      amount,
      taxRate,
      type: TXN_TYPES[(seed + i) % TXN_TYPES.length],
      status: i % 5 === 0 ? 'pending' : i % 3 === 0 ? 'processing' : 'completed',
      createdAt: now - i * 3600_000 * (1 + (i % 6)),
      transparencyScore: computeTransparency(cfg.transparencyBase, taxRate),
    });
  }
  seed += count;
  return out;
}

export function computeTransparency(base: number, taxRate: number): number {
  const distanceFromDefault = Math.abs(taxRate - 20);
  const penalty = Math.min(distanceFromDefault * 0.8, 20);
  return Math.max(35, Math.min(100, Math.round(base - penalty)));
}

export function convertToUsd(amount: number, currency: string): number {
  return amount * (FX_TO_USD[currency] ?? 1);
}

export function formatCurrency(
  value: number,
  currency: string = 'USD',
  compact = false
): string {
  const sym = CURRENCIES[currency]?.symbol ?? '$';
  const opts: Intl.NumberFormatOptions = compact
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  return `${sym}${new Intl.NumberFormat('en-US', opts).format(value)}`;
}

export function formatUsd(value: number, compact = false): string {
  const opts: Intl.NumberFormatOptions = compact
    ? { notation: 'compact', maximumFractionDigits: 1 }
    : { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  return `$${new Intl.NumberFormat('en-US', opts).format(value)}`;
}

export function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const h = Math.floor(diff / 3600_000);
  if (h < 1) return `${Math.max(1, Math.floor(diff / 60_000))}m ago`;
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
