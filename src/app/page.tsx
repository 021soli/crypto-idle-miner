"use client";

import { useGameState } from "@/lib/useGameState";
import { CLICK_BASE_GAIN } from "@/lib/gameConfig";
import { formatOre } from "@/lib/format";
import { StatsHeader } from "@/components/StatsHeader";
import { MineButton } from "@/components/MineButton";
import { RigShop } from "@/components/RigShop";
import { BadgeCase } from "@/components/BadgeCase";
import { PrestigePanel } from "@/components/PrestigePanel";

export default function Home() {
  const { state, hydrated, offlineGain, ratePerSecond, multiplier, canPrestige, click, buyRig, prestige } =
    useGameState();

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center text-xs text-text-muted">
        BOOTING RIG…
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl space-y-8 px-4 py-8">
      <StatsHeader
        ore={state.ore}
        ratePerSecond={ratePerSecond}
        multiplier={multiplier}
        prestigeCount={state.prestigeCount}
      />

      {offlineGain > 1 && (
        <p className="rounded border border-accent-dim bg-surface px-4 py-2 text-xs text-accent">
          Welcome back — your rigs mined {formatOre(offlineGain)} ORE while you were away.
        </p>
      )}

      <div className="grid gap-8 sm:grid-cols-[220px_1fr]">
        <MineButton gain={CLICK_BASE_GAIN * multiplier} onClick={click} />

        <div className="space-y-8">
          <RigShop ore={state.ore} owned={state.rigs} onBuy={buyRig} />
          <PrestigePanel lifetimeOre={state.lifetimeOre} canPrestige={canPrestige} onPrestige={prestige} />
        </div>
      </div>

      <BadgeCase unlockedIds={state.unlockedBadgeIds} />
    </main>
  );
}
