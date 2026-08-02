"use client";

import { useState } from "react";
import { formatOre } from "@/lib/format";

export function MineButton({ gain, onClick }: { gain: number; onClick: () => void }) {
  const [floaters, setFloaters] = useState<{ id: number; x: number }[]>([]);

  function handleClick() {
    onClick();
    const id = Date.now() + Math.random();
    const x = Math.random() * 60 - 30;
    setFloaters((prev) => [...prev, { id, x }]);
    setTimeout(() => {
      setFloaters((prev) => prev.filter((f) => f.id !== id));
    }, 800);
  }

  return (
    <div className="relative flex flex-col items-center">
      {floaters.map((f) => (
        <span
          key={f.id}
          className="animate-rise-fade pointer-events-none absolute -top-2 text-sm font-semibold text-accent"
          style={{ left: `calc(50% + ${f.x}px)` }}
        >
          +{formatOre(gain)}
        </span>
      ))}
      <button
        onClick={handleClick}
        className="h-40 w-40 rounded-full border-2 border-accent bg-surface text-sm font-semibold tracking-widest text-accent transition active:scale-95 hover:bg-accent/10 sm:h-48 sm:w-48"
      >
        [ MINE ]
      </button>
      <p className="mt-3 text-xs text-text-muted">click to mine manually</p>
    </div>
  );
}
