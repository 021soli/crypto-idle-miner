export type Rig = {
  id: string;
  name: string;
  flavor: string;
  baseCost: number;
  rate: number; // ORE per second, per unit owned
};

export const RIGS: Rig[] = [
  {
    id: "usb",
    name: "USB Stick Miner",
    flavor: "Technically a miner. Technically.",
    baseCost: 10,
    rate: 0.1,
  },
  {
    id: "gpu",
    name: "GPU Rig",
    flavor: "Your room is now a space heater.",
    baseCost: 100,
    rate: 1,
  },
  {
    id: "asic",
    name: "ASIC Farm",
    flavor: "The neighbors ask about the humming.",
    baseCost: 1_200,
    rate: 8,
  },
  {
    id: "quantum",
    name: "Quantum Core",
    flavor: "Mines blocks that haven't been proposed yet.",
    baseCost: 15_000,
    rate: 60,
  },
];

/** Cost of the (ownedCount + 1)-th unit of a rig — standard idle-game 1.15x scaling. */
export function rigCost(rig: Rig, ownedCount: number): number {
  return Math.ceil(rig.baseCost * Math.pow(1.15, ownedCount));
}

export type Badge = {
  id: string;
  name: string;
  description: string;
  // "lifetime" checks total ORE ever earned; "prestige" checks prestige count.
  requirement: { type: "lifetime"; amount: number } | { type: "prestige"; amount: number };
};

export const BADGES: Badge[] = [
  {
    id: "first-hash",
    name: "First Hash",
    description: "Earned your first 100 ORE.",
    requirement: { type: "lifetime", amount: 100 },
  },
  {
    id: "warming-up",
    name: "Warming Up",
    description: "Earned 10,000 lifetime ORE.",
    requirement: { type: "lifetime", amount: 10_000 },
  },
  {
    id: "whale-miner",
    name: "Whale Miner",
    description: "Earned 1,000,000 lifetime ORE.",
    requirement: { type: "lifetime", amount: 1_000_000 },
  },
  {
    id: "halving-survivor",
    name: "Halving Survivor",
    description: "Lived through your first halving event.",
    requirement: { type: "prestige", amount: 1 },
  },
  {
    id: "diamond-hands",
    name: "Diamond Hands",
    description: "Survived 5 halving events.",
    requirement: { type: "prestige", amount: 5 },
  },
];

export const PRESTIGE_THRESHOLD = 50_000; // lifetime ORE needed to be eligible
export const PRESTIGE_BONUS_PER_LEVEL = 0.1; // +10% permanent multiplier per prestige
export const CLICK_BASE_GAIN = 1;
