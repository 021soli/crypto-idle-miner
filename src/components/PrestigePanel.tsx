"use client";

import { PRESTIGE_BONUS_PER_LEVEL, PRESTIGE_THRESHOLD } from "@/lib/gameConfig";
import { formatOre } from "@/lib/format";

export function PrestigePanel({
  lifetimeOre,
  canPrestige,
  onPrestige,
}: {
  lifetimeOre: number;
  canPrestige: boolean;
  onPrestige: () => void;
}) {
  const progress = Math.min(100, (lifetimeOre / PRESTIGE_THRESHOLD) * 100);

  return (
    <section className="rounded border border-border bg-surface p-4">
      <h2 className="text-xs tracking-widest text-warn">HALVING EVENT</h2>
      <p className="mt-2 text-[11px] text-text-muted">
        Reset your ORE and rigs for a permanent +{(PRESTIGE_BONUS_PER_LEVEL * 100).toFixed(0)}%
        mining multiplier. Badges and halving count carry over.
      </p>

      <div className="mt-3 h-2 overflow-hidden rounded-sm border border-border">
        <div className="h-full bg-warn" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-1 text-[11px] text-text-muted">
        {formatOre(lifetimeOre)} / {formatOre(PRESTIGE_THRESHOLD)} lifetime ORE
      </p>

      <button
        onClick={onPrestige}
        disabled={!canPrestige}
        className="mt-3 w-full rounded border border-warn px-4 py-2 text-xs font-semibold text-warn transition enabled:hover:bg-warn/10 disabled:opacity-30"
      >
        TRIGGER HALVING
      </button>
    </section>
  );
}
