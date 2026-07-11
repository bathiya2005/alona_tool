import React, { useEffect, useRef } from "react";

interface AdSlotProps {
  /**
   * The AdSense ad unit slot ID from your Google AdSense dashboard
   * (Ads > By ad unit > Display ads). Looks like "1234567890".
   * Leave empty during development — a placeholder box renders instead.
   */
  slotId?: string;
  /** Your AdSense publisher ID, e.g. "ca-pub-1234567890123456". */
  client?: string;
  format?: "auto" | "rectangle" | "horizontal" | "vertical";
  label?: string;
  className?: string;
}

/**
 * Drop this component anywhere you want a Google AdSense unit to appear.
 *
 * USAGE (once your AdSense account + ad unit are approved):
 *   <AdSlot client="ca-pub-XXXXXXXXXXXXXXXX" slotId="1234567890" />
 *
 * Until real IDs are provided, this renders a clearly-labeled placeholder
 * box (same size/shape as a real ad) so the layout doesn't shift later.
 */
export default function AdSlot({ slotId, client, format = "auto", label = "Advertisement", className = "" }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!slotId || !client || pushed.current) return;
    try {
      // @ts-ignore — adsbygoogle is injected by the AdSense script in index.html
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense script not loaded yet (e.g. still in dev, or account not approved) — ignore.
    }
  }, [slotId, client]);

  if (!slotId || !client) {
    return (
      <div
        className={`no-print w-full flex flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-gray-200 bg-gray-50/60 text-gray-400 py-8 ${className}`}
        aria-hidden="true"
      >
        <span className="text-[9px] font-bold uppercase tracking-widest">{label} Slot</span>
        <span className="text-[10px]">Ad unit will render here once AdSense is approved</span>
      </div>
    );
  }

  return (
    <div className={`no-print ${className}`}>
      <span className="block text-center text-[9px] font-bold uppercase tracking-widest text-gray-300 mb-1">{label}</span>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
