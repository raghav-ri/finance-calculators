interface AdSlotProps {
  variant: 'leaderboard' | 'rectangle';
  label?: string;
}

/**
 * CLS-safe Advertisement placeholder reserving exact minimum height
 * so layout never shifts when Google AdSense scripts inject creatives.
 */
export function AdSlot({ variant, label = 'Advertisement' }: AdSlotProps) {
  if (variant === 'leaderboard') {
    return (
      <aside
        aria-label="Advertisement"
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 pt-4"
      >
        <div className="flex min-h-[90px] w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-[#FFFFFF] px-4 py-3 text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
            {label}
          </span>
          <span className="mt-0.5 text-xs text-[#64748B]">
            728 × 90 Responsive Leaderboard Slot (CLS-Reserved)
          </span>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      className="flex min-h-[250px] w-full max-w-[300px] flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-[#FFFFFF] p-4 text-center"
    >
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
        {label}
      </span>
      <span className="mt-1 text-xs text-[#64748B]">
        300 × 250 Medium Rectangle Slot
      </span>
    </aside>
  );
}
