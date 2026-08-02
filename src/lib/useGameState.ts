"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  BADGES,
  CLICK_BASE_GAIN,
  PRESTIGE_BONUS_PER_LEVEL,
  PRESTIGE_THRESHOLD,
  RIGS,
  rigCost,
} from "./gameConfig";

const STORAGE_KEY = "crypto-idle-miner:save:v1";
const TICK_MS = 200;

export type GameState = {
  ore: number;
  lifetimeOre: number;
  rigs: Record<string, number>;
  prestigeCount: number;
  unlockedBadgeIds: string[];
  lastTick: number; // epoch ms, used to compute offline earnings
};

function freshState(): GameState {
  return {
    ore: 0,
    lifetimeOre: 0,
    rigs: Object.fromEntries(RIGS.map((r) => [r.id, 0])),
    prestigeCount: 0,
    unlockedBadgeIds: [],
    lastTick: Date.now(),
  };
}

function loadState(): GameState {
  if (typeof window === "undefined") return freshState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw) as GameState;
    // merge in case new rigs were added since the save was created
    return {
      ...freshState(),
      ...parsed,
      rigs: { ...Object.fromEntries(RIGS.map((r) => [r.id, 0])), ...parsed.rigs },
    };
  } catch {
    return freshState();
  }
}

function multiplierFor(prestigeCount: number) {
  return 1 + prestigeCount * PRESTIGE_BONUS_PER_LEVEL;
}

function ratePerSecond(state: GameState) {
  const base = RIGS.reduce((sum, rig) => sum + rig.rate * (state.rigs[rig.id] ?? 0), 0);
  return base * multiplierFor(state.prestigeCount);
}

function checkNewBadges(state: GameState): string[] {
  const unlocked = new Set(state.unlockedBadgeIds);
  for (const badge of BADGES) {
    if (unlocked.has(badge.id)) continue;
    const meets =
      badge.requirement.type === "lifetime"
        ? state.lifetimeOre >= badge.requirement.amount
        : state.prestigeCount >= badge.requirement.amount;
    if (meets) unlocked.add(badge.id);
  }
  return Array.from(unlocked);
}

export function useGameState() {
  const [state, setState] = useState<GameState>(() => freshState());
  const [hydrated, setHydrated] = useState(false);
  const [offlineGain, setOfflineGain] = useState(0);

  // Load save + apply offline earnings on mount (client only).
  // one-time sync from localStorage on mount; this can't happen during the lazy
  // useState initializer because localStorage isn't available on the server render.
  useEffect(() => {
    const loaded = loadState();
    const elapsedSeconds = Math.max(0, (Date.now() - loaded.lastTick) / 1000);
    const gain = ratePerSecond(loaded) * elapsedSeconds;

    const next: GameState = {
      ...loaded,
      ore: loaded.ore + gain,
      lifetimeOre: loaded.lifetimeOre + gain,
      lastTick: Date.now(),
    };
    next.unlockedBadgeIds = checkNewBadges(next);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOfflineGain(gain);
    setState(next);
    setHydrated(true);
  }, []);

  // Tick loop.
  useEffect(() => {
    if (!hydrated) return;
    const interval = setInterval(() => {
      setState((prev) => {
        const seconds = TICK_MS / 1000;
        const gain = ratePerSecond(prev) * seconds;
        const next: GameState = {
          ...prev,
          ore: prev.ore + gain,
          lifetimeOre: prev.lifetimeOre + gain,
          lastTick: Date.now(),
        };
        next.unlockedBadgeIds = checkNewBadges(next);
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(interval);
  }, [hydrated]);

  // Persist on every change (debounced via ref to avoid excessive writes).
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!hydrated) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }, 300);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [state, hydrated]);

  const click = useCallback(() => {
    setState((prev) => {
      const gain = CLICK_BASE_GAIN * multiplierFor(prev.prestigeCount);
      const next: GameState = {
        ...prev,
        ore: prev.ore + gain,
        lifetimeOre: prev.lifetimeOre + gain,
      };
      next.unlockedBadgeIds = checkNewBadges(next);
      return next;
    });
  }, []);

  const buyRig = useCallback((rigId: string) => {
    setState((prev) => {
      const rig = RIGS.find((r) => r.id === rigId);
      if (!rig) return prev;
      const owned = prev.rigs[rigId] ?? 0;
      const cost = rigCost(rig, owned);
      if (prev.ore < cost) return prev;
      return {
        ...prev,
        ore: prev.ore - cost,
        rigs: { ...prev.rigs, [rigId]: owned + 1 },
      };
    });
  }, []);

  const canPrestige = state.lifetimeOre >= PRESTIGE_THRESHOLD;

  const prestige = useCallback(() => {
    setState((prev) => {
      if (prev.lifetimeOre < PRESTIGE_THRESHOLD) return prev;
      const next: GameState = {
        ...freshState(),
        prestigeCount: prev.prestigeCount + 1,
        unlockedBadgeIds: prev.unlockedBadgeIds,
        lastTick: Date.now(),
      };
      next.unlockedBadgeIds = checkNewBadges(next);
      return next;
    });
  }, []);

  return {
    state,
    hydrated,
    offlineGain,
    ratePerSecond: ratePerSecond(state),
    multiplier: multiplierFor(state.prestigeCount),
    canPrestige,
    click,
    buyRig,
    prestige,
  };
}
