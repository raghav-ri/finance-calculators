interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  accent?: 'neutral' | 'emerald' | 'navy';
  highlight?: boolean;
}

export function MetricCard({
  label,
  value,
  subValue,
  accent = 'neutral',
  highlight = false,
}: MetricCardProps) {
  const valueColor =
    accent === 'emerald'
      ? 'text-[#059669]'
      : accent === 'navy'
        ? 'text-[#1E293B]'
        : 'text-[#0F172A]';

  const borderStyle = highlight
    ? 'border-[#059669]/40 bg-[#059669]/[0.03]'
    : 'border-[#E2E8F0] bg-[#FFFFFF]';

  return (
    <div className={`rounded-lg border p-4 ${borderStyle}`}>
      <div className="flex items-center gap-2">
        {accent !== 'neutral' && (
          <span
            className={`h-2 w-2 rounded-full ${
              accent === 'emerald' ? 'bg-[#059669]' : 'bg-[#1E293B]'
            }`}
          />
        )}
        <p className="text-xs font-medium uppercase tracking-wide text-[#475569]">
          {label}
        </p>
      </div>
      <p className={`tabular-nums mt-1.5 text-xl font-bold tracking-tight sm:text-2xl ${valueColor}`}>
        {value}
      </p>
      {subValue && (
        <p className="tabular-nums mt-0.5 text-xs font-medium text-[#64748B]">
          {subValue}
        </p>
      )}
    </div>
  );
}
