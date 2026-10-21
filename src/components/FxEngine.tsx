import { useState } from 'react';
import { Eye, Globe2, ShieldCheck, TrendingUp } from 'lucide-react';
import type { RegionId } from '@/lib/types';
import { REGIONS, REGION_LIST, CURRENCIES } from '@/lib/data';
import { AnimatedNumber } from './AnimatedNumber';

interface RegionRuntime {
  id: RegionId;
  taxRate: number;
  transparencyScore: number;
}

interface FxEngineProps {
  regions: Record<RegionId, RegionRuntime>;
  onRegionChange: (id: RegionId, taxRate: number) => void;
  regionVolume: (id: RegionId) => number;
}

export function FxEngine({ regions, onRegionChange, regionVolume }: FxEngineProps) {
  const [active, setActive] = useState<RegionId>('IN');
  const activeRegion = REGIONS[active];
  const activeRt = regions[active];

  return (
    <div className="glass-strong relative h-full w-full overflow-hidden rounded-3xl ring-1 ring-ink-400/30">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-4 top-1/3 h-32 w-32 rounded-full bg-neon-amber/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-32 w-32 rounded-full bg-neon-violet/5 blur-3xl" />
      </div>

      <div className="relative flex h-full flex-col">
        {/* Title */}
        <div className="flex items-center justify-between border-b border-ink-400/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-amber/15 text-neon-amber">
              <Globe2 className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">FX Transparency Comparison Engine</h2>
              <p className="text-[10px] text-ink-300">
                Adjust tax rates and compare regulatory clarity
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-ink-700/60 px-2.5 py-1 ring-1 ring-ink-400/30">
            <ShieldCheck className="h-3.5 w-3.5 text-neon-emerald" />
            <span className="text-[10px] font-semibold text-ink-300">Automated</span>
          </div>
        </div>

        {/* Region tabs */}
        <div className="flex gap-1.5 px-4 pt-4">
          {REGION_LIST.map((r) => (
            <button
              key={r.id}
              onClick={() => setActive(r.id)}
              className={`flex-1 rounded-lg px-2 py-2 text-xs font-bold transition ${
                active === r.id
                  ? 'text-ink-950'
                  : 'bg-ink-700/50 text-ink-300 ring-1 ring-ink-400/30 hover:text-white'
              }`}
              style={
                active === r.id
                  ? { background: r.color, boxShadow: `0 0 16px -4px ${r.color}` }
                  : undefined
              }
            >
              <span className="mr-1">{r.flag}</span>
              {r.name.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Active region slider */}
        <div className="px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">{activeRegion.flag}</span>
              <div>
                <p className="text-sm font-bold text-white">{activeRegion.name}</p>
                <p className="text-[10px] text-ink-300">
                  {activeRegion.taxLabel} · {CURRENCIES[activeRegion.currency].symbol}{' '}
                  {activeRegion.currency}
                </p>
              </div>
            </div>
            <div className="text-right">
              <AnimatedNumber
                value={activeRt.taxRate}
                format={(n) => `${n.toFixed(1)}%`}
                className="font-mono text-xl font-bold"
                key={`${active}-rate-${activeRt.taxRate}`}
              />
              <p className="text-[9px] uppercase tracking-wider text-ink-300">
                Current {activeRegion.taxLabel}
              </p>
            </div>
          </div>

          <input
            type="range"
            min={activeRegion.taxRateMin}
            max={activeRegion.taxRateMax}
            step={0.5}
            value={activeRt.taxRate}
            onChange={(e) => onRegionChange(active, parseFloat(e.target.value))}
            className="fx-slider w-full"
            style={
              {
                '--slider-fill': activeRegion.color,
                '--slider-pct': `${
                  ((activeRt.taxRate - activeRegion.taxRateMin) /
                    (activeRegion.taxRateMax - activeRegion.taxRateMin)) *
                  100
                }%`,
              } as React.CSSProperties
            }
          />
          <div className="mt-1 flex justify-between text-[10px] font-mono text-ink-300">
            <span>{activeRegion.taxRateMin}%</span>
            <span>{activeRegion.taxRateMax}%</span>
          </div>

          {/* Transparency meter */}
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-300">
                <Eye className="h-3.5 w-3.5" style={{ color: activeRegion.color }} />
                Transparency Score
              </span>
              <AnimatedNumber
                value={activeRt.transparencyScore}
                format={(n) => `${n.toFixed(0)}/100`}
                key={`${active}-trans-${activeRt.transparencyScore}`}
                className="font-mono text-sm font-bold text-white"
              />
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-ink-700/60">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${activeRt.transparencyScore}%`,
                  background: `linear-gradient(90deg, ${activeRegion.color}88, ${activeRegion.color})`,
                  boxShadow: `0 0 12px ${activeRegion.color}`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Comparison table */}
        <div className="flex-1 overflow-y-auto border-t border-ink-400/20 px-4 py-3">
          <div className="mb-2 flex items-center gap-1.5 px-1 text-[10px] font-semibold uppercase tracking-wider text-ink-300">
            <TrendingUp className="h-3 w-3" />
            Regional Comparison
          </div>
          <div className="space-y-1.5">
            {REGION_LIST.map((r) => {
              const rt = regions[r.id];
              const vol = regionVolume(r.id);
              return (
                <button
                  key={r.id}
                  onClick={() => setActive(r.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                    active === r.id
                      ? 'bg-ink-700/60 ring-1'
                      : 'hover:bg-ink-700/30'
                  }`}
                  style={active === r.id ? { boxShadow: `0 0 0 1px ${r.color}40` } : undefined}
                >
                  <span className="text-base">{r.flag}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white">{r.name}</span>
                      <span className="font-mono text-xs" style={{ color: r.color }}>
                        {r.taxLabel} {rt.taxRate.toFixed(1)}%
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink-700/60">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${rt.transparencyScore}%`,
                            background: r.color,
                          }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-ink-300">
                        {rt.transparencyScore.toFixed(0)}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[10px] text-ink-300">{r.currency}</p>
                    <p className="font-mono text-[10px] text-white">
                      ${(vol / 1000).toFixed(1)}k
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
