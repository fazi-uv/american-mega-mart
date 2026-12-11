"use client";

import { useEffect, useState } from "react";

/**
 * Countdown to next Monday 00:00 (when the weekly deals refresh).
 * Time is only read inside useEffect — never during render — so the
 * prerender (Next 16 cacheComponents) never sees new Date().
 */
function nextMonday(): Date {
  const now = new Date();
  const end = new Date(now);
  end.setHours(0, 0, 0, 0);
  const add = ((8 - now.getDay()) % 7) || 7;
  end.setDate(end.getDate() + add);
  return end;
}

function remaining(): { d: number; h: number; m: number; s: number } {
  const s = Math.max(
    0,
    Math.floor((nextMonday().getTime() - Date.now()) / 1000),
  );
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

export default function Countdown() {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => setT(remaining());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells: [number, string][] = [
    [t.d, "Days"],
    [t.h, "Hrs"],
    [t.m, "Min"],
    [t.s, "Sec"],
  ];

  return (
    <div className="flex items-center gap-2" aria-label="Deal countdown">
      {cells.map(([value, label]) => (
        <div
          key={label}
          className="min-w-[54px] rounded-[10px] bg-white px-2.5 py-[7px] text-center text-navy"
        >
          <b className="block font-display text-[22px] leading-none">
            {value}
          </b>
          <span className="text-[11px] uppercase tracking-[0.08em] text-muted">
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
