import type { Metrics, Transaction } from './types';
import { convertToUsd } from './data';

export function computeMetrics(txns: Transaction[]): Metrics {
  const now = Date.now();
  const last30 = now - 30 * 86_400_000;

  const recent = txns.filter((t) => t.createdAt >= last30);
  const activeAccounts = new Set(recent.map((t) => t.customer)).size;

  let mrrUsd = 0;
  let totalGrossUsd = 0;
  let totalNetUsd = 0;

  for (const t of recent) {
    const usd = convertToUsd(t.amount, t.currency);
    totalGrossUsd += usd;
    const taxUsd = usd * (t.taxRate / 100);
    totalNetUsd += usd - taxUsd;
    if (t.type === 'subscription') mrrUsd += usd;
  }

  // Simulate LTV based on ARPU and assumed lifespan
  const arpu = activeAccounts > 0 ? totalNetUsd / activeAccounts : 0;
  const avgLifespanMonths = 28;
  const ltv = arpu * avgLifespanMonths;

  // Simulated retention expansion — blend recent subscription growth
  const churnRate = 0.028;
  const nrr = Math.min(140, 100 + (1 - churnRate) * 12 + (activeAccounts > 0 ? 4 : 0));

  const grossMargin = totalGrossUsd > 0 ? (totalNetUsd / totalGrossUsd) * 100 : 0;

  return {
    ltv,
    nrr,
    grossMargin,
    mrr: mrrUsd,
    arr: mrrUsd * 12,
    activeAccounts,
    churnRate,
  };
}

export function computeRegionTransparency(
  txns: Transaction[],
  regionId: string
): number {
  const regionTxns = txns.filter((t) => t.region === regionId);
  if (regionTxns.length === 0) return 0;
  const avg =
    regionTxns.reduce((sum, t) => sum + t.transparencyScore, 0) /
    regionTxns.length;
  return Math.round(avg);
}

export function regionVolumeUsd(txns: Transaction[], regionId: string): number {
  return txns
    .filter((t) => t.region === regionId)
    .reduce((s, t) => s + convertToUsd(t.amount, t.currency), 0);
}
