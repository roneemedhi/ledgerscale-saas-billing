import { Activity, Bell, Search, Settings } from 'lucide-react';

interface HeaderProps {
  metrics: { mrr: number; arr: number };
  formatUsd: (n: number, compact?: boolean) => string;
}

export function Header({ metrics, formatUsd }: HeaderProps) {
  return (
    <header className="relative z-20 flex items-center justify-between px-6 py-4 lg:px-10">
      <div className="flex items-center gap-3">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/10 ring-1 ring-neon-cyan/30">
          <Activity className="h-5 w-5 text-neon-cyan" />
          <span className="absolute inset-0 rounded-xl animate-pulse-glow" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-white">
            Ledger<span className="text-neon-cyan">Scale</span>
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-300">
            Financial Analytics Platform
          </p>
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full bg-ink-700/60 px-4 py-2 ring-1 ring-ink-400/40 md:flex">
        <Search className="h-4 w-4 text-ink-300" />
        <input
          type="text"
          placeholder="Search transactions, customers..."
          className="w-64 bg-transparent text-sm text-slate-200 placeholder:text-ink-300 outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden lg:flex flex-col items-end leading-tight">
          <span className="font-mono text-sm font-semibold text-white">
            {formatUsd(metrics.mrr, true)}
            <span className="ml-1 text-[10px] font-medium uppercase tracking-wider text-ink-300">
              MRR
            </span>
          </span>
          <span className="font-mono text-xs text-neon-emerald">
            {formatUsd(metrics.arr, true)} ARR
          </span>
        </div>
        <div className="h-8 w-px bg-ink-400/30" />
        <button className="relative rounded-lg p-2 text-ink-300 transition hover:bg-ink-700/60 hover:text-white">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-neon-rose" />
        </button>
        <button className="rounded-lg p-2 text-ink-300 transition hover:bg-ink-700/60 hover:text-white">
          <Settings className="h-4 w-4" />
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-blue text-xs font-bold text-ink-950">
          LS
        </div>
      </div>
    </header>
  );
}
