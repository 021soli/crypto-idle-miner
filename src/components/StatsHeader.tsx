"use client";

import { formatOre } from "@/lib/format";

export function StatsHeader({
  ore,
  ratePerSecond,
  multiplier,
  prestigeCount,
}: {
  ore: number;
  ratePerSecond: number;
  multiplier: number;
  prestigeCount: number;
}) {
  return (
    <header className="border-b border-border pb-6">
      <p className="text-xs tracking-[0.3em] text-text-muted">CRYPTO IDLE MINER</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="glow text-4xl font-semibold text-accent sm:text-5xl">
            {formatOre(ore)} <span className="text-2xl sm:text-3xl">ORE</span>
          </p>
          <p className="mt-1 text-xs text-text-muted">
            {formatOre(ratePerSecond)} ORE/sec · {multiplier.toFixed(2)}x multiplier
          </p>
        </div>
        {prestigeCount > 0 && (
          <div className="rounded border border-border bg-surface px-3 py-2 text-xs text-warn">
            HALVING #{prestigeCount}
          </div>
        )}
      </div>
    </header>
  );
}
