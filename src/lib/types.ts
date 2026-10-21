export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR';

export type RegionId = 'IN' | 'UK' | 'EU';

export type TxnType = 'subscription' | 'one-time' | 'usage';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  flag: string;
  label: string;
}

export interface Region {
  id: RegionId;
  name: string;
  currency: CurrencyCode;
  taxLabel: string;
  taxRateDefault: number;
  taxRate: number;
  color: string;
  flag: string;
  transparencyScore: number;
  fxRateToUsd: number;
}

export interface Transaction {
  id: string;
  customer: string;
  region: RegionId;
  currency: CurrencyCode;
  amount: number;
  taxRate: number;
  type: TxnType;
  status: 'completed' | 'processing' | 'pending';
  createdAt: number;
  transparencyScore: number;
}

export interface Metrics {
  ltv: number;
  nrr: number;
  grossMargin: number;
  mrr: number;
  arr: number;
  activeAccounts: number;
  churnRate: number;
}

export interface RegionConfig {
  id: RegionId;
  name: string;
  currency: CurrencyCode;
  taxLabel: string;
  taxRateDefault: number;
  taxRateMin: number;
  taxRateMax: number;
  color: string;
  flag: string;
  transparencyBase: number;
}
