# Crypto Idle Miner

A click-and-idle mining game. Click to mine ORE manually, buy rigs that mine passively
(even while the tab is closed — offline earnings are calculated on load), trigger
**Halving Events** to prestige for a permanent multiplier, and unlock badges along the way.

## Stack

Next.js (App Router) + TypeScript + Tailwind. All game state lives in React state and
persists to `localStorage` — no backend required.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

- **`src/lib/gameConfig.ts`** — rig tiers, badge milestones, prestige constants. Tune the
  numbers here (costs, rates, thresholds) to change the game's pacing.
- **`src/lib/useGameState.ts`** — the whole game loop: ticking, buying rigs, prestige,
  badge unlocks, and save/load (including offline-earnings catch-up on load).
- **`src/components/`** — `MineButton`, `RigShop`, `BadgeCase`, `PrestigePanel`,
  `StatsHeader`.

## Roadmap ideas (good next commits)

- [ ] Wire badges up to a real NFT contract — mint an on-chain badge when a milestone is
      reached (could reuse the `Character` contract pattern from On-Chain Battle Arena)
- [ ] A "leaderboard" comparing lifetime ORE across players (needs a backend or a shared
      on-chain counter)
- [ ] Sound effects and a proper mining animation instead of the floating `+N` text
- [ ] Export/import save data as a shareable code
- [ ] Balance pass on rig costs/rates and prestige threshold (the current numbers are a
      first guess, not tuned for real play-testing)

## License

MIT
