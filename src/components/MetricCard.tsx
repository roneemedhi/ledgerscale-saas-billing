import type { LucideIcon } from 'lucide-react';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';

interface MetricCardProps {
  title: string;
  icon: LucideIcon;
  value: number;
  format: (n: number) => string;
  delta: number;
  deltaSuffix?: string;
  accent: string;
  glowClass: string;
  sparkData: number[];
  delay: number;
  floatClass: string;
}

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const w = 100;
  const h = 32;
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const pts = data
    .map((v, i) => `${i * step},${h - ((v - min) / range) * (h - 4) - 2}`)
    .join(' ');
  const areaPts = `0,${h} ${pts} ${w},${h}`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-9 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`spark-${color}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={areaPts} fill={`url(#spark-${color})`} />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MetricCard({
  title,
  icon: Icon,
  value,
  format,
  delta,
  deltaSuffix = '%',
  accent,
  glowClass,
  sparkData,
  delay,
  floatClass,
}: MetricCardProps) {
  const up = delta >= 0;
  return (
    <div
      className="neon-border glass-strong group relative overflow-hidden rounded-2xl p-4 animate-fade-in-up"
      style={
        {
          '--neon-color': `${accent}80`,
          animationDelay: `${delay}ms`,
        } as React.CSSProperties
      }
    >
      {/* glow blob */}
      <div
        className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-30 ${glowClass} animate-pulse-glow`}
        style={{ background: accent }}
      />
      <div className={`relative ${floatClass}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-lg"
              style={{ background: `${accent}18`, color: accent }}
            >
              <Icon className="h-4 w-4" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-300">
              {title}
            </span>
          </div>
          <div
            className={`flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
              up
                ? 'bg-neon-emerald/10 text-neon-emerald'
                : 'bg-neon-rose/10 text-neon-rose'
            }`}
          >
            {up ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {Math.abs(delta).toFixed(1)}
            {deltaSuffix}
          </div>
        </div>

        <div className="mt-3 flex items-end gap-1">
          <AnimatedNumber
            value={value}
            format={format}
            className="font-mono text-2xl font-bold leading-none text-white"
          />
          <Sparkles
            className="mb-0.5 h-3.5 w-3.5"
            style={{ color: accent }}
          />
        </div>

        <div className="mt-2">
          <Sparkline data={sparkData} color={accent} />
        </div>
      </div>
    </div>
  );
}
