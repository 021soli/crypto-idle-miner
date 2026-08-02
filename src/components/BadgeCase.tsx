"use client";

import { BADGES } from "@/lib/gameConfig";

export function BadgeCase({ unlockedIds }: { unlockedIds: string[] }) {
  return (
    <section>
      <h2 className="text-xs tracking-widest text-text-muted">BADGES</h2>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {BADGES.map((badge) => {
          const unlocked = unlockedIds.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`rounded border px-3 py-3 text-center ${
                unlocked ? "border-accent-dim bg-surface" : "border-border bg-surface/40"
              }`}
              title={badge.description}
            >
              <p className={`text-xl ${unlocked ? "" : "opacity-30"}`}>{unlocked ? "◆" : "◇"}</p>
              <p
                className={`mt-1 text-[11px] leading-tight ${
                  unlocked ? "text-text" : "text-text-muted"
                }`}
              >
                {unlocked ? badge.name : "LOCKED"}
              </p>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] text-text-muted">
        Hover a badge for details. Badges are simulated locally — wiring them up to a real
        NFT contract (like the Character contract in On-Chain Battle Arena) is a great next step.
      </p>
    </section>
  );
}
