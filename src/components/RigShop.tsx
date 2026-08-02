"use client";

import { RIGS, rigCost } from "@/lib/gameConfig";
import { formatOre } from "@/lib/format";

export function RigShop({
  ore,
  owned,
  onBuy,
}: {
  ore: number;
  owned: Record<string, number>;
  onBuy: (rigId: string) => void;
}) {
  return (
    <section>
      <h2 className="text-xs tracking-widest text-text-muted">RIGS</h2>
      <div className="mt-3 space-y-2">
        {RIGS.map((rig) => {
          const count = owned[rig.id] ?? 0;
          const cost = rigCost(rig, count);
          const affordable = ore >= cost;
          return (
            <button
              key={rig.id}
              onClick={() => onBuy(rig.id)}
              disabled={!affordable}
              className="flex w-full items-center justify-between rounded border border-border bg-surface px-4 py-3 text-left transition enabled:hover:border-accent-dim disabled:opacity-40"
            >
              <div>
                <p className="text-sm text-text">
                  {rig.name} <span className="text-text-muted">×{count}</span>
                </p>
                <p className="text-[11px] text-text-muted">{rig.flavor}</p>
                <p className="text-[11px] text-accent-dim">+{rig.rate} ORE/sec each</p>
              </div>
              <span className={`text-sm ${affordable ? "text-accent" : "text-text-muted"}`}>
                {formatOre(cost)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
