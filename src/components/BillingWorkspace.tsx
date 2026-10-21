import { useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Loader2,
  Plus,
  Receipt,
  TrendingUp,
} from 'lucide-react';
import type { RegionId, Transaction, TxnType } from '@/lib/types';
import { CURRENCIES, REGIONS, REGION_LIST, formatCurrency, formatUsd, timeAgo } from '@/lib/data';
import { AnimatedNumber } from './AnimatedNumber';

interface BillingWorkspaceProps {
  txns: Transaction[];
  onAdd: (t: Transaction) => void;
  totalNetUsd: number;
  totalGrossUsd: number;
  formatUsd: (n: number, compact?: boolean) => string;
}

const TXN_TYPES: TxnType[] = ['subscription', 'one-time', 'usage'];

const TYPE_ICON = {
  subscription: TrendingUp,
  'one-time': Receipt,
  usage: Building2,
};

export function BillingWorkspace({
  txns,
  onAdd,
  totalNetUsd,
  totalGrossUsd,
  formatUsd,
}: BillingWorkspaceProps) {
  const [regionId, setRegionId] = useState<RegionId>('UK');
  const [customer, setCustomer] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TxnType>('subscription');
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const region = REGIONS[regionId];
  const currency = CURRENCIES[region.currency];
  const taxRate = region.taxRateDefault;
  const numericAmount = parseFloat(amount) || 0;
  const taxAmount = numericAmount * (taxRate / 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customer.trim() || numericAmount <= 0) return;
    const txn: Transaction = {
      id: `txn-${Date.now()}`,
      customer: customer.trim(),
      region: regionId,
      currency: region.currency,
      amount: numericAmount,
      taxRate,
      type,
      status: 'processing',
      createdAt: Date.now(),
      transparencyScore: region.transparencyBase,
    };
    onAdd(txn);
    setJustAdded(txn.id);
    setCustomer('');
    setAmount('');
    setTimeout(() => setJustAdded(null), 2000);
  };

  return (
    <div className="glass-strong relative h-full w-full overflow-hidden rounded-3xl ring-1 ring-ink-400/30">
      {/* ambient inner glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-cyan/5 blur-3xl" />
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-neon-blue/5 blur-3xl" />
      </div>

      <div className="relative flex h-full flex-col">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-ink-400/20 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-cyan/15 text-neon-cyan">
              <Receipt className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Multi-Currency Billing Workspace</h2>
              <p className="text-[10px] text-ink-300">
                Record transactions across global regions
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-ink-700/60 px-3 py-1 ring-1 ring-neon-emerald/30">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-emerald animate-pulse" />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neon-emerald">
              Live
            </span>
          </div>
        </div>

        {/* Totals strip */}
        <div className="grid grid-cols-3 gap-px bg-ink-400/20">
          <div className="bg-ink-900/80 px-4 py-2.5">
            <p className="text-[9px] uppercase tracking-wider text-ink-300">Gross Volume</p>
            <AnimatedNumber
              value={totalGrossUsd}
              format={(n) => formatUsd(n, true)}
              className="font-mono text-sm font-bold text-white"
            />
          </div>
          <div className="bg-ink-900/80 px-4 py-2.5">
            <p className="text-[9px] uppercase tracking-wider text-ink-300">Net (post-tax)</p>
            <AnimatedNumber
              value={totalNetUsd}
              format={(n) => formatUsd(n, true)}
              className="font-mono text-sm font-bold text-neon-cyan"
            />
          </div>
          <div className="bg-ink-900/80 px-4 py-2.5">
            <p className="text-[9px] uppercase tracking-wider text-ink-300">Transactions</p>
            <AnimatedNumber
              value={txns.length}
              format={(n) => n.toFixed(0)}
              className="font-mono text-sm font-bold text-white"
            />
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-3 border-b border-ink-400/20 px-5 py-4"
        >
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-300">
                Customer
              </label>
              <input
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="e.g. Aurora Systems"
                className="w-full rounded-lg bg-ink-700/60 px-3 py-2 text-sm text-white placeholder:text-ink-300/70 outline-none ring-1 ring-ink-400/40 transition focus:ring-neon-cyan/50"
              />
            </div>
            <div>
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-300">
                Amount ({currency.symbol})
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="w-full rounded-lg bg-ink-700/60 px-3 py-2 font-mono text-sm text-white placeholder:text-ink-300/70 outline-none ring-1 ring-ink-400/40 transition focus:ring-neon-cyan/50"
              />
            </div>
          </div>

          <div className="flex gap-2.5">
            {/* Region pills */}
            <div className="flex-1">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-300">
                Region
              </label>
              <div className="flex gap-1.5">
                {REGION_LIST.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRegionId(r.id)}
                    className={`flex-1 rounded-lg px-2 py-2 text-xs font-semibold transition ${
                      regionId === r.id
                        ? 'text-ink-950'
                        : 'bg-ink-700/50 text-ink-300 ring-1 ring-ink-400/30 hover:text-white'
                    }`}
                    style={
                      regionId === r.id
                        ? { background: r.color, boxShadow: `0 0 16px -4px ${r.color}` }
                        : undefined
                    }
                  >
                    <span className="mr-1">{r.flag}</span>
                    {r.id}
                  </button>
                ))}
              </div>
            </div>
            {/* Type selector */}
            <div className="w-28">
              <label className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-ink-300">
                Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as TxnType)}
                className="w-full rounded-lg bg-ink-700/60 px-2 py-2 text-xs text-white outline-none ring-1 ring-ink-400/40 transition focus:ring-neon-cyan/50"
              >
                {TXN_TYPES.map((t) => (
                  <option key={t} value={t} className="bg-ink-800">
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tax preview */}
          <div className="flex items-center justify-between rounded-lg bg-ink-700/40 px-3 py-2 ring-1 ring-ink-400/20">
            <div className="flex items-center gap-1.5 text-[11px] text-ink-300">
              <span>
                {region.taxLabel} @ {taxRate}%
              </span>
              <span className="text-ink-400">·</span>
              <span className="font-mono text-white">
                {formatCurrency(taxAmount, region.currency)}
              </span>
            </div>
            <div className="font-mono text-[11px] text-neon-emerald">
              Net: {formatCurrency(numericAmount - taxAmount, region.currency)}
            </div>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-blue py-2.5 text-sm font-bold text-ink-950 shadow-neon-cyan transition hover:scale-[1.01] hover:shadow-neon-blue active:scale-[0.99]"
          >
            <Plus className="h-4 w-4" />
            Record Transaction
          </button>
        </form>

        {/* Transaction list */}
        <div className="flex-1 overflow-y-auto px-2 py-2">
          <div className="space-y-1.5">
            {txns.length === 0 && (
              <p className="py-6 text-center text-xs text-ink-300">
                No transactions yet — record one above.
              </p>
            )}
            {txns.map((t) => {
              const cfg = REGIONS[t.region];
              const Icon = TYPE_ICON[t.type];
              const isNew = justAdded === t.id;
              return (
                <div
                  key={t.id}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition ${
                    isNew
                      ? 'animate-fade-in-up bg-neon-cyan/10 ring-1 ring-neon-cyan/40'
                      : 'hover:bg-ink-700/40'
                  }`}
                >
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: `${cfg.color}15`, color: cfg.color }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate text-xs font-semibold text-white">
                        {t.customer}
                      </span>
                      <span className="text-[10px]">{cfg.flag}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-ink-300">
                      <span className="capitalize">{t.type}</span>
                      <span className="text-ink-400">·</span>
                      <span>{timeAgo(t.createdAt)}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono text-xs font-bold text-white">
                      {formatCurrency(t.amount, t.currency)}
                    </div>
                    <div className="flex items-center justify-end gap-1 text-[10px]">
                      {t.status === 'completed' && (
                        <CheckCircle2 className="h-3 w-3 text-neon-emerald" />
                      )}
                      {t.status === 'processing' && (
                        <Loader2 className="h-3 w-3 animate-spin text-neon-cyan" />
                      )}
                      {t.status === 'pending' && (
                        <Clock className="h-3 w-3 text-neon-amber" />
                      )}
                      <span
                        className={
                          t.status === 'completed'
                            ? 'text-neon-emerald'
                            : t.status === 'processing'
                              ? 'text-neon-cyan'
                              : 'text-neon-amber'
                        }
                      >
                        {t.status}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
