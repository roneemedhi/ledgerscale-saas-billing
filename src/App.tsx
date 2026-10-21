import { useMemo, useState } from 'react';
import { DollarSign, Percent, Sparkles, TrendingUp } from 'lucide-react';
import { Header } from '@/components/Header';
import { MetricCard } from '@/components/MetricCard';
import { BillingWorkspace } from '@/components/BillingWorkspace';
import { FxEngine } from '@/components/FxEngine';
import {
  computeTransparency,
  convertToUsd,
  formatUsd,
  generateTransactions,
  REGIONS,
  REGION_LIST,
} from '@/lib/data';
import { computeMetrics, regionVolumeUsd } from '@/lib/metrics';
import type { RegionId, Transaction } from '@/lib/types';

interface RegionRuntime {
  id: RegionId;
  taxRate: number;
  transparencyScore: number;
}

function makeSpark(seed: number): number[] {
  const base = 50 + seed * 7;
  const out: number[] = [];
  for (let i = 0; i < 12; i++) {
    out.push(base + Math.sin(i * 0.7 + seed) * 12 + (i / 12) * 10 + Math.random() * 4);
  }
  return out;
}

export default function App() {
  const [txns, setTxns] = useState<Transaction[]>(() => generateTransactions(8));

  const [regionRt, setRegionRt] = useState<Record<RegionId, RegionRuntime>>(
    () =>
      Object.fromEntries(
        REGION_LIST.map((r) => [
          r.id,
          {
            id: r.id,
            taxRate: r.taxRateDefault,
            transparencyScore: computeTransparency(r.transparencyBase, r.taxRateDefault),
          },
        ])
      ) as Record<RegionId, RegionRuntime>
  );

  const metrics = useMemo(() => computeMetrics(txns), [txns]);

  const totalGrossUsd = useMemo(
    () =>
      txns.reduce(
        (s, t) => s + convertToUsd(t.amount, t.currency),
        0
      ),
    [txns]
  );
  const totalNetUsd = useMemo(
    () =>
      txns.reduce((s, t) => {
        const usd = convertToUsd(t.amount, t.currency);
        return s + (usd - usd * (t.taxRate / 100));
      }, 0),
    [txns]
  );

  const handleAdd = (t: Transaction) => {
    setTxns((prev) => [t, ...prev].slice(0, 30));
    // After a beat, mark as completed
    setTimeout(() => {
      setTxns((prev) =>
        prev.map((p) =>
          p.id === t.id ? { ...p, status: 'completed' } : p
        )
      );
    }, 2200);
  };

  const handleRegionChange = (id: RegionId, taxRate: number) => {
    const cfg = REGIONS[id];
    setRegionRt((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        taxRate,
        transparencyScore: computeTransparency(cfg.transparencyBase, taxRate),
      },
    }));
  };

  const regionVolume = (id: RegionId) => regionVolumeUsd(txns, id);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient floating orbs */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-neon-cyan/8 blur-[100px] animate-drift" />
        <div className="absolute right-[12%] top-[55%] h-80 w-80 rounded-full bg-neon-blue/8 blur-[120px] animate-float-slowest" />
        <div className="absolute bottom-[5%] left-[40%] h-64 w-64 rounded-full bg-neon-violet/6 blur-[90px] animate-float-slow" />
      </div>

      <div className="relative z-10">
        <Header metrics={metrics} formatUsd={formatUsd} />

        {/* Radial Workspace Hub */}
        <section className="px-4 pb-6 pt-2 lg:px-10">
          <div className="mx-auto max-w-[1400px]">
            {/* Mobile: stacked metrics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:hidden">
              <MetricCard
                title="LTV"
                icon={DollarSign}
                value={metrics.ltv}
                format={(n) => formatUsd(n, true)}
                delta={3.2}
                accent="#22d3ee"
                glowClass="shadow-neon-cyan"
                sparkData={makeSpark(1)}
                delay={100}
                floatClass=""
              />
              <MetricCard
                title="NRR"
                icon={TrendingUp}
                value={metrics.nrr}
                format={(n) => `${n.toFixed(1)}%`}
                delta={1.8}
                accent="#34d399"
                glowClass="shadow-neon-emerald"
                sparkData={makeSpark(2)}
                delay={200}
                floatClass=""
              />
              <MetricCard
                title="Gross Margin"
                icon={Percent}
                value={metrics.grossMargin}
                format={(n) => `${n.toFixed(1)}%`}
                delta={0.6}
                deltaSuffix="pp"
                accent="#fbbf24"
                glowClass="shadow-neon-amber"
                sparkData={makeSpark(3)}
                delay={300}
                floatClass=""
              />
            </div>

            {/* Desktop radial layout */}
            <div className="relative hidden lg:block" style={{ minHeight: '760px' }}>
              {/* Orbit guides */}
              <div className="orbit-ring absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 animate-spin-slowest" />
              <div className="orbit-ring absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2" />

              {/* Connecting nodes on orbit */}
              <div className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2">
                {[0, 120, 240].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  const x = 340 * Math.cos(rad);
                  const y = 340 * Math.sin(rad);
                  return (
                    <span
                      key={deg}
                      className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                        background: '#324470',
                        boxShadow: '0 0 8px rgba(34, 211, 238, 0.4)',
                      }}
                    />
                  );
                })}
              </div>

              {/* Central billing workspace */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ width: '440px', height: '720px' }}
              >
                <BillingWorkspace
                  txns={txns}
                  onAdd={handleAdd}
                  totalNetUsd={totalNetUsd}
                  totalGrossUsd={totalGrossUsd}
                  formatUsd={formatUsd}
                />
              </div>

              {/* LTV — top left */}
              <div
                className="absolute animate-float-slow"
                style={{
                  left: 'calc(50% - 540px)',
                  top: 'calc(50% - 320px)',
                  width: '240px',
                }}
              >
                <MetricCard
                  title="LTV"
                  icon={DollarSign}
                  value={metrics.ltv}
                  format={(n) => formatUsd(n, true)}
                  delta={3.2}
                  accent="#22d3ee"
                  glowClass="shadow-neon-cyan"
                  sparkData={makeSpark(1)}
                  delay={100}
                  floatClass=""
                />
              </div>

              {/* NRR — top right */}
              <div
                className="absolute animate-float-slower"
                style={{
                  right: 'calc(50% - 540px)',
                  top: 'calc(50% - 320px)',
                  width: '240px',
                }}
              >
                <MetricCard
                  title="NRR"
                  icon={TrendingUp}
                  value={metrics.nrr}
                  format={(n) => `${n.toFixed(1)}%`}
                  delta={1.8}
                  accent="#34d399"
                  glowClass="shadow-neon-emerald"
                  sparkData={makeSpark(2)}
                  delay={200}
                  floatClass=""
                />
              </div>

              {/* Gross Margin — bottom center */}
              <div
                className="absolute animate-float-slowest"
                style={{
                  left: 'calc(50% - 120px)',
                  bottom: 'calc(50% - 380px)',
                  width: '240px',
                }}
              >
                <MetricCard
                  title="Gross Margin"
                  icon={Percent}
                  value={metrics.grossMargin}
                  format={(n) => `${n.toFixed(1)}%`}
                  delta={0.6}
                  deltaSuffix="pp"
                  accent="#fbbf24"
                  glowClass="shadow-neon-amber"
                  sparkData={makeSpark(3)}
                  delay={300}
                  floatClass=""
                />
              </div>
            </div>

            {/* Mobile billing workspace */}
            <div className="mt-4 lg:hidden" style={{ minHeight: '560px' }}>
              <BillingWorkspace
                txns={txns}
                onAdd={handleAdd}
                totalNetUsd={totalNetUsd}
                totalGrossUsd={totalGrossUsd}
                formatUsd={formatUsd}
              />
            </div>

            {/* FX Engine — full width below hub */}
            <div className="mt-6 lg:mt-10">
              <div className="mb-3 flex items-center gap-2 px-1">
                <Sparkles className="h-4 w-4 text-neon-violet" />
                <h3 className="text-sm font-bold text-white">
                  Compliance Intelligence
                </h3>
                <div className="ml-2 h-px flex-1 bg-gradient-to-r from-neon-violet/30 to-transparent" />
              </div>
              <div style={{ minHeight: '520px' }}>
                <FxEngine
                  regions={regionRt}
                  onRegionChange={handleRegionChange}
                  regionVolume={regionVolume}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-ink-400/20 px-6 py-5 lg:px-10">
          <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 text-[11px] text-ink-300 sm:flex-row">
            <p>
              LedgerScale — Interactive B2B Financial Analytics Prototype
            </p>
            <p className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-emerald animate-pulse" />
              All data simulated locally · No external calls
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
