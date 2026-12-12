"use client";

import { useEffect, useState } from "react";
import { ORDERS_LOCKED_TOAST } from "@/lib/store";

/**
 * Site-wide toast for the buying lock. Mounted once in the root layout.
 * Locked buy buttons dispatch a window "amm:buying-locked" event (see
 * notifyBuyingLocked in lib/store.ts) and this toast shows the message
 * for a few seconds. It does nothing while buying is open.
 */
export default function BuyingLockedToast() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      setVisible(true);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), 2600);
    };
    window.addEventListener("amm:buying-locked", show);
    return () => {
      window.removeEventListener("amm:buying-locked", show);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed bottom-[92px] left-1/2 z-[60] w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-center text-sm font-bold text-white shadow-lg md:bottom-6"
    >
      {ORDERS_LOCKED_TOAST}
    </div>
  );
}
